import sys; sys.path.insert(0,'.')
from PIL import Image
import importlib, side
a2=importlib.import_module('anim2')  # rebuilds front/back sheets
TW,TH=34,52
for n in ('jason','kevin','carla'):
    fb=Image.open(f'{n}_anim.png')  # rows S,N,W,E from anim2
    fr=side.render(n); NF=len(fr)
    assert fb.width//TW==NF,(fb.width//TW,NF)
    sh=Image.new('RGBA',(TW*NF,TH*4),(0,0,0,0))
    sh.paste(fb.crop((0,0,TW*NF,TH*2)),(0,0))
    for i,o in enumerate(fr):
        im=Image.new('RGBA',(TW,TH),(0,0,0,0)); p=im.load()
        for (x,y),c in o.items(): p[x,y]=c+(255,)
        sh.paste(im,(i*TW,2*TH)); sh.paste(im.transpose(Image.FLIP_LEFT_RIGHT),(i*TW,3*TH))
    sh.save(f'{n}_final.png'); sh.resize((sh.width*4,sh.height*4),Image.NEAREST).save(f'{n}_final_x4.png')
print('ok')
