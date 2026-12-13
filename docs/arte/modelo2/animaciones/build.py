import sys; sys.path.insert(0,'.')
from PIL import Image
import importlib
importlib.import_module('anim2')  # hojas S,N,W,E con los sprites del modelo
TW,TH=34,52
for n in ('jason','kevin','carla'):
    fb=Image.open(f'{n}_anim.png')
    sh=Image.new('RGBA',fb.size,(0,0,0,0))
    for dst,src in enumerate((0,1,3,2)):  # demo: S,N,E,W
        sh.paste(fb.crop((0,src*TH,fb.width,(src+1)*TH)),(0,dst*TH))
    sh.save(f'{n}_final.png'); sh.resize((sh.width*4,sh.height*4),Image.NEAREST).save(f'{n}_final_x4.png')
print('ok')
