"""Crawls links that were found only on retried pages (reuses the helpers from crawl.py)."""
import json, time, re
exec(open(__import__('os').path.join(__import__('os').path.dirname(__file__),'crawl.py'),encoding='utf-8').read().split('queue = [')[0])
pages=json.load(open('crawl/pages.json',encoding='utf-8'))
queue=[]
for v in pages.values():
    if 'slug' in v:
        h=open(f"crawl/html/{v['slug']}.html",encoding='utf-8').read()
        e=Extract(); e.feed(h)
        queue += [n for l in e.links if (n:=norm(l)) and n not in pages]
queue=sorted(set(queue)); print(len(queue),'new')
i=0
while queue:
    url=queue.pop(0)
    if url in pages: continue
    html=None
    for a in range(3):
        time.sleep(1.5)
        try: html=fetch(url); break
        except Exception as ex: err=str(ex)
            
    if not html: pages[url]={'error':err}; print('ERR',url,err); continue
    ex=Extract(); ex.feed(html)
    txt=re.sub(r"[ \t\r\f\v]+"," ","".join(ex.text)); txt=re.sub(r"\n\s*\n+","\n\n",txt).strip()
    slug="m%02d"%i; i+=1
    open(f'crawl/html/{slug}.html','w',encoding='utf-8').write(html)
    open(f'crawl/txt/{slug}.txt','w',encoding='utf-8').write(url+"\n"+ex.title.strip()+"\n\n"+txt)
    pages[url]={"title":ex.title.strip(),"slug":slug,"imgs":ex.imgs}
    print(slug,url.replace(BASE,''),'|',ex.title.strip())
    for l in ex.links:
        n=norm(l)
        if n and n not in pages and n not in queue: queue.append(n)
json.dump(pages,open('crawl/pages.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
