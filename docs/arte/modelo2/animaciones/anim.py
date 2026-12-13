from PIL import Image
src=Image.open('../fix/native_fixed2.png').convert('RGB'); S=src.load()
BG=(28,22,40); TW,TH=30,50; Y0=7
lum=lambda c:0.299*c[0]+0.587*c[1]+0.114*c[2]
CH={'jason':{'S':11,'W':44,'N':81},'kevin':{'S':160,'W':195,'N':230},'carla':{'S':305,'W':342,'N':375}}
HIP=43
def grab(xc):
    # window centered on sprite bbox
    x0=xc-3
    g=[[None]*TW for _ in range(TH)]
    for y in range(TH):
        for x in range(TW):
            c=S[x0+x,Y0+y]
            if c!=BG and not (y<30-Y0 and c in ((54,56,67),(97,101,132),(46,47,58))): g[y][x]=c
    return g
def bbox_cols(g,y0,y1):
    xs=[x for y in range(y0,y1) for x in range(TW) if g[y][x]]
    return min(xs),max(xs)
def parts(g):
    h=HIP-Y0
    lx,rx=bbox_cols(g,h,TH)
    # split col: '#' column in leg rows if present
    best=None
    for x in range(lx+3,rx-2):
        d=sum(1 for y in range(h+2,h+8) if g[y][x] and lum(g[y][x])<25)
        if d>=5: best=x
    split=best if best is not None else (lx+rx+1)//2
    tl,tr=bbox_cols(g,30-Y0,h)
    arms=(tl,tl+3),(tr-3,tr)
    return h,split,arms
def compose(g,P,f,facing):
    h,split,(aL,aR)=P
    out=[[None]*TW for _ in range(TH)]
    def put(x,y,c):
        if c and 0<=x<TW and 0<=y<TH: out[y][x]=c
    bob=f.get('bob',0); sit=f.get('sit',0)
    # legs
    for side,(c0,c1) in (('L',(0,split)),('R',(split,TW))):
        lift=f.get('lift'+side,0); dx=f.get('dx'+side,0)*facing
        for y in range(h,TH):
            for x in range(c0,c1):
                c=g[y][x]
                if not c: continue
                if sit:
                    if y<h+2: ny=y
                    elif y>=TH-6: ny=y-sit
                    else: continue
                    put(x+dx,ny,c); continue
                ny=y if y<h+3 else y-lift
                put(x+dx,ny,c)
    # upper body
    lean=f.get('lean',0)*facing
    for y in range(0,h):
        for x in range(TW):
            c=g[y][x]
            if not c: continue
            put(x+lean,y+bob+sit,c)
    # arms (redrawn shifted)
    for side,(c0,c1) in (('L',aL),('R',aR)):
        ady=f.get('arm'+side,0); adx=f.get('armx'+side,0)*facing
        if ady==0 and adx==0: continue
        if f.get('raise')==side:
            for y in range(30-Y0,h+1):
                for x in range(c0,c1+1):
                    if out[y+bob+sit][x+lean] and y+bob+sit<TH: pass
            # erase original arm area then draw raised
            for y in range(30-Y0+2,h+1):
                for x in range(c0,c1+1):
                    if g[y][x]: out[y+bob+sit][x+lean]=g[min(y,h-1)][x-1 if side=='R' else x+1] or out[y+bob+sit][x+lean]
        for y in range(30-Y0,h+1):
            for x in range(c0,c1+1):
                c=g[y][x]
                if c: put(x+adx+lean,y+ady+bob+sit,c)
    if f.get('act'):
        skin={g[y][x] for y in range(13,21) for x in range(TW) if g[y][x] and lum(g[y][x])>60 and g[y][x][0]>g[y][x][2]+20}
        for side,(c0,c1),dx in (('L',aL,2),('R',aR,-2)):
            if facing!=1 and facing!=0 and side=='L': pass
            hand=[(x,y) for y in range(h-6,h+1) for x in range(c0-1,c1+2) if 0<=x<TW and g[y][x] in skin]
            if not hand: continue
            ys=[y for _,y in hand]; top=min(ys)
            # fill old hand spot with sleeve colour above it
            for x,y in hand:
                sl=g[top-1][x] if g[top-1][x] else None
                if sl: out[y+bob][x]=sl
            mdx=dx if facing in (0,1) and not f.get('side') else (-3 if side=='L' else -1)
            for x,y in hand: put(x+mdx,y-4+bob,g[y][x])
    return out
FR={
 'idle':[{},{'bob':1}],
 'walk':[{},{'liftL':2,'bob':-1,'dxL':1,'dxR':-1},{},{'liftR':2,'bob':-1,'dxR':1,'dxL':-1}],
 'run':[{'liftL':3,'bob':-1,'dxL':2,'dxR':-2,'lean':1},{'liftL':1,'liftR':1,'bob':-2,'lean':1},
        {'liftR':3,'bob':-1,'dxR':2,'dxL':-2,'lean':1},{'liftL':1,'liftR':1,'bob':-2,'lean':1}],
 'sit':[{'sit':4}],
 'act':[{'act':1}],
}
ORDER=[('idle',2),('walk',4),('run',4),('sit',1),('act',1)]
def img(out,mirror=False):
    im=Image.new('RGBA',(TW,TH),(0,0,0,0)); p=im.load()
    for y in range(TH):
        for x in range(TW):
            c=out[y][x]
            if c: p[(TW-1-x) if mirror else x,y]=c+(255,)
    return im
DIRS=['S','N','W','E']
for name,v in CH.items():
    sheet=Image.new('RGBA',(TW*12,TH*4),(0,0,0,0))
    for di,d in enumerate(DIRS):
        g=grab(v['W' if d=='E' else d]); P=parts(g)
        facing=-1 if d in('W','E') else 0
        col=0
        for an,nf in ORDER:
            for f in FR[an]:
                ff=dict(f)
                if d in('S','N'):
                    for k in ('dxL','dxR','lean','armxR'): ff.pop(k,None)
                out=compose(g,P,ff,facing if facing else 1)
                sheet.paste(img(out,mirror=(d=='E')),(col*TW,di*TH)); col+=1
    sheet.save(f'{name}_anim.png')
    sheet.resize((sheet.width*4,sheet.height*4),Image.NEAREST).save(f'{name}_anim_x4.png')
print('ok')
