import sys; sys.path.insert(0, '/tmp/claude-0/s/122389989079/scratchpad/anim')
from npcgen import *
C = lambda s: H(s.lstrip('#'))
# Reparto inventado (no se usan los NPC del modelo): base, aspecto, estirón de adulto
def head(**k): return k
NPC = {
  'ray':   ('jason', dict(skin=C('#e0a882'), top=C('#2f7a5a'), inner=C('#e8e0d0'), bottom=C('#2e4a7a'), shoe=C('#5a3a2a'),
            head=head(skin=C('#e0a882'), hair=C('#4a2e1e'), hairStyle='side_part', facial='mustache', stubble=True, jaw=0.5, smile=True)), 8),
  'gus':   ('jason', dict(skin=C('#c88a60'), top=C('#8a3a2a'), inner=C('#8a3a2a'), bottom=C('#4a4a3a'), shoe=C('#3a2a1a'), fx=[apron(C('#7a5a3a'))],
            head=head(skin=C('#c88a60'), hair=C('#a0a0a0'), hairStyle='bald', facial='beard', facialCol=C('#b4b4b4'), brow=C('#d0d0d0'), browThick=2, rx=7.5, jaw=0.35, wrinkles=True)), 8),
  'hank':  ('jason', dict(skin=C('#d8a07a'), top=C('#7a9ac8'), inner=C('#7a9ac8'), bottom=C('#1f2a45'), shoe=C('#202024'), fx=[badge],
            head=head(skin=C('#d8a07a'), hair=C('#3a2a1a'), hairStyle='short', hat='cap', hatCol=C('#1f2a55'), facial='mustache', jaw=0.3, rx=7.5)), 8),
  'whit':  ('jason', dict(skin=C('#e0c0a8'), top=C('#8a7a5a'), inner=C('#d8d0c0'), bottom=C('#3a3a3a'), shoe=C('#2a2020'), fx=[coat_long(C('#8a7a5a'))],
            head=head(skin=C('#e0c0a8'), hair=C('#e8e8e8'), hairStyle='bald', hat='fedora', hatCol=C('#5a4a3a'), rx=6.5, jaw=0.7, wrinkles=True, brow=C('#d8d8d8'))), 6),
  'dot':   ('carla', dict(skin=C('#f0c8a8'), top=C('#e88aa8'), bottom=C('#d87898'), shoe=C('#f4f4f4'), fx=[apron(C('#f4f0e6'))],
            head=head(skin=C('#f0c8a8'), hair=C('#c8502a'), hairStyle='bun', hat='waitress', hatCol=C('#f4f4f4'), lips=C('#c83a4a'), smile=True, rx=6.5, jaw=0.6)), 6),
  'edna':  ('carla', dict(skin=C('#f2d2b8'), top=C('#6a8ac0'), bottom=C('#9a6a8a'), shoe=C('#4a3a30'),
            head=head(skin=C('#f2d2b8'), hair=C('#c8c8d0'), hairStyle='perm', glasses=True, wrinkles=True, lips=C('#b86a78'), rx=6.5, jaw=0.6)), 4),
  'danny': ('kevin', dict(skin=C('#f0c8a0'), top=C('#28a0e0'), bottom=C('#4a6aa0'), shoe=C('#e0e0e0'), fx=[stripes(C('#f4f0e6'))],
            head=head(kid=True, skin=C('#f0c8a0'), hair=C('#e0b048'), hairStyle='bowl', glasses=True, glassCol=C('#6a4a2a'), freckles=True, iris=C('#3a5a8a'))), 0),
  # peatones
  'ped0':  ('jason', dict(skin=C('#8a5a3a'), top=C('#e0c040'), inner=C('#3a3a4a'), bottom=C('#3a3a3a'), shoe=C('#141414'),
            head=head(skin=C('#8a5a3a'), hair=C('#1a1010'), hairStyle='buzz', facial='beard', facialCol=C('#1a1010'), jaw=0.4)), 8),
  'ped1':  ('carla', dict(skin=C('#e8b890'), top=C('#7a3ad8'), bottom=C('#2e4a7a'), shoe=C('#f2f2f2'),
            head=head(skin=C('#e8b890'), hair=C('#d8a040'), hairStyle='long', hat='band', hatCol=C('#28a0e0'), lips=C('#d0607a'), rx=6.5, jaw=0.6)), 6),
  'ped2':  ('kevin', dict(skin=C('#c88a60'), top=C('#c8283c'), bottom=C('#2e4a7a'), shoe=C('#f2f2f2'),
            head=head(kid=True, skin=C('#c88a60'), hair=C('#2a1a10'), hairStyle='spiky')), 0),
  'ped3':  ('jason', dict(skin=C('#f2d0b0'), top=C('#3a3a4a'), inner=C('#f4f0e6'), bottom=C('#8a7050'), shoe=C('#3a2a1a'),
            head=head(skin=C('#f2d0b0'), hair=C('#8a3a1a'), hairStyle='side_part', glasses=True, jaw=0.6)), 8),
  'ped4':  ('carla', dict(skin=C('#6a4028'), top=C('#2f8a6a'), bottom=C('#1a1a24'), shoe=C('#f2f2f2'),
            head=head(skin=C('#6a4028'), hair=C('#1a1010'), hairStyle='perm', lips=C('#8a3a3a'), rx=6.5, jaw=0.6)), 6),
  'ped5':  ('jason', dict(skin=C('#d8a07a'), top=C('#4a6aa0'), inner=C('#e8e0d0'), bottom=C('#3a3a3a'), shoe=C('#2a2020'),
            head=head(skin=C('#d8a07a'), hair=C('#d8d8d8'), hairStyle='short', facial='mustache', facialCol=C('#e0e0e0'), wrinkles=True, jaw=0.5)), 6),
}
GAITS = {'kevin': dict(ws=3, wa=2.5, wb=2, sw=0, rs=6, ra=4.5, rb=3), 'carla': dict(ws=4, wa=2.5, wb=1, sw=0, rs=7, ra=5, rb=2), 'jason': dict(ws=3.5, wa=3, wb=1, sw=0.5, rs=6.5, ra=5, rb=2)}
OLD = {'whit': dict(ws=2.5, wa=1.5, wb=0, sw=0, rs=4.5, ra=3, rb=1), 'edna': dict(ws=2.5, wa=1.5, wb=0, sw=0, rs=4.5, ra=3, rb=1)}
def render(name):
    base, look, tall = NPC[name]
    img, views, prm = build(base, look, tall)
    return img, animlib.make_sheet(img, views, name, gait=OLD.get(name, GAITS[base]), **prm), prm
if __name__ == '__main__':
    for n in (sys.argv[1:] or NPC):
        img, sh, prm = render(n)
        sh.save(f'/tmp/claude-0/s/122389989079/scratchpad/npc_{n}.png')
        print(n, sh.size, prm)
