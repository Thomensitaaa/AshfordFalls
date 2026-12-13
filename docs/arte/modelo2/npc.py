import colorsys
from PIL import Image
nat=Image.open('native_fixed.png').convert('RGB'); N=nat.load()
BG=(28,22,40)
lum=lambda c:0.299*c[0]+0.587*c[1]+0.114*c[2]
BOX={i+1:b for i,b in enumerate([(9,32),(45,69),(85,105),(123,142),(159,179),(197,216),(230,254),(270,293),(307,330),(345,369),(381,404),(419,443),(455,478),(490,513),(526,550),(566,589)])}
def edge(x,y): return any(N[x+dx,y+dy]==BG for dx,dy in((1,0),(-1,0),(0,1),(0,-1)))
def recolor_ramp(i,y0,y1,base,keep=lambda c:True):
    x0,x1=BOX[i]; px=[(x,y) for y in range(y0,y1) for x in range(x0-1,x1+2) if N[x,y]!=BG and lum(N[x,y])>45 and keep(N[x,y])]
    if not px: return
    m=sum(lum(N[p]) for p in px)/len(px); bl=lum(base)
    for p in px:
        k=lum(N[p])/m
        N[p]=tuple(max(0,min(255,round(v*k))) for v in base)
def hair(i,target_rgb,y0=374,y1=394,ytop=380):
    x0,x1=BOX[i]
    pal={N[x,y] for y in range(y0,ytop) for x in range(x0,x1+1) if N[x,y]!=BG and 30<lum(N[x,y])<200}
    th,ts,tv=colorsys.rgb_to_hsv(*[v/255 for v in target_rgb])
    vals=sorted(colorsys.rgb_to_hsv(*[v/255 for v in c])[2] for c in pal); mv=vals[len(vals)//2]
    for y in range(y0,y1):
        for x in range(x0-1,x1+2):
            c=N[x,y]
            if c in pal:
                h,s,v=colorsys.rgb_to_hsv(*[q/255 for q in c])
                nv=max(0,min(1,v/mv*tv))
                N[x,y]=tuple(round(q*255) for q in colorsys.hsv_to_rgb(th,ts,nv))
# beige shirts -> distinct clothes
recolor_ramp(3,395,406,(118,128,82))   # olive cardigan
recolor_ramp(5,395,406,(132,60,64))    # maroon shirt
# clone boys: hair variety
hair(9,(34,30,36))      # black
hair(13,(170,78,40))    # ginger
hair(16,(196,160,104))  # sandy
# clones of protagonists
hair(15,(92,60,38))     # blonde -> brown
x0,x1=BOX[14]
for y in range(372,384):
    for x in range(x0,x1+1):
        c=N[x,y]
        if c[0]>130 and c[1]<100: N[x,y]=(232,196,64) if lum(c)>80 else (176,140,40)
nat.save('native_fixed2.png')
