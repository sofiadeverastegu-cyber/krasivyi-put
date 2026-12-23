import json,glob
d=json.load(open('/tmp/ov/nodes.json'))['elements'];pos={e['id']:(e['lon'],e['lat']) for e in d if 'lat' in e};n=[0,0]
import os
D='/home/user/krasivyi-put/roads/'
add={}
for e in d:
  h=e.get('tags',{}).get('highway')
  if h not in('traffic_signals','speed_camera') or e['id'] not in pos:continue
  if e['tags'].get('traffic_signals') in('blinker','ramp_meter'):continue
  x,y=[round(v*1e5) for v in pos[e['id']]];t=int(h=='speed_camera');n[t]+=1;add.setdefault((x//10000,y//10000),[]).append([t,x,y])
for (x,y),v in add.items():
  f=f'{D}{x}_{y}.json';j=json.load(open(f)) if os.path.exists(f) else {'v':[]};j['n']=v;json.dump(j,open(f,'w'),separators=(',',':'))
print(n,len(add))
