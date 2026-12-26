import json
from pathlib import Path
m=json.loads(Path('tools/map.json').read_text(encoding='utf8'))
data=[]
for line in Path('tools/source/states.txt').read_text(encoding='utf-8-sig').splitlines():
    code,name,cities=line.split('|')
    data.append(dict(code=code,name=name,cities=cities.split(';'),**m[name]))
Path('.').mkdir(parents=True,exist_ok=True)
Path('data.js').write_text('const STATES = '+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
