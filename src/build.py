import re,os,shutil,mimetypes
SRC='src'; OUT='/home/claude/deploy-asis/pointcash'
os.makedirs(OUT+'/a',exist_ok=True)
def parts(f):
    s=open(f'{SRC}/{f}').read()
    helm=re.search(r'<helmet>(.*?)</helmet>',s,re.S).group(1)
    body=re.search(r'</helmet>(.*?)</x-dc>',s,re.S).group(1)
    return helm,body
ext={}
def fix_blobs(t):
    def rep(m):
        i=m.group(1); src='/home/claude/prev/_blob/'+i
        if i not in ext:
            head=open(src,'rb').read(16)
            e='.png' if head.startswith(b'\x89PNG') else '.jpg' if head[:2]==b'\xff\xd8' else '.woff2' if head[:4]==b'wOF2' else '.svg' if b'<' in head else '.webp' if b'WEBP' in open(src,'rb').read(16) else '.bin'
            ext[i]=e; shutil.copy(src,f'{OUT}/a/{i}{e}')
        return 'a/'+i+ext[i]
    return re.sub(r'/_blob/([0-9a-f]{32})',rep,t)
def page(name,title,helm,body,js='',extra_css=''):
    html=f'''<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=375, viewport-fit=cover"><meta name="color-scheme" content="light"><style data-keep>html,body{{background:#E9ECF2}}</style>
<title>{title} · Point+Cash prototype</title><script src="press.js"></script>{helm}
<style>html,body{{background:#E9ECF2}}body>.ph{{width:375px;margin:0 auto;position:relative;background:#F3F4F8;box-shadow:0 0 24px rgba(0,0,0,.08)}}{extra_css}</style></head>
<body><div class="ph">{body}</div><script src="redeem.js"></script><script>{js}</script></body></html>'''
    open(f'{OUT}/{name}','w').write(fix_blobs(html))
BACK="document.querySelectorAll('button[aria-label=\"ย้อนกลับ\"]').forEach(b=>b.onclick=()=>history.length>1?history.back():(window.PCNAV||(u=>location.href=u))('rewards.html'));"
def link_cards(b,ids):
    it=iter(ids)
    def rep(m):
        try: i=next(it)
        except StopIteration: return m.group(0)
        return '<a href="pdp.html?id='+i+'" style="width: '+m.group(1)+'px'
    out=re.sub(r'<a href="(?:#|V2-PDP\.dc\.html|pdp\.html)" style="width: (130|171|184)px',rep,b)
    left=list(it); assert not left, left
    return out
links=lambda t:t.replace('href="V2-PDP.dc.html"','href="pdp.html"').replace('href="V2-PLP.dc.html"','href="plp.html"')
# HOME
h,b=parts('home.dc.html')
b=b.replace('href="#"','href="rewards.html"')
hint='<div style="padding:28px 20px 10px;font:600 15px/1.4 system-ui,sans-serif;color:#595959">Point+Cash prototype · เริ่มจาก section แลกพอยท์บนหน้าแรก<br><span style="font-weight:400;color:#8C8C8C">แตะการ์ดหรือ › เพื่อเข้าหน้า Rewards</span></div>'
page('index.html','หน้าแรก',h,hint+b)
# REWARDS + flash
h,b=parts('rewards.dc.html'); fh,fb=parts('flash.dc.html')
init={'blueP':'0.0px 0px','lightT':'translateX(-278.0px)','heroT':'translateX(0.0px)','heroO':'1.000','coinT':'rotateY(0.0deg)'}
for k,v in init.items(): fb=fb.replace('{{'+k+'}}',v)
fb=fb.replace('onScroll="{{onScroll}}"','id="fsScroll"')
fb=fb.replace('-webkit-mask-position: '+init['blueP'],'-webkit-mask-position: '+init['blueP']).replace('class="fsblue"','class="fsblue" id="fsBlue"')
fb=re.sub(r'(<img src="/_blob/7ba62719e17b6721ccd936ab70439c11"[^>]*?)style="','\\1id="fsLight" style="',fb,1)
m=re.search(r'<div style="position: absolute; left: 0; top: 0; width: 140px; height: 270px; transform: translateX\(0\.0px\); opacity: 1\.000">',fb)
fb=fb[:m.start()]+fb[m.start():m.end()].replace('<div ','<div id="fsHero" ')+fb[m.end():]
fb=fb.replace('display: block; transform: rotateY(0.0deg)','display: block; transform: rotateY(0.0deg)" id="fsCoin" data-x="',1) if False else fb
fb=re.sub(r'(<img src="/_blob/7649d0f8c21a16c18d7e91fc2360511b" alt="" style="width: 74px)','<img id="fsCoin" src="/_blob/7649d0f8c21a16c18d7e91fc2360511b" alt="" style="width: 74px',fb,1) if 'style="width: 74px' in fb else fb
b=re.sub(r'<dc-import name="FlashSale"[^>]*></dc-import>',fb,b)
b=links(b)
for a_,b_ in [('display: flex; gap: 8px; padding: 10px 0 0 16px; overflow: hidden','display: flex; gap: 8px; padding: 10px 16px 0 16px; overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; scroll-padding-left: 16px'),
             ('display: flex; gap: 8px; padding-left: 16px; overflow: hidden','display: flex; gap: 8px; padding: 0 16px; overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch'),
             ('display: flex; gap: 8px; padding: 10px 12px 0; overflow: hidden; position: relative','display: flex; gap: 8px; padding: 10px 12px 0; overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; position: relative')]:
    assert a_ in b, a_
    b=b.replace(a_,b_)
b=b.replace('</style>','div::-webkit-scrollbar{display:none}</style>',1)
b=link_cards(b,['fl-abp','fl-doro','fl-swen','fl-fries','fl-donut','fries','donut','sf','swen','donutpt','water','magsafe','coffee','sf'])
b=re.sub(r'height: \d+px; position: relative; overflow: hidden','position: relative; overflow: hidden; padding-bottom: 24px',b,1)
fjs='''var s=document.getElementById('fsScroll');if(s)s.addEventListener('scroll',function(){var x=s.scrollLeft,k=Math.min(x,150)/150,p=Math.min(x/860,1);
var bl=document.getElementById('fsBlue');bl.style.webkitMaskPosition=bl.style.maskPosition=(-368*p).toFixed(1)+'px 0px';
document.getElementById('fsLight').style.transform='translateX('+(-278+278*p).toFixed(1)+'px)';
var h=document.getElementById('fsHero');h.style.transform='translateX('+(-x*.3).toFixed(1)+'px)';h.style.opacity=(1-k*.9).toFixed(3);
var c=document.getElementById('fsCoin');if(c)c.style.transform='rotateY('+(x*1.2).toFixed(1)+'deg)';},{passive:true});'''
xjs="document.querySelectorAll('button[aria-label=\"ปิด\"],a[aria-label=\"ปิด\"]').forEach(b=>b.onclick=()=>{try{if(window.parent!==window&&parent.PCCLOSE)return parent.PCCLOSE();}catch(e){}location.href='../index.html';});"
b=b.replace('font-size: 25px; line-height: 1">6,000</span>','font-size: 25px; line-height: 1" data-bal>6,000</span>')
b=b.replace('<div style="position: relative"><img src="/_blob/c328b1235c37e76b76c0f519b1323e33"','<div style="position: relative"><button aria-label="ปิด" style="position:absolute;left:328px;top:60px;width:40px;height:40px;z-index:3;border:0;background:transparent;cursor:pointer"></button><img src="/_blob/c328b1235c37e76b76c0f519b1323e33"',1)
page('rewards.html','Rewards',h+fh,b,fjs+xjs)
# PLP
h,b=parts('plp.dc.html'); b=links(b)
b=link_cards(b,['fries','sf','donut','popcorn','coffee','magsafe'])
b=re.sub(r'height: \d+px; position: relative; overflow: hidden','position: relative; overflow: hidden; padding-bottom: 24px',b,1)
b=b.replace('line-height: 1.2">6,000 พอยท์</div>','line-height: 1.2"><span data-bal>6,000</span> พอยท์</div>')
page('plp.html','ใช้พอยท์ + จ่ายเพิ่ม',h,b,BACK)
# PDP (template-driven redeem flow)
shutil.copy('pdp_template.html',OUT+'/pdp.html'); shutil.copy('redeem.js',OUT+'/redeem.js'); shutil.copy('press.js',OUT+'/press.js'); shutil.copy('shop.js',OUT+'/shop.js'); shutil.copy('ev_template.html',OUT+'/ev.html'); shutil.rmtree(OUT+'/ev',ignore_errors=True); shutil.copytree('ev',OUT+'/ev')
print(sorted(set(ext.values())), len(ext))
import subprocess;subprocess.run(['python3','ev_flash.py',OUT],check=True)
subprocess.run(['python3','sticky.py',OUT],check=True)
subprocess.run(['python3','noindex.py','/home/claude/deploy-asis'],check=True)
