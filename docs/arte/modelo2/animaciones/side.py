import math
from PIL import Image
TW,TH=34,52; GROUND=51; OUT=(16,10,18)
def shade(c,k): return tuple(max(0,min(255,round(v*k))) for v in c)
HEAD={
'jason':["......KKKKKKKK......",
         "....KKHHLLHHHHKK....",
         "...KHHHLLLLHHHHHK...",
         "..KHHHHHLLHHHHHHHK..",
         ".KHHHHHHHHHHHHHHHHK.",
         ".KDHHHHHHHHHHHHHHHK.",
         "KDHHHHHHHHHDHHHHHHHK",
         "KDHHHHHHHHDSSHHHDHHK",
         "KDDHHHHHHDSSSSHDSDHK",
         "KDDHHHHHDSSSSSSSSSDK",
         "KDDHHHHDSSSSSSSSSSSK",
         "KDDDHHDSUSSSSSSWESSK",
         ".KDDDHDSUUSSSSSEESSSK",
         ".KDDDDDSUSSSSSSEESSK",
         "..KDDDDSSSSSSSSSSSK.",
         "..KKDDDTSSSSSSSSSMK.",
         "...KKDTTSSSSSSSSSSK.",
         "....KTTTSSSSSSSSSK..",
         ".....KTTTTSSSSSSK...",
         "......KKTTTTTTKK....",
         "........KKKKKK......"],
'kevin':[".....KKKKKKKKK......",
         "...KKHDHHDHHDHKK....",
         "..KHDHHLHDHHLHDHK...",
         ".KHHLHDHHHLHDHHHHK..",
         ".KDHHHHLHDHHHHLHDHK.",
         "KHHDHLHHHHDHLHHHHHK.",
         "KDHHHHDHHLHHHDHHHHK.",
         "KDHLHHHHDHHHHHHHDHK.",
         "KDDHHDHHHHDSSSSDHHK.",
         "KDDHHHHHDSSSSSSSSSK.",
         "KDDDHHDSSSSSSSSSSSK.",
         "KDDDHDSUSSSGGGGGSSK.",
         ".KDDDDSUUGGGgWEgGSSK",
         ".KDDDDSUSSSGgEEgSSSK",
         "..KDDDSSSSSSGGGGSSK.",
         "..KKDDTSSSSSSSSSSMK.",
         "...KKTTTSSSSSSSSSSK.",
         "....KTTTSSSSSSSSSK..",
         ".....KTTTTSSSSSSK...",
         "......KKTTTTTTKK....",
         "........KKKKKK......"],
'carla':[".....KKKKKKKKK......",
         "...KKHHLLLHHHHKK....",
         "..KHHHLLLLLHHHHHK...",
         ".KRRRRRRRRRRRRRRRK..",
         ".KRRRRRRRRRRRRRRRRK.",
         "KHHHHHHHHHHHHHHHHHK.",
         "KDHHHHHHHHHHHHDHHHK.",
         "KDHHHHHHHHHHHDSSHHK.",
         "KDDHHHHHHHHHDSSSSDK.",
         "KDDHHHHHHHHDSSSSSSK.",
         "KDDHHHHHHHDSSSSSSSK.",
         "KDDDHHHHHDSSSSSSWESK",
         "KDDDHHHHHDSSSSSSEESK",
         "KDDDDHHHHDSSSSSSEESK",
         "KDDDDHHHHDSSSSSSSSK.",
         "KDDDDHHHHDTSSSSSSMK.",
         "KDDDDHHHDKTSSSSSSSK.",
         ".KDDDHHHDKTTSSSSSK..",
         ".KDDDHHHDK.KTTSSK...",
         "..KDDHHHDK..KKKK....",
         "..KDDHHHDK.........."]}
P={'jason':dict(H=(64,42,25),D=(46,29,19),L=(92,62,38),S=(245,209,171),T=(205,164,152),U=(176,128,112),
                top=(187,54,47),top2=(139,39,36),front=(60,48,42),sleeve=True,stripe=(249,237,226),
                pants=(76,89,128),pants2=(55,68,107),shoe=(249,237,226),shoe2=(170,54,49),sole=(205,164,152)),
   'kevin':dict(H=(38,24,23),D=(23,15,19),L=(62,40,34),S=(123,72,55),T=(93,54,45),U=(80,46,40),
                top=(238,140,56),top2=(165,91,40),front=(214,120,47),sleeve=False,
                pants=(148,150,108),pants2=(110,112,80),shoe=(72,51,50),shoe2=(57,33,32),sole=(216,210,206)),
   'carla':dict(H=(39,24,23),D=(26,15,17),L=(70,44,40),S=(228,175,136),T=(206,142,117),U=(190,128,104),
                top=(252,252,253),top2=(206,193,201),front=(232,228,236),sleeve=False,belt=(86,41,41),
                pants=(92,98,133),pants2=(67,61,82),shorts=True,shoe=(252,252,253),shoe2=(144,149,186),sole=(206,193,201))}
EYE={'W':(249,237,226),'E':(8,5,7),'M':(150,70,70),'G':(33,24,30),'g':(150,112,100),'R':(176,64,69),'K':OUT}
class Layer(dict):
    def px(s,x,y,c):
        x,y=round(x),round(y)
        if 0<=x<TW and 0<=y<TH: s[(x,y)]=c
    def outlined(s):
        o=Layer(s)
        for (x,y) in list(s):
            for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+dx,y+dy) not in s and 0<=x+dx<TW and 0<=y+dy<TH: o[(x+dx,y+dy)]=OUT
        return o
def seg(L,a,b,w,c,c2):
    n=int(max(abs(b[0]-a[0]),abs(b[1]-a[1]))*2)+1
    for i in range(n+1):
        t=i/n; x=a[0]+(b[0]-a[0])*t; y=a[1]+(b[1]-a[1])*t
        for dx in range(w):
            for dy in range(w):
                L.px(x-w/2+0.5+dx,y-w/2+0.5+dy,c)
    # back-edge shading
    pts=list(L.items())
    for (x,y),col in pts:
        if col==c and ((x-1,y) not in L): L[(x,y)]=c2
def vec(ang,l): r=math.radians(ang); return (math.sin(r)*l, math.cos(r)*l)
def limb(start,a1,l1,a2,l2):
    v=vec(a1,l1); k=(start[0]+v[0],start[1]+v[1]); v2=vec(a2,l2); e=(k[0]+v2[0],k[1]+v2[1]); return k,e
def leg_layer(p,hip,th,kn,far):
    L=Layer(); k,e=limb(hip,th,6,th-kn,6)
    c,c2=(p['pants'],p['pants2'])
    if far: c,c2=shade(c,.78),shade(c2,.78)
    if p.get('shorts'):
        mid=(hip[0]+(k[0]-hip[0])*0.6,hip[1]+(k[1]-hip[1])*0.6)
        sk,sk2=(p['S'],p['T']) if not far else (shade(p['S'],.82),shade(p['T'],.82))
        seg(L,k,e,3,sk,sk2); seg(L,mid,k,3,sk,sk2); seg(L,hip,mid,4,c,c2)
    else:
        seg(L,hip,k,4,c,c2); seg(L,k,e,4,c,c2)
    s1,s2,so=p['shoe'],p['shoe2'],p['sole']
    if far: s1,s2,so=shade(s1,.8),shade(s2,.8),shade(so,.8)
    ex,ey=round(e[0]),round(e[1])
    for dx in range(-1,3): L.px(ex+dx,ey,s1)
    for dx in range(-1,5): L.px(ex+dx,ey+1,s1); L.px(ex+dx,ey+2,so)
    L.px(ex+1,ey,s2); L.px(ex+2,ey+1,s2); L.px(ex+3,ey+1,s2)
    return L.outlined(),e
def arm_layer(p,sh,ua,el,far):
    L=Layer(); k,e=limb(sh,ua,5,ua+el,5)
    sl,sl2=p['top'],p['top2']; sk,sk2=p['S'],p['T']
    if far: sl,sl2,sk,sk2=[shade(c,.75) for c in (sl,sl2,sk,sk2)]
    if p['sleeve']:
        seg(L,sh,k,3,sl,sl2); seg(L,k,e,3,sl,sl2)
        mx=(k[0]+(e[0]-k[0])*.5,k[1]+(e[1]-k[1])*.5); L.px(mx[0],mx[1],p.get('stripe',sl)); L.px(mx[0]+1,mx[1],p.get('stripe',sl))
    else:
        mid=(sh[0]+(k[0]-sh[0])*.7,sh[1]+(k[1]-sh[1])*.7)
        seg(L,mid,k,3,sk,sk2); seg(L,k,e,3,sk,sk2); seg(L,sh,mid,4,sl,sl2)
    hx,hy=e
    for dx in (0,1):
        for dy in (0,1): L.px(hx-0.5+dx,hy+dy,sk)
    return L.outlined()
def torso_layer(p,x0,y0):
    L=Layer(); w,h=9,13
    h=14
    for y in range(h):
        for x in range(w):
            if y==0 and x in(0,w-1): continue
            c=p['top']
            if x<2: c=p['top2']
            if x>=w-2 and p['sleeve']: c=p['front']
            if y==h-1: c=shade(c,.85)
            L.px(x0+x,y0+y,c)
    if p.get('belt'):
        for x in range(w): L.px(x0+x,y0+h-1,p['belt'])
    if not p['sleeve']:
        for x in range(3,6): L.px(x0+x,y0,shade(p['top'],.8))
    return L.outlined()
def head_layer(name,p,x0,y0):
    L=Layer(); m=HEAD[name]
    for r,row in enumerate(m):
        for c,ch in enumerate(row):
            if ch=='.': continue
            col=p.get(ch) if ch in 'HDLSTU' else EYE[ch]
            L.px(x0+c,y0+r,col)
    return L
def hair_back(p,x0,y0):
    L=Layer()
    for y in range(y0,y0+17):
        w=6 if y<y0+13 else 6-(y-y0-12)
        for x in range(x0,x0+w):
            c=p['H'] if (x+y)%4 else p['D']
            if x==x0: c=p['D']
            L.px(x,y,c)
    return L.outlined()
def pose(name,q):
    p=P[name]
    hipN=(16+q.get('lean',0)*0.5,39); 
    legs=[]
    for far,(th,kn) in ((True,q['legF']),(False,q['legN'])):
        lay,e=leg_layer(p,hipN,th,kn,far); legs.append((lay,e))
    low=max(e[1] for _,e in legs)
    dy=round(GROUND-3-low)+q.get('dy',0)
    def shift(L,dx,dy): o=Layer(); [o.px(x+dx,y+dy,c) for (x,y),c in L.items()]; return o
    lean=q.get('lean',0); bob=q.get('bob',0)
    sh=(16+lean,29+bob)
    armF=arm_layer(p,sh,*q['armF'],True); armN=arm_layer(p,sh,*q['armN'],False)
    tor=torso_layer(p,12+lean,25+bob)
    head=head_layer(name,p,6+lean+q.get('head',0),6+bob)
    out={}
    order=[shift(armF,0,dy),shift(legs[0][0],0,dy),shift(legs[1][0],0,dy),shift(tor,0,dy)]
    if name=='carla': order.append(shift(hair_back(p,6+lean,21+bob),0,dy))
    order+=[shift(head,0,dy),shift(armN,0,dy)]
    for Lr in order: out.update(Lr)
    return out
def cycle(kind):
    F=[]
    if kind=='idle':
        for b in (0,0,1,1): F.append(dict(legF=(-3,0),legN=(3,0),armF=(-6,8),armN=(6,8),bob=b))
    if kind=='walk':
        for i in range(8):
            ph=i/8*2*math.pi
            def lg(q): return (24*math.sin(q), 6+34*max(0,math.cos(q)))
            def am(q): return (-24*math.sin(q), 12+22*max(0,-math.sin(q)))
            F.append(dict(legN=lg(ph),legF=lg(ph+math.pi),armN=am(ph),armF=am(ph+math.pi)))
    if kind=='run':
        for i in range(8):
            ph=i/8*2*math.pi
            def lg(q): return (42*math.sin(q)+6, 14+80*max(0,math.cos(q)))
            def am(q): return (-50*math.sin(q)+10, 85)
            F.append(dict(legN=lg(ph),legF=lg(ph+math.pi),armN=am(ph),armF=am(ph+math.pi),lean=1,head=1,dy=-round(abs(math.cos(ph)))))
    if kind=='sit':
        F.append(dict(legN=(45,80),legF=(40,75),armN=(15,30),armF=(10,30),lean=1))
        F.append(dict(legN=(88,88),legF=(84,86),armN=(30,40),armF=(25,40)))
    if kind=='act':
        F.append(dict(legF=(-3,0),legN=(3,0),armF=(-6,8),armN=(60,40)))
        F.append(dict(legF=(-3,0),legN=(4,0),armF=(10,20),armN=(88,6),lean=1))
        F.append(dict(legF=(-3,0),legN=(3,0),armF=(-6,8),armN=(60,40)))
    return F
ORDER=[('idle',4),('walk',8),('run',8),('sit',2),('act',3)]
def render(name):
    frames=[]
    for k,_ in ORDER: frames+=[pose(name,q) for q in cycle(k)]
    return frames
if __name__=='__main__':
    for n in HEAD:
        for r in HEAD[n]: assert len(r)<=21,(n,r,len(r))
        fr=render(n)
        im=Image.new('RGBA',(TW*len(fr),TH),(28,22,40,255)); p=im.load()
        for i,o in enumerate(fr):
            for (x,y),c in o.items(): p[i*TW+x,y]=c+(255,)
        im.resize((im.width*3,im.height*3),Image.NEAREST).save(f'side_{n}.png')
    print('ok',len(fr))
