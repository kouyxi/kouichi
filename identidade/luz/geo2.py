# Órbita esticada: anel A longo, anel B menor, ângulos livres. Trama pelas cunhas em volta das bissetrizes.
import math, json, sys, subprocess
from geo import ellipse, op, D, U, I, svgd, pathops
def ring(r,deg,g=0): return op(ellipse(r[0]+g,r[1]+g,deg), ellipse(r[2]-g,max(r[3]-g,1),deg), D)
def wedge(center_deg,half=45,R=600):
    p=pathops.Path()
    for s in (0,180):
        c=math.radians(center_deg+s); a,b=c-math.radians(half),c+math.radians(half)
        p.moveTo(0,0); p.lineTo(R*math.cos(a),R*math.sin(a)); p.lineTo(R*math.cos(b),R*math.sin(b)); p.close()
    return op(p,pathops.Path(),U)
def mark(A,da,B,db,g=6):
    m=(da+db)/2
    RA,RB=ring(A,da),ring(B,db)
    RB=op(RB,op(ring(A,da,g),wedge(m+90),I),D)   # A por cima perto de uma bissetriz
    RA=op(RA,op(ring(B,db,g),wedge(m),I),D)      # B por cima perto da outra
    return op(RA,RB,U)
V={
 'E1':dict(A=(150,44,118,33),da=-22,B=(96,40,70,30),db=58),
 'E2':dict(A=(175,42,142,32),da=-16,B=(88,38,64,28),db=64),
 'E3':dict(A=(160,46,126,34),da=-30,B=(110,40,82,30),db=42),
}
out={}
for k,v in V.items():
    p=mark(v['A'],v['da'],v['B'],v['db']); x0,y0,x1,y1=p.bounds
    out[k]=dict(w=round(x1-x0,2),h=round(y1-y0,2),d=svgd(p,-x0,-y0))
json.dump(out,open('geo2.json','w'))
g=json.load(open('geo.json'))['simbolo']; items=[('Atual',g)]+list(out.items())
cells=''; x=20
for nome,v in items:
    s=300/max(v['w'],v['h']); w,h=v['w']*s,v['h']*s
    cells+=f'<text x="{x}" y="40" font-family="sans-serif" font-size="22" fill="#091113">{nome}</text><path fill="#091113" transform="translate({x+(320-w)/2} {60+(320-h)/2}) scale({s})" d="{v["d"]}"/>'
    x+=340
open('estica.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{x}" height="400"><rect width="100%" height="100%" fill="#fff"/>{cells}</svg>')
subprocess.run(['rsvg-convert','estica.svg','-o','estica.png'],check=True)
for k,v in out.items(): print(k,v['w'],v['h'])
