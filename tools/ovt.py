import os,sys,time,pyarrow.dataset as ds,pyarrow.compute as pc,pyarrow.fs as fs,pyarrow.parquet as pq
p=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
ca=os.path.expanduser('~/.ccr/ca-bundle.crt')
try: fs.initialize_s3(tls_ca_file_path=ca) if False else None
except Exception as e: print(e)
S=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=p,tls_ca_file_path=ca) if p else fs.S3FileSystem(anonymous=True,region='us-west-2')
R='overturemaps-us-west-2/release/2026-12-16.0/'
def q(theme,typ,cols,extra=None,box=(18.8,41.8,23.1,46.25)):
  d=ds.dataset(R+f'theme={theme}/type={typ}/',filesystem=S,format='parquet')
  f=(pc.field('bbox','xmin')<box[2])&(pc.field('bbox','xmax')>box[0])&(pc.field('bbox','ymin')<box[3])&(pc.field('bbox','ymax')>box[1])
  if extra is not None:f=f&extra
  return d.to_table(columns=cols,filter=f)
if __name__=='__main__':
  t=time.time();T=q('divisions','division_area',['id','country','subtype','names','geometry'],(pc.field('subtype')=='country')&(pc.field('country')=='RS'));print(T.num_rows,time.time()-t);pq.write_table(T,'/tmp/ov/rs.parquet')
  t=time.time();T=q('transportation','segment',['id','class','subclass','speed_limits','names','geometry','sources'],(pc.field('subtype')=='road'));print(T.num_rows,time.time()-t);pq.write_table(T,'/tmp/ov/seg.parquet')
  t=time.time();T=q('base','infrastructure',['id','class','subtype','names','geometry','source_tags','sources'],None);print(T.num_rows,time.time()-t);pq.write_table(T,'/tmp/ov/infra.parquet')
