import csv, io, json, re, urllib.request
from pathlib import Path
revision='39cfb9672c0906b63569e0453c2e6abfb9ab182a'
base=f'https://raw.githubusercontent.com/skywind3000/ECDICT/{revision}/'
source=urllib.request.urlopen(base+'ecdict.csv',timeout=90)
rows=[]
for r in csv.DictReader(io.TextIOWrapper(source,encoding='utf-8-sig',errors='replace')):
    word=r.get('word','')
    zh=r.get('translation','')
    rank=int(r.get('bnc','0') or '0')
    if not re.fullmatch('[a-z]{2,25}',word) or not re.search('[\u4e00-\u9fff]',zh) or rank<=0:
        continue
    # Keep lexical headwords rather than automatically collecting every inflection.
    rows.append({'en':word,'zh':zh.replace('\\n','；')[:240],'rank':rank,'forms':r.get('exchange','')})
rows.sort(key=lambda r:r['rank'])
seen=set(); selected=[]
for r in rows:
    if r['en'] in seen:continue
    seen.add(r['en']);selected.append(r)
    if len(selected)==3000:break
assert len(selected)==3000
out=Path('site/data/lexicon.js')
out.write_text('// ECDICT frequency-ranked lexical entries. See vendor/ECDICT-LICENSE.txt.\nexport const lexicon = '+json.dumps(selected,ensure_ascii=False,separators=(',',':'))+';\n','utf8')
Path('site/vendor/ECDICT-LICENSE.txt').write_bytes(urllib.request.urlopen(base+'LICENSE',timeout=30).read())
print('Wrote',len(selected),'entries,',out.stat().st_size,'bytes')
