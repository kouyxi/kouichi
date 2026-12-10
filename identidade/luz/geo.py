# Órbita: dois anéis elípticos em X (±45°), trançados. Booleanas com skia-pathops.
import math, json, pathops
K=0.5522847498
def ellipse(rx,ry,deg,cw=True):
    c,s=math.cos(math.radians(deg)),math.sin(math.radians(deg))
    T=lambda x,y:(x*c-y*s, x*s+y*c)
    p=pathops.Path(); pts=[(rx,0),(0,ry),(-rx,0),(0,-ry)]
    if not cw: pts=pts[::-1]
    p.moveTo(*T(*pts[0]))
    for i in range(4):
        a,b=pts[i],pts[(i+1)%4]
        # tangentes: em (rx,0) a tangente é vertical etc.
        ta=(-a[1]/ry*rx, a[0]/rx*ry) if cw else (a[1]/ry*rx, -a[0]/rx*ry)
        tb=(-b[1]/ry*rx, b[0]/rx*ry) if cw else (b[1]/ry*rx, -b[0]/rx*ry)
        c1=(a[0]+K*ta[0], a[1]+K*ta[1]); c2=(b[0]-K*tb[0], b[1]-K*tb[1])
        p.cubicTo(*T(*c1),*T(*c2),*T(*b))
    p.close(); return p
def op(a,b,o): return pathops.op(a,b,o)
D,U,I=pathops.PathOp.DIFFERENCE,pathops.PathOp.UNION,pathops.PathOp.INTERSECTION
def ring(p,deg,g=0): return op(ellipse(p['rx']+g,p['ry']+g,deg), ellipse(p['irx']-g,max(p['iry']-g,1),deg), D)
def tri(pts):
    p=pathops.Path(); p.moveTo(*pts[0]); [p.lineTo(*q) for q in pts[1:]]; p.close(); return p
RV=op(tri([(0,0),(-400,-400),(400,-400)]),tri([(0,0),(400,400),(-400,400)]),U)
RH=op(tri([(0,0),(400,-400),(400,400)]),tri([(0,0),(-400,400),(-400,-400)]),U)
def mark(p):
    A,B=ring(p,45),ring(p,-45)
    if p['g']:
        B=op(B,op(ring(p,45,p['g']),RV,I),D)
        A=op(A,op(ring(p,-45,p['g']),RH,I),D)
    return op(A,B,U)
def svgd(path,dx,dy,s=1,nd=2):
    f=lambda v:f'{round(v,nd):g}'
    out=[]
    for verb,pts in path.segments:
        P=[(f((x+dx)*s),f((y+dy)*s)) for x,y in pts]
        if verb=='moveTo': out.append('M'+' '.join(P[0]))
        elif verb=='lineTo': out.append('L'+' '.join(P[0]))
        elif verb=='curveTo': out.append('C'+' '.join(' '.join(q) for q in P))
        elif verb=='qCurveTo': out.append('Q'+' '.join(' '.join(q) for q in P))
        elif verb=='closePath': out.append('Z')
    return ''.join(out)
PADRAO=dict(rx=100,ry=40,irx=72,iry=31,g=6)          # a escolhida
PEQUENO=dict(rx=100,ry=44,irx=66,iry=30,g=0)         # 32 e 16 px: sem trama, disco grosso
res={}
for nome,p in [('simbolo',PADRAO),('pequeno',PEQUENO)]:
    m=mark(p); x0,y0,x1,y1=m.bounds
    res[nome]=dict(w=round(x1-x0,2),h=round(y1-y0,2),d=svgd(m,-x0,-y0))
json.dump(res,open('geo.json','w'))
for k,v in res.items(): print(k,v['w'],v['h'],len(v['d']))
