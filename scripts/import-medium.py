"""One-off import: python3 scripts/import-medium.py /path/to/medium-feed.xml.

No runtime fetching. Markdown files retain sanitized HTML to preserve Medium's
original formatting without a Markdown round-trip. Images are copied locally.
"""
from pathlib import Path
from html.parser import HTMLParser
from html import escape, unescape
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
import json, re, math, sys, urllib.request

ROOT = Path(__file__).resolve().parent.parent
ALLOWED = set('p h1 h2 h3 h4 h5 h6 strong em b i u s del blockquote ul ol li pre code br hr figure figcaption img a table thead tbody tr td th sub sup span div math mrow mi mn mo msup msub mfrac mtext semantics annotation'.split())
VOID = {'img', 'br', 'hr'}
class ArticleHTML(HTMLParser):
    def __init__(self, slug):
        super().__init__(convert_charrefs=False)
        self.slug, self.out, self.images = slug, [], []
    def handle_starttag(self, tag, attrs):
        if tag not in ALLOWED: raise ValueError('Review unsupported tag: '+tag)
        attrs = dict(attrs)
        if tag == 'img' and '/_/stat?' in attrs.get('src', ''): return
        safe = {}
        if tag == 'img':
            src = attrs.get('src', '')
            if not src.startswith('https://'): raise ValueError('Unsafe image source')
            path = f'articles/{self.slug}-{len(self.images)+1}.img'
            src = re.sub(r'https://cdn-images-1.medium.com/max/(\d+)/', r'https://miro.medium.com/v2/resize:fit:\1/', src)
            response = urllib.request.urlopen(urllib.request.Request(src, headers={'User-Agent':'Mozilla/5.0'}), timeout=30)
            media_type = response.headers.get('Content-Type','').split(';')[0]
            ext = {'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'}.get(media_type)
            if not ext: raise ValueError('Unexpected image content type: '+media_type)
            path = path[:-3] + ext
            (ROOT / 'public' / path).write_bytes(response.read())
            self.images.append(path)
            safe = {'src': '__BASE_URL__' + path, 'alt':attrs.get('alt',''), 'loading':'lazy', 'decoding':'async'}
        if tag == 'a':
            href = attrs.get('href','')
            if not href.startswith(('https://','http://','mailto:','#')): raise ValueError('Unsafe article link')
            safe = {'href':href, 'target':'_blank', 'rel':'noopener noreferrer'}
        self.out.append('<'+tag+''.join(' '+k+'="'+escape(v,quote=True)+'"' for k,v in safe.items())+'>')
    def handle_endtag(self,tag):
        if tag in ALLOWED and tag not in VOID: self.out.append('</'+tag+'>')
    def handle_data(self,data): self.out.append(escape(data))
    def handle_entityref(self,name): self.out.append('&'+name+';')
    def handle_charref(self,name): self.out.append('&#'+name+';')

feed = ET.parse(sys.argv[1])
articles = []
for item in feed.findall('.//item'):
    title = item.findtext('title')
    slug = re.sub(r'[^a-z0-9]+','-',title.lower()).strip('-')
    parser = ArticleHTML(slug)
    source = item.findtext('{http://purl.org/rss/1.0/modules/content/}encoded','')
    if not source: raise ValueError('Missing full article: '+title)
    parser.feed(source)
    body = ''.join(parser.out)
    body = re.sub(r'<pre>(.*?)</pre>',lambda m:'<pre><code>'+re.sub(r'<br\s*/?>','\n',m[1])+'</code></pre>',body,flags=re.S)
    # Paragraph breaks in source remain paragraph breaks. Code is never reformatted.
    (ROOT/'src/content/articles'/f'{slug}.md').write_text(body+'\n')
    text = unescape(re.sub('<[^>]+>',' ',source))
    excerpt = unescape(re.sub('<[^>]+>','',re.search(r'<p>(.*?)</p>',source,re.S)[1]))
    articles.append({'slug':slug,'title':title,'published':parsedate_to_datetime(item.findtext('pubDate')).date().isoformat(),'minutes':max(1,math.ceil(len(text.split())/220)),'originalUrl':item.findtext('link').split('?')[0],'image':parser.images[0] if parser.images else None,'excerpt':excerpt,'tags':[c.text for c in item.findall('category')][:3]})
articles.sort(key=lambda a:a['published'],reverse=True)
(ROOT/'src/data/articles.json').write_text(json.dumps(articles,ensure_ascii=False,indent=2)+'\n')
print(f'Imported {len(articles)} complete articles and their original images.')
