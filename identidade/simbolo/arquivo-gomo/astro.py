"""Gomo deslocado from one rule: a concave 4-point star (superellipse, p<1) in X, cut vertically, halves slid, square hollowed."""
import json, math, sys
from shapely.geometry import Polygon, box
from shapely.affinity import rotate, scale, translate
def star(p, arms, rot=45, n=720):
    # arms = (u+, v+, u-, v-) tip lengths; per-quadrant superellipse |u/a|^p+|v/b|^p=1
    pts=[]
    for k in range(n):
        t=2*math.pi*k/n; c,s=math.cos(t),math.sin(t)
        a=arms[0] if c>=0 else arms[2]; b=arms[1] if s>=0 else arms[3]
        pts.append((a*math.copysign(abs(c)**(2/p),c), b*math.copysign(abs(s)**(2/p),s)))
    return rotate(Polygon(pts),rot,origin=(0,0))
def mark(p=.6, arms=(50,50,50,50), rot=45, sy=1.4, gap=3, slide=10, sq=7, soft=1.2, cut_x=0, bow=0, tilt=0):
    S=scale(star(p,arms,rot),1,sy,origin=(0,0))
    # cut line: x = cut_x + bow*cos(pi*y/H) + tilt*y  (bow curves it like a tangerine face, tilt leans it)
    H=S.bounds[3]-S.bounds[1]; ys=[-120+i for i in range(241)]
    line=[(cut_x+bow*math.cos(math.pi*y/H)+tilt*y, y) for y in ys]
    Lh=Polygon([(-300,-120)]+line+[(-300,120)]); Rh=Polygon([(300,-120)]+line+[(300,120)])
    L=S.intersection(Lh); R=S.intersection(Rh)
    L=translate(L,-gap/2,-slide/2); R=translate(R,gap/2,slide/2)
    hole=box(cut_x+bow-sq/2,-sq/2,cut_x+bow+sq/2,sq/2)
    out=[]
    for P in (L,R):
        P=P.buffer(-soft,resolution=16).buffer(soft,resolution=16).difference(hole)
        out.append(P)
    return out
def path(g):
    gs=[g] if g.geom_type=='Polygon' else list(g.geoms)
    return ''.join('M'+' L'.join(f'{x:.2f} {y:.2f}' for x,y in r.coords)+'Z' for q in gs for r in [q.exterior,*q.interiors])
if __name__=='__main__':
    grid=json.loads(sys.argv[1]); out={}
    for name,kw in grid.items():
        if 'arms' in kw: kw['arms']=tuple(kw['arms'])
        out[name]=[path(g) for g in mark(**kw)]
    json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False)
