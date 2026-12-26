import json
from pathlib import Path

rows = Path('tools/source/states.txt').read_text(encoding='utf-8-sig').splitlines()
codes = [row.split('|')[0] for row in rows]
assert len(codes) == 50 and len(set(codes)) == 50
for row in rows:
    code, name, cities = row.split('|')
    assert name and all(cities.split(';')), code
print('Validated 50 unique state records.')
