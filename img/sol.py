# Dibuja el sol de la web (estilo Sol de Mayo, sin cara, en Rojo primario REMAX).
# Uso, desde la carpeta del repositorio: python3 img/sol.py
import math, sys
ROJO, PUENTE = "#ff1200", "#aa1120"
def f(x): return f"{x:.2f}".rstrip("0").rstrip(".")
def p(a, r): return (math.cos(a) * r, math.sin(a) * r)

def sol(icono=False):
    n = 16                     # 16 rayos rectos + 16 flamígeros, alternados (32, como el Sol de Mayo)
    partes = []
    r0 = 30 if not icono else 36          # radio del disco
    for i in range(n):
        a = i * 2 * math.pi / n - math.pi / 2
        # rayo recto: aguja fina que se afina hacia la punta
        base = r0 + 4
        w = 0.022 if not icono else 0.09
        l, r, t = p(a - w, base), p(a + w, base), p(a, 97 if not icono else 95)
        partes.append(f'<polygon points="{f(l[0])},{f(l[1])} {f(t[0])},{f(t[1])} {f(r[0])},{f(r[1])}" fill="{ROJO}"/>')
        if icono: continue
        # rayo flamígero: línea ondulada fina, más corta
        b = a + math.pi / n
        pts = []
        for k in range(0, 41):
            fr = k / 40
            rr = base + fr * (84 - base)
            o = math.sin(fr * math.pi * 3.5) * 3.2 * (1 - fr * 0.45)
            q = p(b, rr); pp = p(b + math.pi / 2, o)
            pts.append((q[0] + pp[0], q[1] + pp[1]))
        d = "M" + " L".join(f"{f(x)} {f(y)}" for x, y in pts)
        partes.append(f'<path d="{d}" fill="none" stroke="{ROJO}" stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>')
    partes.append(f'<circle r="{r0}" fill="{ROJO}"/>')
    if not icono:
        partes.append(f'<circle r="{r0 + 3.2}" fill="none" stroke="{ROJO}" stroke-width="2" vector-effect="non-scaling-stroke"/>')
        partes.append(f'<circle r="{r0 - 6}" fill="none" stroke="{PUENTE}" stroke-width="2" vector-effect="non-scaling-stroke"/>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" role="img" aria-label="Sol">'
            + "".join(partes) + "</svg>\n")

open("img/sol.svg", "w").write(sol())
open("img/sol-icono.svg", "w").write(sol(icono=True))
