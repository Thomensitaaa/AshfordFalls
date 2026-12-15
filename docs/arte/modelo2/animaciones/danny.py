# Danny a partir de la hoja de Jason (modelo 2): mismas animaciones y vistas, recoloreado y retocado.
# Pelo rubio de punta, ojos verdes, sin gafas, camiseta azul con rayas claras, vaqueros claros y zapatillas blancas.
# Uso: python3 danny.py  (desde la raíz del repo) -> assets/sprites/danny.png y danny_retrato.png
from PIL import Image
TW, TH = 34, 52
lum = lambda c: 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]

HAIR = {(61, 38, 24), (64, 42, 25), (54, 35, 22), (58, 39, 27), (51, 29, 22), (62, 41, 24), (63, 42, 25), (63, 37, 23), (97, 54, 43), (84, 56, 36), (63, 37, 23), (38, 23, 19)}
JACKET = {(139, 39, 36), (189, 60, 53), (109, 34, 31), (170, 54, 49), (185, 52, 46), (187, 54, 47)}
TEE = {(60, 48, 42), (46, 47, 58), (54, 56, 67), (41, 33, 36)}
JEANS = {(55, 68, 107): (70, 108, 170), (76, 89, 128): (96, 138, 198), (97, 101, 132): (140, 176, 222), (46, 47, 58): (52, 82, 136), (54, 56, 67): (60, 92, 146)}
SKIN = {(245, 209, 171), (234, 192, 165), (205, 164, 152), (195, 146, 130), (190, 123, 113)}
WHITE = (249, 237, 226)
BLONDE = [(112, 78, 34), (168, 122, 54), (214, 168, 84), (240, 206, 122), (252, 232, 160)]
BLUE = {'dk': (30, 56, 118), 'md': (44, 84, 168), 'bs': (58, 108, 200)}
STRIPE = {'dk': (84, 124, 190), 'md': (118, 160, 226), 'bs': (150, 190, 240)}
GREEN = [(28, 92, 52), (56, 150, 84)]
LASH = (14, 10, 14)
PBG = (68, 35, 42)        # fondo del retrato
OUTL = (16, 10, 18)

def hair_col(c):
    l = lum(c)
    if l < 27: return BLONDE[0]
    if l < 40: return BLONDE[1]
    if l < 47: return BLONDE[2]
    return BLONDE[3]

def shirt_tone(c):
    l = lum(c)
    return 'dk' if l < 50 else 'md' if l < 75 else 'bs'

def bowl(O, P, pts, top, wy0, fx, fy, W, H):
    """Corte tazón: borra el pelo de Jason y pinta una cúpula redonda con flequillo recto (por detrás, hasta la nuca)."""
    col = lambda x, y: P[x, y][:3]
    head = [(x, y) for (x, y) in pts if y < top and col(x, y) != PBG]
    if not head: return
    empty = lambda q: O[q][3] == 0 or O[q][:3] == PBG
    hx0, hx1 = min(x for x, _ in head), max(x for x, _ in head); hy0 = min(y for _, y in head)
    face = {(x, y) for (x, y) in head if col(x, y) in SKIN or col(x, y) == WHITE or O[x, y][:3] in (GREEN[0], GREEN[1], LASH)}
    back = wy0 is None
    if back:
        skin_rows = [y for (x, y) in face]
        bangs = hy0 + round(0.62 * (top - hy0))          # parte más ancha; por debajo se estrecha hasta la nuca
    else:
        bangs = wy0 - 2                                       # el flequillo llega justo encima de las pestañas
    # borrar todo lo que no es cara (y la cara que quede tapada por el flequillo)
    for (x, y) in head:
        if (x, y) not in face or y <= bangs: O[x, y] = (0, 0, 0, 0) if fy + TH <= H or W > 24 else PBG + (255,)
    cx = (hx0 + hx1) / 2; rx = (hx1 - hx0) / 2 - 0.5; dtop = hy0 + 1
    hair = set()
    for y in range(dtop, bangs + 1):
        t = (bangs - y) / max(1, bangs - dtop + 1)
        hw = rx * (1 - t ** 1.8) ** 0.5
        for x in range(round(cx - hw), round(cx + hw) + 1): hair.add((x, y))
    # mechones laterales que tapan las orejas (de frente/de lado), o la nuca redondeada (de espaldas)
    flap = 5 if not back else top - bangs - 1             # por detrás, hasta el cuello de la camiseta
    for y in range(bangs + 1, min(bangs + flap + 1, top)):
        fxs = [x for (x, yy) in face if yy == y]
        k = y - bangs
        if back:
            hw = rx - 0.55 * k
            for x in range(round(cx - hw), round(cx + hw) + 1): hair.add((x, y))
        elif fxs:
            fl, fr = min(fxs), max(fxs)
            for x in range(round(cx - rx + k // 2), fl + (1 if k < 3 else 0)): hair.add((x, y))
            for x in range(fr - (1 if k < 3 else 0) + 1, round(cx + rx - k // 2) + 1): hair.add((x, y))
    hair = {(x, y) for (x, y) in hair if fx <= x < min(fx + TW, W) and fy <= y < min(fy + TH, H)}
    hh = max(1, bangs - dtop)
    for (x, y) in hair:
        t = (y - dtop) / hh; u = (x - cx) / max(1, rx)
        c = BLONDE[2]
        if t < 0.28: c = BLONDE[3]
        if 0.3 <= t < 0.42 and abs(u + 0.15) < 0.55 and (x + y) % 2 == 0: c = BLONDE[4]          # brillo
        if t >= 0.45 and (x - round(cx)) % 4 == 0: c = BLONDE[1]                                # mechones
        if u > 0.72 or (y > bangs and not back): c = BLONDE[1]                                  # sombra lateral
        if y == bangs and not back and x % 2 == 0: c = BLONDE[1]                                 # punta del flequillo
        if back and y > bangs:
            c = BLONDE[1] if (x - round(cx)) % 3 == 0 else BLONDE[2]
            if y >= top - 2: c = BLONDE[1] if x % 2 else BLONDE[0]                               # puntas en la nuca
        O[x, y] = c + (255,)
    # contorno negro hacia fuera
    for (x, y) in list(hair):
        for dx, dy in ((1, 0), (-1, 0), (0, -1), (0, 1)):
            q = (x + dx, y + dy)
            if q in hair or not (fx <= q[0] < min(fx + TW, W) and fy <= q[1] < min(fy + TH, H)): continue
            if empty(q): O[q] = OUTL + (255,)

def recolor(img, head_only=False):
    im = img.convert('RGBA'); P = im.load(); W, H = im.size
    out = im.copy(); O = out.load()
    for fx in range(0, W, TW):
        for fy in range(0, H, TH):
            pts = [(x, y) for y in range(fy, min(fy + TH, H)) for x in range(fx, min(fx + TW, W)) if P[x, y][3]]
            if not pts: continue
            col = lambda x, y: P[x, y][:3]
            shirt_y = [y for (x, y) in pts if col(x, y) in JACKET]
            top = min(shirt_y) if shirt_y else fy + TH
            jy = [y for (x, y) in pts if col(x, y) == (76, 89, 128) and y > top]
            waist = min(jy) if jy else fy + TH
            bottom = max(y for _, y in pts)
            # caja de los ojos: blancos de la cara (en la cabeza) ±2 columnas, una fila por arriba y por abajo
            wh = [(x, y) for (x, y) in pts if y < top and col(x, y) == WHITE]
            eyes = set()
            if wh:
                ey0, ey1 = min(y for _, y in wh) - 1, max(y for _, y in wh) + 1
                for (wx, wy) in wh:
                    for x in range(wx - 2, wx + 3):
                        for y in range(ey0, ey1 + 1): eyes.add((x, y))
            hands = waist - 3
            rows = {}
            for (x, y) in pts: rows.setdefault(y, []).append(x)
            for (x, y) in pts:
                c = col(x, y); a = P[x, y][3]
                if y < top:                                    # cabeza
                    if (x, y) in eyes and lum(c) < 75 and c not in SKIN:
                        if y <= ey0: O[x, y] = LASH + (a,); continue                   # pestañas negras
                        nb = [col(x + d, y) for d in (-1, 1) if 0 <= x + d < W and P[x + d, y][3]]
                        O[x, y] = (GREEN[1] if WHITE in nb else GREEN[0]) + (a,)
                    elif c not in SKIN and c != WHITE and c[0] >= c[1] >= c[2] and c[0] - c[2] >= 12 and 18 <= lum(c) < 130:
                        O[x, y] = hair_col(c) + (a,)
                elif y < waist:                                # camiseta (sin chaqueta: todo azul, con rayas)
                    xs = rows[y]; lx, rx = min(xs), max(xs)
                    sleeve = hands - 5 <= y <= hands and (lx < x <= lx + 3 or rx - 3 <= x < rx)
                    if sleeve and (c in JACKET or c in TEE or c in SKIN or c == WHITE):
                        O[x, y] = ((226, 182, 150) if (x == lx + 3 or x == rx - 3) else (245, 209, 171)) + (a,)   # brazos al aire (manga corta)
                    elif c in JACKET or c in TEE or c == (97, 54, 43) or (c[0] > 2 * c[1] and c[0] > 90) or ((c in SKIN or c == WHITE) and y < hands):
                        t = shirt_tone(c) if (c in JACKET or c[0] > 2 * c[1]) else 'md'
                        O[x, y] = (STRIPE if (y - top) % 4 == 2 else BLUE)[t] + (a,)
                elif y >= bottom - 3:                          # zapatillas blancas
                    if c in SKIN: O[x, y] = ((226, 228, 236) if lum(c) > 170 else (176, 182, 196)) + (a,)
                    elif c in JACKET or c == (97, 54, 43): O[x, y] = (150, 156, 170) + (a,)
                    elif c in JEANS: O[x, y] = JEANS[c] + (a,)
                else:                                          # vaqueros claros (y el bajo de la chaqueta, azul)
                    if c in JEANS: O[x, y] = JEANS[c] + (a,)
                    elif c in JACKET or (c[0] > 2 * c[1] and c[0] > 90): O[x, y] = BLUE[shirt_tone(c)] + (a,)
            bowl(O, P, pts, top, (min(y for _, y in wh) if wh else None), fx, fy, W, H)
    return out

if __name__ == '__main__':
    sheet = recolor(Image.open('assets/sprites/jason.png'))
    sheet.save('assets/sprites/danny.png')
    sheet.resize((sheet.width * 4, sheet.height * 4), Image.NEAREST).save('docs/arte/modelo2/animaciones/danny_final_x4.png')
    ret = recolor(Image.open('assets/sprites/jason_retrato.png'))
    ret.save('assets/sprites/danny_retrato.png')
    print('ok', sheet.size, ret.size)
