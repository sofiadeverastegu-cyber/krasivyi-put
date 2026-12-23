import re,json,urllib.request,urllib.parse,time,sys
src=open('/home/user/krasivyi-put/src/app.js').read()
b=re.search(r"const CLS = \{(.*?)\n\};",src,re.S).group(1)
CLS={m[0]:re.findall(r'Q\d+',m[1]) for m in re.findall(r"(\w+):\[(.*?)\]",b)}
CLS['nature']+=['Q1286517','Q35509','Q1437459','Q133056','Q22746','Q46831']
CLS['history']+=['Q12280'][:0]+['Q15661340','Q174782','Q4989906'][:1]+['Q879050','Q3947','Q12518'][:1]+['Q33506']
CLS['spirit']+=['Q16970','Q160742','Q56242063','Q108325']
CLS['odd']+=['Q575759','Q5003624','Q483453','Q38723'][:3]
o={}
for c,q in CLS.items():
  Q=f"""SELECT ?i ?k ?co ?img ?n ?ru ?sr ?sc ?en WHERE {{ VALUES ?k {{ {' '.join('wd:'+x for x in dict.fromkeys(q))} }} ?i wdt:P31 ?k ; wdt:P17 wd:Q403 ; wdt:P625 ?co ; wdt:P18 ?img ; wikibase:sitelinks ?n .
 OPTIONAL{{?i rdfs:label ?ru FILTER(lang(?ru)='ru')}} OPTIONAL{{?i rdfs:label ?sr FILTER(lang(?sr)='sr-el')}} OPTIONAL{{?i rdfs:label ?sc FILTER(lang(?sc)='sr')}} OPTIONAL{{?i rdfs:label ?en FILTER(lang(?en)='en')}} }}"""
  for t in range(4):
    try:
      r=urllib.request.Request('https://query.wikidata.org/sparql',data=urllib.parse.urlencode({'query':Q}).encode(),headers={'Accept':'application/sparql-results+json','User-Agent':'scenic-map-build/1.0'})
      J=json.load(urllib.request.urlopen(r,timeout=70));break
    except Exception as e: print(c,e,file=sys.stderr);time.sleep(10)
  k0=len(o)
  for x in J['results']['bindings']:
    i=x['i']['value'].split('/')[-1]
    if i in o: continue
    m=re.match(r'Point\((\S+) (\S+)\)',x['co']['value'])
    o[i]=dict(id=i,p=[float(m[1]),float(m[2])],cat=c,n=int(x['n']['value']),img=urllib.parse.unquote(x['img']['value'].split('/')[-1]),k=x['k']['value'].split('/')[-1],ru=x.get('ru',{}).get('value',''),sr=x.get('sr',{}).get('value',''),sc=x.get('sc',{}).get('value',''),en=x.get('en',{}).get('value',''))
  print(c,len(o)-k0); time.sleep(2)
json.dump(o,open('wd.json','w'),ensure_ascii=False)
