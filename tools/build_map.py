import json, math, os
from pathlib import Path
raw=json.load(open('tools/source/us-states.json',encoding='utf8'))
R=math.pi/180
p1,p2,lat0=29.5*R,45.5*R,37.5*R
n=(math.sin(p1)+math.sin(p2))/2
C=math.cos(p1)**2+2*n*math.sin(p1)
rho0=math.sqrt(C-2*n*math.sin(lat0))/n
def proj(pt,center=-96,lo=0):
    lon,lat=pt[:2]; lat*=R
    d=(lon-center+180)%360-180
    rho=math.sqrt(max(0,C-2*n*math.sin(lat)))/n
    t=n*d*R
    return rho*math.sin(t), -(rho0-rho*math.cos(t))
def polys(f):
    g=f['geometry']; return [g['coordinates']] if g['type']=='Polygon' else g['coordinates']
def bounds(pts):
    return min(p[0] for p in pts),min(p[1] for p in pts),max(p[0] for p in pts),max(p[1] for p in pts)
def fit(points,box):
    x,y,X,Y=bounds(points); a,b,w,h=box
    s=min(w/(X-x),h/(Y-y)); dx=a+(w-(X-x)*s)/2-x*s; dy=b+(h-(Y-y)*s)/2-y*s
    return lambda p:(p[0]*s+dx,p[1]*s+dy)
fs=[f for f in raw['features'] if f['properties']['name'] not in ['District of Columbia','Puerto Rico']]
lower=[f for f in fs if f['properties']['name'] not in ['Alaska','Hawaii']]
lp=[proj(p) for f in lower for poly in polys(f) for ring in poly for p in ring]
mainfit=fit(lp,(22,12,856,418))
out={}
for f in fs:
    name=f['properties']['name']; pp=polys(f)
    if name in ['Alaska','Hawaii']:
        center=-154 if name=='Alaska' else -157
        # omit distant western Aleutians for a readable inset
        pp=[poly for poly in pp if all(abs((p[0]-center+180)%360-180)<(30 if name=='Alaska' else 10) for p in poly[0])]
        pr=lambda p:proj(p,center)
        box=(28,382,150,105) if name=='Alaska' else (185,428,102,55)
        fn=fit([pr(p) for poly in pp for ring in poly for p in ring],box)
        convert=lambda p:fn(pr(p))
    else:
        convert=lambda p:mainfit(proj(p))
    rings=[[convert(p) for p in ring] for poly in pp for ring in poly]
    def area_cent(r):
        z=0; x=0; y=0
        for a,b in zip(r,r[1:]+r[:1]):
            c=a[0]*b[1]-b[0]*a[1];z+=c;x+=(a[0]+b[0])*c;y+=(a[1]+b[1])*c
        return (abs(z/2),(x/(3*z),y/(3*z))) if abs(z)>1e-9 else (0,r[0])
    ar,cen=max((area_cent(r) for r in rings),key=lambda v:v[0])
    path=' '.join('M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in r)+'Z' for r in rings)
    out[name]={'path':path,'x':round(cen[0],1),'y':round(cen[1],1)}
Path('tools/map.json').write_text(json.dumps(out,separators=(',',':')),encoding='utf8')
