# Камеры: на что они и какое ограничение. Запускать после nodes.py: дописывает камеры в roads/*.json
# Запись [вид, x, y, ограничение, x2, y2]. Вид: 1 скорость, 2 красный свет, 3 и то и другое, 4 средняя скорость. Ограничение 0: в OpenStreetMap не указано
# Для вида 2 точка стоит на въезде на перекрёсток, x2 y2 на выезде: камера касается только тех, кто едет от одной к другой
import json,glob,os,sys
nodes,rels,D=sys.argv[1:4]; load=lambda f:json.load(open(f))['elements']; xy=lambda e:[round(e['lon']*1e5),round(e['lat']*1e5)]
out={}; lim=lambda t:int(t['maxspeed']) if t.get('maxspeed','').isdigit() else 0
N=load(nodes); L={e['id']:e for e in N if 'lat' in e}
for e in N:
  t=e.get('tags',{})
  if t.get('highway')=='speed_camera' and e['id'] in L: e=L[e['id']]; k=3 if t.get('enforcement')=='traffic_signals' else 1; out[(k,*xy(e))]=[k,*xy(e),lim(t)]
R=load(rels); P={e['id']:e for e in R if e['type']=='node'}
for r in R:
  if r['type']!='relation':continue
  t=r['tags']; m={k:[P[x['ref']] for x in r['members'] if x['role']==k and x['ref'] in P] for k in('from','to')}
  if t.get('enforcement') in('traffic_signals','red_light_camera'):
    for a in m['from']:
      for b in m['to']: out[(2,*xy(a),*xy(b))]=[2,*xy(a),0,*xy(b)]
  elif t.get('enforcement')=='average_speed':
    for b in m['to']: out[(4,*xy(b))]=[4,*xy(b),lim(t)]
cells={}
for v in out.values(): cells.setdefault((v[1]//10000,v[2]//10000),[]).append(v)
for f in glob.glob(D+'/*.json'):
  j=json.load(open(f)); n=[x for x in j.get('n',[]) if not x[0]]+cells.pop(tuple(map(int,os.path.basename(f)[:-5].split('_'))),[])
  if n: j['n']=n
  else: j.pop('n',None)
  json.dump(j,open(f,'w'),separators=(',',':'))
for (x,y),v in cells.items(): json.dump({'v':[],'n':v},open(f'{D}/{x}_{y}.json','w'),separators=(',',':'))
c={}
for v in out.values(): c[v[0],v[3]>0]=c.get((v[0],v[3]>0),0)+1
print(c)
