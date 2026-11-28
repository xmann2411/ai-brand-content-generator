"""Retries pages that returned HTTP 502 in crawl/pages.json (reuses the helpers from crawl.py)."""
import json, time, re, os, sys
sys.argv=['x']
exec(open(__import__('os').path.join(__import__('os').path.dirname(__file__),'crawl.py'),encoding='utf-8').read().split('queue = [')[0])
pages=json.load(open('crawl/pages.json',encoding='utf-8'))
for url,v in list(pages.items()):
    if '502' not in v.get('error',''): continue
    for attempt in range(3):
        time.sleep(3)
        try: html=fetch(url); break
        except Exception as e: html=None; err=str(e)
    if not html: print('FAIL',url,err); continue
    ex=Extract(); ex.feed(html)
    txt=re.sub(r"[ \t\r\f\v]+"," ","".join(ex.text)); txt=re.sub(r"\n\s*\n+","\n\n",txt).strip()
    slug="r%02d"%len([k for k in pages.values() if k.get('slug','').startswith('r')])
    open(f'crawl/html/{slug}.html','w',encoding='utf-8').write(html)
    open(f'crawl/txt/{slug}.txt','w',encoding='utf-8').write(url+"\n"+ex.title.strip()+"\n\n"+txt)
    pages[url]={"title":ex.title.strip(),"slug":slug,"imgs":ex.imgs}
    new=[l for l in ex.links if (n:=norm(l)) and n not in pages]
    print('OK',slug,url, 'new links:', sorted(set(norm(l) for l in new)))
json.dump(pages,open('crawl/pages.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
