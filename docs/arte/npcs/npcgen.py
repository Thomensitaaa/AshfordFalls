# Generador de NPC a partir de los cuerpos de Jason, Kevin y Carla (modelo 2 corregido).
# Cambia colores por capas (piel, pelo, ropa...), añade complementos y estira a los adultos.
import sys, colorsys
sys.path.insert(0, '/tmp/claude-0/s/122389989079/scratchpad/anim')
from PIL import Image
import animlib

SRC_IMG = Image.open('/tmp/claude-0/s/122389989079/scratchpad/fix/native_fixed2.png').convert('RGB'); SRC = SRC_IMG.load()
BG = (28, 22, 40)
lum = lambda c: 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]
H = lambda s: tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
hx = lambda L: {H(s) for s in L.split()}

# x de la ventana de cada vista (como en anim2: ventana = xs-5 .. xs+29, y 5..57)
BASES = {
    'jason': {'S': 11, 'W': 44, 'N': 81},
    'kevin': {'S': 160, 'W': 195, 'N': 230},
    'carla': {'S': 305, 'W': 342, 'N': 375},
}
# Capas por color (y franja vertical). 'shoe' solo por debajo de y=50.
CLS = {
    'jason': {
        'hair': hx('402a19 3e2918 523722 68482e 331d16 261713 3d2818 362316 3d2618 2c1d11 3f2a19 2e1d13 3a271b 3f2517 543824 573d28'),
        'skin': hx('f5d1ab eac0a5 c39282 be7b71 cda498'),
        'top': hx('bb362f 8b2724 aa3631 b9342e 6d221f bd3c35'),
        'inner': hx('2e2f3a 363843 292124 3c302a'),
        'bottom': hx('37446b 4c5980 2e2f3a 363843 952b25'),
        'shoe': hx('f9ede2 cda498 be7b71 c39282 61362b aa3631 6d221f bd3c35'),
    },
    'kevin': {
        'hair': hx('261817 1d1116 21181e 312220 251716 201216 5d473e 1b1110 221516'),
        'skin': hx('7b4837 5d362d 7d5741 654037 894d2e 1b1017'),
        'top': hx('d6782f ee8c38 a55b28 eb8937 ab6025 ac7845'),
        'bottom': hx('94966c 797865 685248 483332 442a2b 1b151a'),
        'shoe': hx('d8d2ce 685248 483332 392120 291b1d 1f171c 442a2b'),
    },
    'carla': {
        'hair': hx('221616 171116 362d3a 655962 221516 271a19 1e1315 271817 2b1918 241818 1d0f12 120c10 180f0f 261513 342425 b398a5'),
        'band': hx('b04045 562929 91544b'),
        'skin': hx('ce8e75 e4af88 e8b48d e7b28a dca280 b66a5e e7b089'),
        'top': hx('fcfcfd fefefe cec1c9 c6afb4 f4f3f7'),
        'bottom': hx('433d52 5c6285 110d10'),
        'shoe': hx('9095ba fcfcfd fefefe cec1c9 c6afb4 f4f3f7'),
    },
}
YR = {'hair': (0, 34), 'band': (0, 30), 'skin': (0, 50), 'top': (28, 46), 'inner': (28, 43), 'bottom': (40, 51), 'shoe': (50, 60)}


def classify(base, c, y):
    for k, S in CLS[base].items():
        y0, y1 = YR[k]
        if base == 'carla' and k == 'hair': y1 = 50
        if c in S and y0 <= y < y1:
            return k
    return None


def ramp(colors, target):
    """Mapea un grupo de colores a otro tono conservando su luz relativa."""
    if not colors: return {}
    m = sum(lum(c) for c in colors) / len(colors)
    th, ts, tv = colorsys.rgb_to_hsv(*[v / 255 for v in target])
    out = {}
    for c in colors:
        k = lum(c) / max(m, 1)
        v = max(0, min(1, tv * k))
        out[c] = tuple(round(q * 255) for q in colorsys.hsv_to_rgb(th, ts * (0.85 + 0.15 * min(k, 1.3)), v))
    return out


def build(base, look, tall=0):
    """Devuelve (imagen fuente, {vista: xs}, parámetros) para animlib."""
    W = 34
    pad = tall
    img = Image.new('RGB', (W * 3 + 10, 66 + pad), BG); P = img.load()
    views = {}
    for i, v in enumerate(('S', 'W', 'N')):
        xs = BASES[base][v]; x0 = xs - 5
        # 1) capas y colores
        cells = {}
        groups = {}
        for y in range(5, 58):
            for x in range(W):
                c = SRC[x0 + x, y]
                if c == BG: continue
                k = classify(base, c, y)
                # rayas reflectantes de la chaqueta de Jason -> tela lisa
                if base == 'jason' and k is None and 31 <= y <= 42 and 14 <= x <= 19 and lum(c) >= 25:
                    c, k = H('2e2f3a'), 'inner'
                if base == 'jason' and 35 <= y <= 38 and k in ('skin', None) and lum(c) >= 25 and not look.get('keep_stripes'):
                    c, k = H('b9342e'), 'top'
                cells[(x, y)] = (c, k)
                if k: groups.setdefault(k, set()).add(c)
        maps = {k: ramp(cs, look[k]) for k, cs in groups.items() if k in look and look[k]}
        grid = {}
        for (x, y), (c, k) in cells.items():
            grid[(x, y)] = maps.get(k, {}).get(c, c)
        # 1b) cabeza propia: se quita la del cuerpo base y se pinta la nueva
        if look.get('head') or look.get('headmap'):
            from heads import Head
            for q in [q for q in grid if q[1] <= 28]: grid.pop(q)
            for q in [q for q, (c, k) in cells.items() if k in ('hair', 'band') and q[1] > 28 and q in grid]: grid.pop(q)
            # contorno huérfano de la melena quitada
            for _ in range(3):
                for q in [q for q in grid if q[1] > 28 and lum(grid[q]) < 25]:
                    if not any((q[0] + dx, q[1] + dy) in grid and lum(grid[(q[0] + dx, q[1] + dy)]) >= 25 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): grid.pop(q)
            # rellenar huecos del cuerpo que tapaba la melena
            if v == 'S': build.front = {q: c for q, c in grid.items() if q[1] > 28}
            for y in range(29, 51):
                xs_ = [x for (x, yy) in grid if yy == y and lum(grid[(x, yy)]) >= 25]
                if v == 'N' and hasattr(build, 'front'):
                    fx_ = [x for (x, yy) in build.front if yy == y]
                    if fx_ and (not xs_ or max(xs_) - min(xs_) < max(fx_) - min(fx_) - 3):
                        for x in fx_:
                            if (x, y) not in grid or lum(grid[(x, y)]) < 25: grid[(x, y)] = build.front[(x, y)]
                        continue
                if len(xs_) < 2: continue
                for x in range(min(xs_), max(xs_) + 1):
                    if (x, y) not in grid:
                        n = min(xs_, key=lambda q: abs(q - x)); grid[(x, y)] = grid[(n, y)]
            if look.get('headmap'):
                import importlib, handheads; importlib.reload(handheads)
                hm = look['headmap'] if isinstance(look['headmap'], dict) else getattr(handheads, look['headmap'])
                rows = hm.get(v) or hm.get('S'); pal = hm['pal']
                hp, hl = {}, {}
                for jj, row in enumerate(rows):
                    for ii, ch in enumerate(row):
                        if ch != '.': hp[(handheads.COL0 + ii, handheads.ROW0 + jj)] = pal[ch]; hl[(handheads.COL0 + ii, handheads.ROW0 + jj)] = 'map'
            else:
                hp, hl = Head(look['head'], v).paint()
            for q, c in hp.items():
                if q[1] <= 28 or q not in grid or cells.get(q, (0, None))[1] in (None, 'skin') or hl[q] in ('fh',):
                    if q[1] > 28 and q in grid and hl[q] == 'out': continue
                    grid[q] = c
        # 2) complementos sobre la vista
        for f in look.get('fx', []):
            f(grid, v, cells)
        # 3) estirar adultos: filas de torso y de piernas duplicadas
        rows = list(range(5, 58))
        if tall:
            extra = []
            t_rows = [34, 36, 38, 40][:tall // 2]
            l_rows = [46, 48, 50, 52][:tall // 2]
            for y in rows:
                extra.append(y)
                if y in t_rows or y in l_rows: extra.append(y)
            rows = extra
        ox = 5 + i * W
        for ny, sy in enumerate(rows):
            for x in range(W):
                c = grid.get((x, sy))
                if c: P[ox + x, 5 + ny] = c
        views[v] = ox + 5
    hip = 43 + (len([34, 36, 38, 40][:tall // 2]) if tall else 0)
    return img, views, dict(th=52 + tall, y0=5, hip=hip, shy=31)


# ---------------------------------------------------------------- complementos
def put(grid, pts, col):
    for p in pts: grid[p] = col


def mustache(col):
    def f(grid, v, cells):
        hi = tuple(min(255, q + 35) for q in col)
        if v == 'S': put(grid, [(x, 26) for x in range(15, 21)] + [(x, 25) for x in range(16, 20)] + [(14, 27), (21, 27)], col); put(grid, [(17, 25), (18, 25)], hi)
        elif v == 'W': put(grid, [(x, 26) for x in range(11, 17)] + [(x, 25) for x in range(12, 16)] + [(10, 27)], col); put(grid, [(13, 25)], hi)
    return f


def beard(col):
    def f(grid, v, cells):
        if v == 'N': return
        rng = range(10, 24) if v == 'S' else range(9, 22)
        for (x, y), (c, k) in cells.items():
            if k == 'skin' and 25 <= y <= 29 and x in rng and not (y == 25 and x % 3): grid[(x, y)] = col
        mustache(col)(grid, v, cells)
    return f


def glasses(frame=(40, 30, 34), lens=(150, 160, 180)):
    def f(grid, v, cells):
        if v == 'N': return
        eyes = [(13, 17), (20, 23)] if v == 'S' else [(10, 13), (16, 20)]
        for a, b in eyes:
            for x in range(a, b + 1): grid[(x, 20)] = frame; grid[(x, 24)] = frame
            for y in range(21, 24): grid[(a, y)] = frame; grid[(b, y)] = frame
        bx = (18, 20) if v == 'S' else (14, 16)
        for x in range(*bx): grid[(x, 21)] = frame
    return f


def cap(col, brim=None):
    brim = brim or tuple(max(0, q - 40) for q in col)
    def f(grid, v, cells):
        xs = [x for (x, y) in cells if y <= 14]
        a, b = min(xs), max(xs)
        for y in range(8, 16):
            for x in range(a, b + 1):
                if (x, y) in grid or y >= 9: grid[(x, y)] = col if y < 15 else brim
        for x in range(a, b + 1): grid[(x, 8)] = (16, 10, 18)
        if v == 'S': put(grid, [(x, 16) for x in range(a + 2, b - 1)], brim)
        if v == 'W': put(grid, [(x, 16) for x in range(a - 3, a + 9)], brim)
        if v != 'N': put(grid, [(a + (b - a) // 2, 11), (a + (b - a) // 2 + 1, 11)], (230, 200, 80))
    return f


def fedora(col, band=(30, 24, 22)):
    def f(grid, v, cells):
        xs = [x for (x, y) in cells if y <= 14]
        a, b = min(xs), max(xs)
        for y in range(4, 14):
            for x in range(a + 2, b - 1): grid[(x, y)] = col if y != 12 else band
        put(grid, [(x, 4) for x in range(a + 2, b - 1)], (16, 10, 18))
        for x in range(a - 2, b + 3): grid[(x, 14)] = tuple(max(0, q - 30) for q in col); grid[(x, 15)] = (16, 10, 18)
        put(grid, [(a + 6, 5), (a + 7, 5), (a + 8, 6)], tuple(max(0, q - 25) for q in col))
    return f


def bald(skin):
    """Pelo -> piel lisa con un brillo; queda una corona fina de pelo a la altura de las orejas."""
    hi = tuple(min(255, q + 30) for q in skin); sh = tuple(max(0, q - 28) for q in skin)
    def f(grid, v, cells):
        pts = [(x, y) for (x, y), (c, k) in cells.items() if k == 'hair' and y <= 19 and (x, y) in grid]
        if not pts: return
        a = min(x for x, y in pts); b = max(x for x, y in pts); t = min(y for x, y in pts)
        for (x, y) in pts:
            if y >= 17 and (x <= a + 1 or x >= b - 1): continue          # corona lateral
            grid[(x, y)] = hi if (y <= t + 2 and abs(x - (a + b) / 2 + 2) < 2) else sh if (x <= a + 1 or x >= b - 1) else skin
    return f


def apron(col):
    def f(grid, v, cells):
        if v == 'N':
            put(grid, [(x, 41) for x in range(9, 25)], tuple(max(0, q - 50) for q in col)); return
        a, b = (10, 23) if v == 'S' else (8, 20)
        for (x, y), (c, k) in cells.items():
            if k in ('top', 'inner', 'bottom') and 33 <= y <= 48 and a <= x <= b and lum(c) > 20:
                grid[(x, y)] = col if (x + y) % 5 else tuple(max(0, q - 22) for q in col)
    return f


def badge(grid, v, cells):
    if v == 'S': put(grid, [(12, 34), (13, 34), (12, 35)], (240, 200, 70))
    if v == 'W': put(grid, [(10, 34), (11, 34)], (240, 200, 70))


def closed_shirt(col):
    """Cierra la chaqueta abierta: la camiseta interior pasa a ser la misma prenda."""
    def f(grid, v, cells):
        m = ramp({c for (c, k) in cells.values() if k == 'inner'}, col)
        for (x, y), (c, k) in cells.items():
            if k == 'inner' and y < 43: grid[(x, y)] = m[c]
    return f


def coat_long(col):
    """Gabardina: prolonga la prenda de arriba por los muslos."""
    def f(grid, v, cells):
        tops = {x for (x, y), (c, k) in cells.items() if k == 'top' and 38 <= y <= 42}
        if not tops: return
        a, b = min(tops), max(tops)
        for y in range(43, 49):
            for x in range(a, b + 1):
                if (x, y) in grid: grid[(x, y)] = col if x not in (a, b) else tuple(max(0, q - 40) for q in col)
        for x in range(a, b + 1): grid[(x, 49)] = (16, 10, 18)
    return f


def stripes(col, every=3):
    def f(grid, v, cells):
        for (x, y), (c, k) in cells.items():
            if k == 'top' and y % every == 0: grid[(x, y)] = col
    return f


def short_hair(top=3, side=1):
    """Pelo corto de adulto: quita volumen arriba y a los lados y redondea la coronilla."""
    st = {}
    def f(grid, v, cells):
        face = [x for (x, y), (c, k) in cells.items() if k == 'skin' and 21 <= y <= 27]
        if face: a, b = min(face) - side, max(face) + side
        elif 'ab' in st: a, b = st['ab']
        else: return
        if v == 'S': st['ab'] = (a, b)
        hy = min(y for (x, y), (c, k) in cells.items() if y < 20) + top
        for (x, y) in list(grid):
            if y > 30: continue
            c = grid[(x, y)]; k = cells.get((x, y), (None, None))[1]
            r = max(0, 3 - (y - hy))                        # redondeo de la coronilla
            if y < hy or ((x < a + r or x > b - r) and y < hy + 3): grid.pop((x, y)); continue
            if y < 21 and (x < a or x > b) and (k == 'hair' or lum(c) < 25): grid.pop((x, y))
        for p in [p for p in grid if p[1] < 30 and lum(grid[p]) < 25]:
            if not any(lum(grid.get((p[0] + dx, p[1] + dy), (0, 0, 0))) >= 25 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): grid.pop(p)
    return f
