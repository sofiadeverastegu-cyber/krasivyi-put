import shapely.ops,pyarrow.parquet as pq,shapely,numpy as np,json,os,collections,math
T=pq.read_table('seg.parquet',columns=['class','speed_limits','geometry']);IN=np.load('in.npy')
S=T['speed_limits'].to_pylist();G=T['geometry'];cells=collections.defaultdict(list);n=0
def kmh(r):
  m=r.get('max_speed');return None if not m else round(m['value']*(1.609 if m['unit']=='mph' else 1))
for i in np.nonzero(IN)[0]:
  s=S[i]
  if not s:continue
  cuts={0.,1.};R=[]
  for r in s:
    v=kmh(r);w=r.get('when') or {}
    if v is None or v<5 or v>130 or any(w.get(k) for k in('during','using','recognized','mode','vehicle')):continue
    b=r.get('between') or [0,1];cuts|={b[0],b[1]};R.append((b,v,w.get('heading')))
  if not R:continue
  g=shapely.from_wkb(G[int(i)].as_py());c=sorted(cuts);prev=None
  for a,b in zip(c,c[1:]):
    f=k=0
    for bb,v,h in R:
      if bb[0]<=a+1e-9 and bb[1]>=b-1e-9:
        if h!='backward':f=v
        if h!='forward':k=v
    if not(f or k):continue
    q=shapely.ops.substring(g,a,b,normalized=True) if (a,b)!=(0.,1.) else g
    q=shapely.simplify(q,.00003)
    if q.geom_type!='LineString':continue
    P=[(round(x*1e5),round(y*1e5)) for x,y in q.coords];d=[P[0][0],P[0][1]]
    for A,B in zip(P,P[1:]):d+=[B[0]-A[0],B[1]-A[1]]
    n+=1
    for cell in {(x//10000,y//10000) for x,y in P}:cells[cell].append([f,k,d])
import shutil;D='/home/user/krasivyi-put/roads';shutil.rmtree(D,ignore_errors=True);os.makedirs(D);t=0
for (x,y),v in cells.items():
  s=json.dumps({'v':v},separators=(',',':'));t+=len(s);open(f'{D}/{x}_{y}.json','w').write(s)
print(n,len(cells),t/1e6,'MB',max(len(json.dumps(v)) for v in cells.values())/1e6)
