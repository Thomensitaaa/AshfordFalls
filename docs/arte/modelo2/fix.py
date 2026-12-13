import math, colorsys
from PIL import Image
orig=Image.open('orig.png').convert('RGB'); O=orig.load()
nat=Image.open('native.png').convert('RGB'); N=nat.load()
BG=(28,22,40)
lum=lambda c:0.299*c[0]+0.587*c[1]+0.114*c[2]
def mix(a,b,t): return tuple(round(a[i]+(b[i]-a[i])*t) for i in range(3))
log=[]
# ---------- 1. stray pixels in sprite rows
def clean(y0,y1):
    cnt=0
    for _ in range(2):
        rm=[]
        for y in range(y0,y1):
            for x in range(1,599):
                c=N[x,y]
                if c==BG or lum(c)<40: continue
                dirs=((1,0),(-1,0),(0,1),(0,-1))
                nbg=sum(N[x+dx,y+dy]==BG for dx,dy in dirs)
                outside=any(N[x+dx,y+dy]==BG and N[x-dx,y-dy]!=BG and lum(N[x-dx,y-dy])<25 for dx,dy in dirs)
                if nbg>=3 or outside: rm.append((x,y))
        for x,y in rm: N[x,y]=BG
        cnt+=len(rm)
    return cnt
log.append(('stray top',clean(5,60))); log.append(('stray npc',clean(368,428)))
# ---------- 2. Jason red pixels in hair (sprites)
for x0,x1 in ((11,34),(44,67),(81,104),(114,137)):
    for y in range(9,22):
        for x in range(x0,x1+1):
            c=N[x,y]
            if c[0]>90 and c[0]>c[1]*1.9: N[x,y]=(84,56,36)
# ---------- 3. Kevin glasses (sprites)
F=(33,24,30); Ln=(150,112,100); G=(225,232,240); E=(232,226,222); P=(8,5,7); SK=(123,72,55)
def lens(ox,x0,y0,inner):  # ring 4w x 5h at (x0,y0), interior 2x3
    for dy in range(5):
        for dx in range(4):
            x=ox+x0+dx; y=y0+dy
            ring = dy in(0,4) or dx in(0,3)
            if ring: N[x,y]=F
    ix,iy=ox+x0+1,y0+1
    for (dx,dy),c in inner.items(): N[ix+dx,iy+dy]=c
openL={(0,0):Ln,(1,0):G,(0,1):E,(1,1):P,(0,2):P,(1,2):P}
# front: lenses at cols 8 and 15, bridge 12-14 row 22, temples
for c in range(6,21):
    for y in range(20,25):
        if N[158+c,y]!=BG and lum(N[158+c,y])<70 and not (c in (6,7) and y==22): N[158+c,y]=SK
lens(158,8,20,openL); lens(158,15,20,openL)
for c in (12,13,14): N[158+c,22]=F
for c in (6,7,19): N[158+c,22]=F
# 3/4: lenses at cols 4 and 11
for c in range(4,18):
    for y in range(20,25):
        if N[193+c,y]!=BG and lum(N[193+c,y])<70: N[193+c,y]=SK
lens(193,4,20,openL); lens(193,11,20,openL)
for c in (8,9,10,15,16,17): N[193+c,22]=F
# ---------- 4. back hair with locks + NE views
def hairpix(x0,x1,y0,y1):
    out=[]
    for y in range(y0,y1):
        for x in range(x0,x1+1):
            c=N[x,y]
            if c!=BG and 14<lum(c)<72 and not (c[0]>c[2]*2.2 and lum(c)>60): out.append((x,y))
    return out
def ramp(px):
    cols=sorted({N[x,y] for x,y in px},key=lum)
    d=cols[len(cols)//6]; m=cols[len(cols)//2]; l=cols[-1]
    return [mix(d,(0,0,0),.25),d,m,mix(m,l,.6),mix(l,(255,214,170),.18)]
def locks(x0,x1,y0,y1,curly=False,T=None):
    px=hairpix(x0,x1,y0,y1); S=set(px); T=T or ramp(px)
    px=[(x,y) for x,y in px if all(N[x+dx,y+dy]!=BG and lum(N[x+dx,y+dy])>=14 for dx,dy in((1,0),(-1,0),(0,1),(0,-1)))]
    cx=(x0+x1)/2; cy=y0+2
    new={}
    for x,y in px:
        dx,dy=x-cx,y-cy
        if curly:
            bx,by=(x+(y//3)%2*2)%4,y%3
            t=0.85-0.03*dy-dx*0.01
            if bx==0 and by==0: t+=0.25
            elif bx==3 or by==2: t-=0.22
        else:
            a=math.atan2(dx,dy+4)/0.32; f=a-math.floor(a)
            t=0.95-0.03*dy-dx*0.015
            if f<0.18: t-=0.32
            elif 0.3<f<0.62: t+=0.15
            if 0<dy<5 and 0.25<f<0.75: t+=0.1
        if (x,y+1) not in S: t-=0.25
        if (x-1,y) not in S or (x+1,y) not in S: t-=0.12
        i=4 if t>0.84 else 3 if t>0.62 else 2 if t>0.38 else 1 if t>0.14 else 0
        new[(x,y)]=T[i]
    for k,v in new.items(): N[k]=v
    return T
def ear(x1,y0,rows,skin,shade):
    for y in range(y0,y0+rows):
        x=x1
        while x>0 and (N[x,y]==BG or lum(N[x,y])<14): x-=1
        mid = y0<y<y0+rows-1
        N[x,y]=skin if mid else shade
        if mid: N[x-1,y]=shade
# Jason: back hair rows 9-27
JSK=(245,209,171); JSH=(205,150,125)
for x0,x1 in ((81,104),(114,137)): locks(x0,x1,9,27,T=[(30,18,14),(46,29,19),(61,40,24),(82,55,34),(104,72,46)])
ear(137,20,4,(232,190,160),(190,130,110))
# Kevin back
for x0,x1 in ((230,249),(265,284)): locks(x0,x1,9,26,curly=True)
ear(284,20,4,SK,(93,54,45))
# girl back: hair to ~row 44
for x0,x1 in ((375,398),(412,435)): locks(x0,x1,13,45)
ear(435,19,6,(231,178,138),(206,142,117))
nat.save('native_fixed.png')
# ---------- 5. portraits (cell edits in screenshot space)
def cell(r,i,c,y,col):
    x0=10+148*i+6*c; y0=130+150*r+6*y
    for yy in range(y0,y0+6):
        for xx in range(x0,x0+6): O[xx,yy]=col
def getc(r,i,c,y): return O[10+148*i+6*c+3,130+150*r+6*y+3]
for r in range(3):
    for i in range(8):
        pbg=getc(r,i,0,0)
        for y in range(0,19):
            for c in range(24):
                col=getc(r,i,c,y)
                if col==pbg: continue
                blu = col[2]>col[0]+12 or (col[1]>col[0] and lum(col)>100)
                if not blu: continue
                nb=[getc(r,i,c+dx,y+dy) for dx,dy in((1,0),(-1,0),(0,1),(0,-1)) if 0<=c+dx<24 and 0<=y+dy<24]
                if any(n==pbg for n in nb) or c>=21 or c<=2: cell(r,i,c,y,pbg)
# Jason red/orange streak in hair
for i in range(8):
    for y in range(0,10):
        for c in range(24):
            col=getc(0,i,c,y)
            if col==(170,54,49): cell(0,i,c,y,(104,72,48))
            elif col==(97,54,43): cell(0,i,c,y,(86,60,40))
# Kevin glasses in portraits
KS=(123,72,55)
for i in range(8):
    def closed(c0):
        rows={y for y in range(11,14) for c in range(c0,c0+3) if getc(1,i,c,y)==(216,210,206)}
        return len(rows)<=1
    for (rc,ic,inner_open) in ((7,8,'L'),(15,16,'R')):
        cl=closed(ic)
        for y in range(10,15):
            for c in range(rc,rc+5):
                corner=(y in(10,14)) and (c in(rc,rc+4))
                ring=y in(10,14) or c in(rc,rc+4)
                if corner: cell(1,i,c,y,KS)
                elif ring: cell(1,i,c,y,F)
        if cl:
            pat=[[Ln,Ln,G],[P,P,P],[Ln,Ln,Ln]]
        elif inner_open=='L':
            pat=[[Ln,Ln,G],[Ln,E,P],[Ln,P,P]]
        else:
            pat=[[Ln,Ln,G],[E,P,Ln],[P,P,Ln]]
        for dy in range(3):
            for dx in range(3): cell(1,i,ic+dx,11+dy,pat[dy][dx])
    for c in (12,13,14): cell(1,i,c,12,F)
# ---------- 6. paste sprite rows back
def paste(ny0,ny1):
    for y in range(ny0,ny1):
        for x in range(600):
            c=N[x,y]
            for yy in (2*y,2*y+1):
                for xx in (2*x,2*x+1): O[xx,yy]=c
paste(0,63); paste(366,430)
orig.save('fixed.png')
print(log)
