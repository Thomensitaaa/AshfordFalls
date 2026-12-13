import sys; sys.path.insert(0, '/tmp/claude-0/s/122389989079/scratchpad/anim')
from npcgen import *
import animlib
C = lambda s: H(s.lstrip('#'))
LOOKS = {
  'ray': ('jason', dict(skin=C('#e0a882'), top=C('#2f7a5a'), inner=C('#e8e0d0'), bottom=C('#2e4a7a'), shoe=C('#5a3a2a'), headmap='RAY'), 8),
}
def sheet(n):
    base, look, tall = LOOKS[n]
    img, views, prm = build(base, look, tall)
    return animlib.make_sheet(img, views, n, gait=dict(ws=3.5, wa=3, wb=1, sw=0.5, rs=6.5, ra=5, rb=2), **prm)
if __name__ == '__main__':
    n = sys.argv[1]; sh = sheet(n); fh = sh.height // 4
    sh.save(f'/tmp/claude-0/s/122389989079/scratchpad/npc_{n}.png')
    Z = 6; cells = [(0, 0), (2, 0), (1, 0), (2, 6), (0, 6)]
    o = Image.new('RGBA', (len(cells) * 34 * Z, fh * Z), (28, 22, 40, 255))
    for i, (row, col) in enumerate(cells):
        f = sh.crop((col * 34, row * fh, col * 34 + 34, row * fh + fh)).resize((34 * Z, fh * Z), Image.NEAREST); o.alpha_composite(f, (i * 34 * Z, 0))
    o.save(f'/home/user/AshfordFalls/docs/arte/npcs/{n}.png')
