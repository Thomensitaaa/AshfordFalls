# Cabezas propias para cada NPC (no se reutiliza la cara ni el pelo de los protagonistas).
# Se pintan en la rejilla de la ventana de 34 px de ancho; la barbilla cae en la fila 28
# para encajar con el cuello de los cuerpos del modelo 2.
import math

OUT = (20, 12, 22)


def sh(c, k):
    return tuple(max(0, min(255, round(q * (1 + k)))) for q in c)


def mix(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


class Head:
    def __init__(self, spec, view):
        self.s, self.v = spec, view
        self.px = {}
        self.layer = {}          # qué es cada píxel: skin, hair, hat, out...
        s = spec
        self.skin = s['skin']; self.skinS = sh(s['skin'], -0.16); self.skinD = sh(s['skin'], -0.32); self.skinL = sh(s['skin'], 0.08)
        self.hair = s.get('hair', (60, 40, 30)); self.hairS = sh(self.hair, -0.3); self.hairD = sh(self.hair, -0.5); self.hairL = sh(self.hair, 0.28)
        self.kid = s.get('kid', False)
        self.cx = {'S': 16.5, 'W': 16.0, 'N': 16.5}[view]
        self.fx = {'S': 0, 'W': -2.5, 'N': 0}[view]     # desplazamiento de los rasgos (3/4 mirando a la izquierda)
        self.top = s.get('top', 11 if not self.kid else 10)
        self.rx = s.get('rx', 7.0 if not self.kid else 7.5)
        self.jaw = s.get('jaw', 0.55)                     # cuánto se estrecha la mandíbula
        self.eyeY = s.get('eyeY', 21 if not self.kid else 21)

    def put(self, x, y, c, layer):
        x, y = int(round(x)), int(round(y))
        if 0 <= x < 34 and 0 <= y < 60:
            self.px[(x, y)] = c; self.layer[(x, y)] = layer

    # ------------------------------------------------ cráneo y cara
    def half_width(self, y):
        t, rx = self.top, self.rx
        if y < t: return -1
        if y < t + 4:  # coronilla redondeada
            d = (t + 4 - y) / 4.5
            return rx * math.sqrt(max(0, 1 - d * d))
        if y <= 23: return rx
        return max(2.0, rx - (y - 23) * self.jaw * (1.4 if y >= 27 else 1))

    def face(self):
        v = self.v
        for y in range(self.top, 29):
            hw = self.half_width(y)
            if hw < 0: continue
            a = self.cx - hw + (0.8 if v == 'W' else 0); b = self.cx + hw - (0.3 if v == 'W' else 0)
            for x in range(int(math.floor(a + 0.5)), int(math.floor(b + 0.5)) + 1):
                # sombreado: lado derecho y bajo la barbilla
                rel = (x - a) / max(1, b - a)
                c = self.skin
                if rel > 0.82 or y >= 28: c = self.skinS
                if rel < 0.12 and v == 'S': c = self.skinS
                if v == 'W' and rel > 0.62: c = self.skinS
                if rel < 0.35 and y < 20 and v != 'N': c = self.skinL if (x + y) % 2 else self.skin
                self.put(x, y, c, 'skin')
        # orejas
        ey = self.eyeY + 1
        if v == 'S':
            for dx in (-1, 1):
                ex = self.cx + dx * (self.rx + 1)
                for y in range(ey - 1, ey + 3): self.put(ex, y, self.skinS, 'skin')
                self.put(ex - dx * 0, ey + 1, self.skinD, 'skin')
        elif v == 'W':
            ex = self.cx + self.rx - 0.5
            for y in range(ey - 1, ey + 3):
                self.put(ex, y, self.skin, 'skin'); self.put(ex + 1, y, self.skinS, 'skin')
            self.put(ex, ey + 1, self.skinD, 'skin')
            # nariz que asoma por el perfil
            self.put(self.cx - self.rx + 0.3, ey + 2, self.skin, 'skin')
        else:
            for dx in (-1, 1):
                for y in range(ey - 1, ey + 3): self.put(self.cx + dx * (self.rx + 1), y, self.skinS, 'skin')

    def features(self):
        if self.v == 'N': return
        s, v = self.s, self.v
        cx = self.cx + self.fx; ey = self.eyeY
        gap = s.get('eyeGap', 3.5 if not self.kid else 4)
        eyes = [cx - gap, cx + gap] if v == 'S' else [cx - gap + 0.5, cx + gap - 0.5]
        iris = s.get('iris', (40, 26, 22))
        for i, ex in enumerate(eyes):
            ex = int(round(ex))
            far = v == 'W' and i == 1
            if self.kid:
                for dy in range(3):
                    for dx in range(-1, 1 + (0 if far else 1)): self.put(ex + dx, ey + dy, OUT if dy == 0 else iris, 'eye')
                self.put(ex - 1, ey + 1, (240, 236, 230), 'eye')
            else:
                w = 1 if far else 2
                for dx in range(w): self.put(ex + dx - (0 if far else 1), ey + 1, iris, 'eye'); self.put(ex + dx - (0 if far else 1), ey + 2, OUT, 'eye')
                self.put(ex - (0 if far else 1), ey + 1, (230, 226, 220), 'eye')
            # cejas
            bc = s.get('brow', self.hairD)
            thick = s.get('browThick', 1)
            for dx in range(-1, 2 if not far else 1):
                for t in range(thick): self.put(ex + dx, ey - 1 - t, bc, 'brow')
            if s.get('wrinkles'):
                self.put(ex + (2 if i else -2), ey + 2, self.skinD, 'wr')
        # nariz y boca
        nx = int(round(cx + (0 if v == 'S' else -0.5)))
        self.put(nx + 1, ey + 3, self.skinD, 'nose'); self.put(nx, ey + 4, self.skinS, 'nose')
        my = ey + 6
        mc = s.get('lips', sh(self.skin, -0.42))
        mw = s.get('mouthW', 2)
        for dx in range(mw): self.put(nx - mw // 2 + dx + (1 if v == 'S' else 0), my, mc, 'mouth')
        if s.get('smile'): self.put(nx - mw // 2, my - 1, self.skinD, 'mouth'); self.put(nx + mw // 2 + 1, my - 1, self.skinD, 'mouth')
        if s.get('wrinkles'):
            self.put(nx - 2, ey + 5, self.skinS, 'wr'); self.put(nx + 3, ey + 5, self.skinS, 'wr')
        if s.get('freckles'):
            for dx in (-3, -2, 2, 3): self.put(nx + dx + (1 if dx > 0 else 0), ey + 4, sh(self.skin, -0.25), 'fr')
        if s.get('stubble'):
            for (x, y), L in list(self.layer.items()):
                if L == 'skin' and y >= ey + 5 and (x + y) % 2 == 0: self.put(x, y, mix(self.px[(x, y)], self.hairS, 0.35), 'stub')

    # ------------------------------------------------ pelo
    def hair_style(self):
        st = self.s.get('hairStyle', 'short'); v = self.v
        cx, t, rx = self.cx, self.top, self.rx
        H, HS, HD, HL = self.hair, self.hairS, self.hairD, self.hairL
        ey = self.eyeY

        def tex(x, y):
            k = (x * 7 + y * 3) % 5
            return HL if k == 0 and y < t + 3 else HS if k == 1 else H

        def cap_hair(thick=1, fringe=ey - 3, sides=ey, part=None):
            for y in range(t - thick, sides + 1):
                hw = self.half_width(max(y, t)) + thick
                for x in range(int(cx - hw), int(cx + hw) + 1):
                    inside = y < fringe or (v != 'N' and (x < cx - rx + 1.5 or x > cx + rx - 1.5) and y <= sides) or v == 'N'
                    if v == 'W' and x < cx - rx + 2 and y > fringe: inside = False
                    if inside: self.put(x, y, tex(x, y), 'hair')
            if v == 'N':
                for y in range(sides, 29):
                    hw = self.half_width(y)
                    for x in range(int(cx - hw), int(cx + hw) + 1): self.put(x, y, tex(x, y) if y < 26 else HS, 'hair')
            if part is not None and v != 'N':
                px = cx + part + self.fx * 0.5
                for y in range(t, fringe): self.put(px, y, HD, 'hair')
                for x in range(int(px), int(cx + rx)): self.put(x, fringe, H, 'hair')

        if st == 'bald':
            # corona baja a los lados y brillo en la calva
            for y in range(ey - 1, ey + 4):
                for x in (cx - rx, cx - rx + 1, cx + rx - 1, cx + rx):
                    if v == 'W' and x < cx: continue
                    self.put(x, y, tex(int(x), y), 'hair')
            if v == 'N':
                for y in range(ey - 1, 27):
                    hw = self.half_width(y)
                    for x in range(int(cx - hw), int(cx + hw) + 1): self.put(x, y, tex(x, y), 'hair')
            self.put(cx - 2 + self.fx * 0.4, t + 1, self.skinL, 'skin'); self.put(cx - 1 + self.fx * 0.4, t + 1, self.skinL, 'skin')
        elif st == 'short':
            cap_hair(1, ey - 3, ey - 1)
        elif st == 'side_part':
            cap_hair(2, ey - 3, ey, part=-2)
        elif st == 'bowl':
            cap_hair(2, ey - 1, ey + 2)
            if v != 'N':
                for x in range(int(cx - rx), int(cx + rx) + 1): self.put(x, ey - 1, HS if x % 2 else H, 'hair')
        elif st == 'perm':
            for y in range(t - 3, ey + 4):
                hw = self.half_width(max(y, t)) + 3 - max(0, y - ey) * 0.6
                for x in range(int(cx - hw), int(cx + hw) + 1):
                    face = v != 'N' and y >= ey - 3 and abs(x - cx - self.fx * 0.6) < rx - 1.5
                    if not face: self.put(x, y, HL if (x + 2 * y) % 4 == 0 else HS if (x * 3 + y) % 5 == 0 else H, 'hair')
            if v == 'N':
                for y in range(ey + 4, 28):
                    hw = self.half_width(y)
                    for x in range(int(cx - hw), int(cx + hw) + 1): self.put(x, y, HS, 'hair')
        elif st == 'bun':
            cap_hair(1, ey - 3, ey, part=0)
            bx = cx + (3 if v == 'W' else 0)
            for y in range(t - 5, t):
                for x in range(int(bx - 3), int(bx + 4)):
                    if (x - bx - 0.5) ** 2 / 10 + (y - t + 2.5) ** 2 / 6 <= 1: self.put(x, y, tex(x, y), 'hair')
        elif st == 'long':
            cap_hair(2, ey - 3, ey + 3, part=1)
            for y in range(ey, 37):
                for x in (cx - rx - 1, cx - rx, cx + rx, cx + rx + 1):
                    if v == 'W' and x < cx: continue
                    self.put(x, y, HS if y > 32 else H, 'hairlong')
            if v == 'N':
                for y in range(26, 37):
                    for x in range(int(cx - rx - 1), int(cx + rx + 2)): self.put(x, y, tex(x, y), 'hairlong')
        elif st == 'buzz':
            for y in range(t, ey - 1):
                hw = self.half_width(y)
                for x in range(int(cx - hw), int(cx + hw) + 1):
                    if (x + y) % 2 == 0: self.put(x, y, mix(self.skin, H, 0.6), 'hair')
                    else: self.put(x, y, mix(self.skin, H, 0.4), 'hair')
        elif st == 'mohawk' or st == 'spiky':
            cap_hair(1, ey - 3, ey - 1)
            for k in range(-3, 4, 2):
                for d in range(3): self.put(cx + k + self.fx * 0.3, t - 1 - d + abs(k) // 2, H if d < 2 else HL, 'hair')

    # ------------------------------------------------ extras
    def extras(self):
        s, v = self.s, self.v
        cx = self.cx + self.fx; ey = self.eyeY; t = self.top
        fc = s.get('facial')
        if fc and v != 'N':
            col = s.get('facialCol', self.hairS)
            nx = int(round(cx + (0 if v == 'S' else -0.5)))
            if fc in ('mustache', 'beard'):
                for dx in range(-2, 4): self.put(nx + dx, ey + 5, col, 'fh')
                self.put(nx - 2, ey + 6, col, 'fh'); self.put(nx + 3, ey + 6, col, 'fh')
            if fc == 'beard':
                for (x, y), L in list(self.layer.items()):
                    if L in ('skin', 'mouth', 'wr') and y >= ey + 5 and y <= 28:
                        if y == ey + 6 and abs(x - nx - 0.5) < 1.5: continue
                        self.put(x, y, col if (x + y) % 3 else sh(col, 0.2), 'fh')
                for x in range(int(self.cx - 4), int(self.cx + 5)): self.put(x, 29, col, 'fh')
        if s.get('glasses') and v != 'N':
            gc = s.get('glassCol', (40, 32, 40))
            gap = s.get('eyeGap', 3.5 if not self.kid else 4)
            eyes = [cx - gap, cx + gap] if v == 'S' else [cx - gap + 0.5, cx + gap - 0.5]
            for i, ex in enumerate(eyes):
                ex = int(round(ex)); far = v == 'W' and i == 1
                a, b = ex - 2, ex + (1 if far else 2)
                for x in range(a, b + 1): self.put(x, ey - 0, gc, 'gl'); self.put(x, ey + 3, gc, 'gl')
                for y in range(ey, ey + 4): self.put(a, y, gc, 'gl'); self.put(b, y, gc, 'gl')
                self.put(a + 1, ey + 1, (220, 230, 240), 'gl')
            for x in range(int(eyes[0]) + 2, int(eyes[1]) - 1): self.put(x, ey + 1, gc, 'gl')
        hat = s.get('hat')
        if hat:
            hc = s.get('hatCol', (40, 40, 60)); hs = sh(hc, -0.3); hl = sh(hc, 0.25)
            rx = self.rx
            if hat == 'cap':
                for y in range(t - 2, t + 5):
                    hw = self.half_width(max(y, t)) + 1
                    for x in range(int(self.cx - hw), int(self.cx + hw) + 1): self.put(x, y, hc if y > t - 2 else hl, 'hat')
                for x in range(int(self.cx - rx - 1), int(self.cx + rx + 2)): self.put(x, t + 5, hs, 'hat')
                if v == 'S':
                    for x in range(int(self.cx - rx + 1), int(self.cx + rx)): self.put(x, t + 6, hs, 'hat')
                    self.put(self.cx, t + 1, (236, 200, 80), 'hat'); self.put(self.cx + 1, t + 1, (236, 200, 80), 'hat')
                elif v == 'W':
                    for x in range(int(self.cx - rx - 3), int(self.cx)): self.put(x, t + 6, hs, 'hat')
                    self.put(self.cx - 2, t + 1, (236, 200, 80), 'hat')
            elif hat == 'fedora':
                for y in range(t - 4, t + 4):
                    for x in range(int(self.cx - rx + 1), int(self.cx + rx)):
                        c = hc if y != t + 2 else (36, 26, 24)
                        if y == t - 4 and abs(x - self.cx) > rx - 3: continue
                        if y == t - 4 and abs(x - self.cx) < 1.5: c = hs
                        self.put(x, y, c, 'hat')
                for x in range(int(self.cx - rx - 3), int(self.cx + rx + 4)): self.put(x, t + 4, hs, 'hat')
            elif hat == 'waitress':
                for x in range(int(self.cx - 4), int(self.cx + 5)):
                    for y in (t - 1, t):
                        self.put(x, y, hc if y == t else hl, 'hat')
            elif hat == 'band':
                for x in range(int(self.cx - rx - 1), int(self.cx + rx + 2)): self.put(x, ey - 3, hc, 'hat'); self.put(x, ey - 2, hs, 'hat')

    def outline(self):
        res = dict(self.px)
        for (x, y) in list(self.px):
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                q = (x + dx, y + dy)
                if q not in self.px and q[1] < 29: res[q] = OUT; self.layer[q] = 'out'
        self.px = res

    def paint(self):
        self.face(); self.features(); self.hair_style(); self.extras(); self.outline()
        return self.px, self.layer
