"""Rebuild the independent historical SVG overlays with Python, requests and shapely 2."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import hashlib
import requests
from shapely.geometry import box, shape

REV = "2bc211ee968eef5706857a171e68c199ae47c80f"
BASE = f"https://raw.githubusercontent.com/aourednik/historical-basemaps/{REV}/"
OUT = Path(__file__).parent
YEARS = [-10000,-8000,-5000,-4000,-3000,-2000,-1500,-1000,-700,-500,-400,-323,
         -300,-200,-100,-1,100,200,300,400,500,600,700,800,900,1000,1100,1200,
         1279,1300,1400,1492,1500,1530,1600,1650,1700,1715,1783,1800,1815,
         1878,1900,1914,1920,1938,1945,1960,1994,2000,2010,2012]
COLORS = ['bb8b48','607e78','984e38','867353','557280','9b7153','a5925e','626d5a','836775']

def download(path):
    for attempt in range(3):
        try:
            r = requests.get(BASE+path, timeout=40)
            r.raise_for_status()
            return r
        except requests.RequestException:
            if attempt == 2:
                raise

def rings(poly):
    if poly.geom_type == 'Polygon' and poly.area > .4:
        for ring in [poly.exterior, *poly.interiors]:
            yield "M"+" ".join(f"{round((x+180)*6)},{round((84-y)*6)}" for x,y,*_ in list(ring.coords)[:-1])+"Z"
    elif hasattr(poly, 'geoms'):
        for g in poly.geoms:
            yield from rings(g)

def build(year):
    url = 'geojson/world_'+str(year).replace('-','bc')+'.geojson'
    data = download(url).json()
    lines = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2160 864" fill-rule="evenodd" stroke="#e1bc80" stroke-width="1.2" stroke-linejoin="round">',
             f'<!-- André Ourednik et al. Historical Basemaps, {url} at {REV}. GPL-3.0. Cropped, simplified, projected and tinted for History. See LICENSE and generate.py. -->']
    for feature in data['features']:
        prop = feature['properties']
        name = prop.get('NAME') or prop.get('PARTOF')
        if not name or not feature['geometry']:
            continue
        geom = shape(feature['geometry'])
        if not geom.is_valid:
            geom = geom.buffer(0)
        geom = geom.intersection(box(-180,-60,180,84)).simplify(.34)
        path = ''.join(rings(geom))
        if path:
            color = COLORS[hashlib.sha256(name.encode()).digest()[0] % len(COLORS)]
            lines.append(f'<path fill="#{color}" d="{path}"/>')
    lines.append('</svg>')
    if len(lines)<=3:
        raise ValueError(year)
    (OUT/f'{year}.svg').write_text('\n'.join(lines)+'\n',encoding='utf8')
    print(year,len(lines)-3)

if __name__=='__main__':
    (OUT/'LICENSE').write_bytes(download('LICENSE').content)
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(build,YEARS))
