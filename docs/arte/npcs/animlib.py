import math
from PIL import Image
BG=(28,22,40); TW,TH=34,52; Y0=5; OUT=(16,10,18); SHY=31; S=None
def setup(src,th=52,y0=5,hip=43,shy=31):
    global S,TH,Y0,HIP,SHY
    S=src.load(); TH=th; Y0=y0; HIP=hip; SHY=shy
lum=lambda c:0.299*c[0]+0.587*c[1]+0.114*c[2]
CH={'jason':{'S':11,'W':44,'N':81},'kevin':{'S':160,'W':195,'N':230},'carla':{'S':305,'W':342,'N':375}}
HIP=43
def grab(xs):
    x0=xs-5; g={}
    for y in range(TH):
        for x in range(TW):
            c=S[x0+x,Y0+y]
            if c!=BG and not (Y0+y<30 and c in ((54,56,67),(97,101,132),(46,47,58))): g[(x,y)]=c
    return g
def analyse(g):
    h=HIP-Y0
    legx=[x for (x,y) in g if y>=h+2]; lx,rx=min(legx),max(legx)
    best=None
    for x in range(lx+3,rx-2):
        if sum(1 for y in range(h+2,h+8) if (x,y) in g and lum(g[(x,y)])<25)>=5: best=x
    split=best if best is not None else (lx+rx+1)//2
    tor=[x for (x,y) in g if SHY-Y0<=y<h]; tl,tr=min(tor),max(tor)
    ys=SHY-Y0
    arms={'L':set(),'R':set()}
    for (x,y) in g:
        if ys<=y<=h+1 and not (lx<=x<=rx and y>=h):
            if x<=tl+3: arms['L'].add((x,y))
            elif x>=tr-3: arms['R'].add((x,y))
    # mano completa: absorber píxeles conectados con colores de la mano
    for k,v in arms.items():
        if not v: continue
        yb=max(y for _,y in v)
        torc={g[p] for p in g if tl+4<=p[0]<=tr-4 and ys+2<=p[1]<h}
        hc={g[p] for p in v if p[1]>=yb-3 and lum(g[p])>=25 and g[p][0]>g[p][1]>g[p][2] and g[p][1]>0.5*g[p][0]}
        grow=True
        while grow:
            grow=False
            for (x,y) in list(v):
                for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                    q=(x+dx,y+dy)
                    if q in g and q not in v and (g[q] in hc or ((g[q] not in torc or (q[0]<=tl+5 if k=='L' else q[0]>=tr-5)) and lum(g[q])>=25 and g[q][0]>g[q][1]>g[q][2] and g[q][1]>0.5*g[q][0] and g[q][0]-g[q][2]<0.65*g[q][0])) and yb-3<=q[1]<=h+3 and q not in arms['L' if k=='R' else 'R']:
                        v.add(q); grow=True
        for p in [p for p in g if p not in v and lum(g[p])<25 and ys<=p[1]<=h+3]:
            nb=[(p[0]+dx,p[1]+dy) for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))]
            lit=[q for q in nb if q in g and lum(g[q])>=25]
            if lit and all(q in v for q in lit): v.add(p)
    AA=arms['L']|arms['R']
    legs={'L':{p for p in g if p[1]>=h and p[0]<split and p not in AA},'R':{p for p in g if p[1]>=h and p[0]>=split and p not in AA}}
    body={p for p in g if p not in arms['L'] and p not in arms['R'] and p not in legs['L'] and p not in legs['R']}
    ye={k:max(y for _,y in v) for k,v in arms.items()}
    return dict(h=h,ys=ys,ye=ye,arms=arms,legs=legs,body=body)
def xform(g,pix,py,L,s,shear,dx,dy,out,front_only=None):
    for (x,y) in sorted(pix,key=lambda p:p[1]):
        k=y-py
        ny=py+round(k*s)+dy
        nx=x+round(k/max(L,1)*shear)+dx
        if 0<=nx<TW and 0<=ny<TH: out[(nx,ny)]=g[(x,y)]
def outline(out):
    res=dict(out)
    for x in range(TW):
        for y in range(TH):
            if (x,y) in out: continue
            for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                c=out.get((x+dx,y+dy))
                if c and lum(c)>=25: res[(x,y)]=OUT; break
    return res
def frame(g,A,f,fw):
    h,ys=A['h'],A['ys']; L=TH-1-h
    drop=f.get('drop',0); bob=f.get('bob',0)+drop; lean=f.get('lean',0)*fw
    out={}
    def arm(k):
        s,sh,dy=f.get('arm'+k,(1,0,0)); al=A['ye'][k]-ys
        xform(g,A['arms'][k],ys,al,s,sh*fw,lean+f.get('sx',0),bob+dy,out)
    def leg(k):
        s,sh,dy=f.get('leg'+k,(1,0,0))
        xform(g,A['legs'][k],h,L,s,sh*fw,0,drop+dy,out)
    far=f.get('far')
    if far: arm(far)
    leg('L'); leg('R')
    for (x,y) in A['body']:
        sx=f.get('sx',0)
        nx=x+(lean+sx if y<h else 0)+(f.get('head',0)*fw if y<ys-4 else 0); ny=y+bob+(f.get('headdy',0) if y<ys-4 else 0)
        if 0<=nx<TW and 0<=ny<TH: out[(nx,ny)]=g[(x,y)]
    for k in ('L','R'):
        if k!=far: arm(k)
    return outline(out)
GAIT={'jason':dict(ws=4,wa=3.5,wb=1,sw=0.8,rs=7,ra=5.5,rb=2),
      'kevin':dict(ws=3,wa=2.5,wb=2,sw=0,rs=6,ra=4.5,rb=3),
      'carla':dict(ws=4.5,wa=2.5,wb=1,sw=0,rs=7.5,ra=5,rb=2)}
def frames(view,name='jason'):
    G=GAIT[name]
    F=[]
    side=view=='side'
    # idle 4
    for b in (0,0,1,1): F.append({'bob':b})
    # walk 6
    for i in range(8):
        p=i/8*2*math.pi; s_=math.sin(p)
        if side:
            c_=math.cos(p); lL=max(0,c_); lR=max(0,-c_)
            F.append({'bob':-round(G['wb']*(1-abs(s_))),'headdy':round(0.7*abs(s_)),'sx':round(G['sw']*s_),
                      'legL':(1-0.16*lL,-G['ws']*s_,0),'legR':(1-0.16*lR,G['ws']*s_,0),
                      'armL':(1-0.12*max(0,-s_),G['wa']*s_,0),'armR':(1-0.06*abs(s_),-0.4*G['wa']*s_,0),'far':'R'})
        else:
            F.append({'sx':round(0.9*s_),'headdy':round(0.6*(1-abs(s_))),'bob':-round(abs(s_)),'legL':(1-0.2*max(0,s_),0,0),'legR':(1-0.2*max(0,-s_),0,0),
                      'armL':(1-0.16*max(0,-s_),0.8*max(0,-s_),0),'armR':(1-0.16*max(0,s_),-0.8*max(0,s_),0)})
    # run 6
    for i in range(8):
        p=i/8*2*math.pi; s_=math.sin(p)
        if side:
            c_=math.cos(p); lL=max(0,c_); lR=max(0,-c_)
            F.append({'bob':-round(G['rb']*abs(s_)),'headdy':round(1-abs(s_)),'lean':-1,'head':-1,
                      'legL':(1-0.38*lL,-G['rs']*s_,0),'legR':(1-0.38*lR,G['rs']*s_,0),
                      'armL':(0.74-0.12*max(0,-s_),G['ra']*s_,-1),'armR':(0.74,-0.4*G['ra']*s_,-1),'far':'R'})
        else:
            F.append({'sx':round(1.4*s_),'headdy':round(1-abs(s_)),'bob':-round(2*abs(s_)),'legL':(1-0.33*max(0,s_),0,0),'legR':(1-0.33*max(0,-s_),0,0),
                      'armL':(0.8-0.22*max(0,-s_),1.5*max(0,-s_),-1),'armR':(0.8-0.22*max(0,s_),-1.5*max(0,s_),-1)})
    # sit 2
    F.append({'drop':2,'legL':(0.78,-1 if side else 0,0),'legR':(0.78,-1 if side else 0,0)})
    F.append({'drop':4,'legL':(0.55,-3 if side else 0,0),'legR':(0.55,-3 if side else 0,0),'armL':(0.9,0,0),'armR':(0.9,0,0)})
    # act 3
    if side:
        F+= [{'armL':(0.8,-3,-1),'far':'R'},{'armL':(0.62,-5,-2),'armR':(0.85,-2,-1),'far':'R','lean':-1},{'armL':(0.8,-3,-1),'far':'R'}]
    else:
        F+= [{'armR':(0.8,-2,-1)},{'armR':(0.6,-4,-2),'armL':(0.8,2,-1)},{'armR':(0.8,-2,-1)}]
    return F

ORDER=[('idle',4),('walk',8),('run',8),('sit',2),('act',3)]
NF=sum(n for _,n in ORDER)
def make_sheet(src,views,name='jason',gait=None,th=52,y0=5,hip=43,shy=31):
    # views: {'S':xs,'W':xs,'N':xs}; devuelve hoja con filas S,N,E,W
    setup(src,th,y0,hip,shy)
    if gait: GAIT[name]=gait
    sheet=Image.new('RGBA',(TW*NF,TH*4),(0,0,0,0))
    for di,d in enumerate(['S','N','E','W']):
        g=grab(views['W' if d=='E' else d]); A=analyse(g)
        view='side' if d in('W','E') else 'front'
        for i,f in enumerate(frames(view,name)):
            o=frame(g,A,f,1)
            im=Image.new('RGBA',(TW,TH),(0,0,0,0)); p=im.load()
            for (x,y),c in o.items(): p[(TW-1-x) if d=='E' else x,y]=c+(255,)
            sheet.paste(im,(i*TW,di*TH))
    return sheet
