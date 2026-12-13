import sys,re
OUT=sys.argv[1]
SB_REW='<div style="height:50px;overflow:hidden"><img src="a/c328b1235c37e76b76c0f519b1323e33.jpg" alt="" style="width:375px;display:block"></div>'
ICON={
'search':'<button class="stk-b" aria-label="ค้นหา" data-stk="search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></button>',
'coupon':'<button class="stk-b" aria-label="คูปองของฉัน" data-stk="myc"><svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="#fff" stroke-width="2"><path d="M2 3h22v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6z"/><path d="M9 3v14" stroke-dasharray="2 2"/></svg></button>',
'ev':'<button class="stk-b" aria-label="E-Voucher ของฉัน" data-stk="myc"><svg width="28" height="24" viewBox="0 0 30 26" fill="none" stroke="#fff" stroke-width="2"><path d="M3 9h24v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6z"/><path d="M6 9 22 3l2 6"/><text x="11" y="21" font-size="9" fill="#fff" stroke="none" font-weight="700">E</text></svg></button>',
'x':'<button class="stk-b" aria-label="ปิด" data-stk="x"><svg width="20" height="20" viewBox="0 0 22 22"><path d="M3 3l16 16M19 3 3 19" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg></button>'}
CSS=('<style>.stk{position:fixed;left:0;right:0;top:0;z-index:60;max-width:375px;margin:0 auto;color:#fff;font-family:"DBH","IBM Plex Sans Thai",sans-serif;background:#2E6BF7;border-radius:0 0 18px 18px;box-shadow:0 2px 10px rgba(0,40,120,.22);overflow:hidden;visibility:hidden}'
 '.stk.on{visibility:visible}.stk .s1{position:relative}.stk .s2{position:absolute;left:0;right:0;bottom:0;height:var(--rh);display:flex;align-items:center;gap:2px;padding:0 10px 4px 16px;background:#2E6BF7;opacity:0;transform:translateY(8px);transition:opacity .2s,transform .25s cubic-bezier(.2,.8,.2,1);pointer-events:none}'
 '.stk.pts .s2{opacity:1;transform:none;pointer-events:auto}.stk-p{flex:1;display:flex;align-items:center;gap:6px;min-width:0}.stk-p img{width:26px;height:26px}.stk-p b{font-size:28px;font-weight:700;line-height:1}.stk-p small{font-size:16px;opacity:.95;margin-top:6px}'
 '.stk-b{width:40px;height:40px;border:0;background:transparent;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;flex:none}.stk-b.pop{transform:scale(.4);opacity:0;transition:transform .28s cubic-bezier(.3,1.4,.5,1) .08s,opacity .2s .08s}.stk.pts .stk-b.pop{transform:none;opacity:1}'
 '.stk .hit{position:absolute;border:0;background:transparent;padding:0;cursor:pointer}</style>')
def js(th,myc):
    return ('<script>(function(){var k=document.getElementById("stk");if(!k)return;try{var b=PC.f(PC.S.bal());document.querySelectorAll("[data-bal]").forEach(function(e){e.textContent=b})}catch(e){}'
     'function on(){k.classList.toggle("on",scrollY>0.5);k.classList.toggle("pts",scrollY>'+str(th)+')}addEventListener("scroll",on,{passive:true});on();'
     'k.querySelectorAll("[data-stk]").forEach(function(b){b.onclick=function(){var a=b.dataset.stk;'
     'if(a=="x"){try{if(window.parent!==window&&parent.PCCLOSE)return parent.PCCLOSE()}catch(e){}location.href="../index.html";return}'
     'if(a=="myc"){(window.PCNAV||function(u){location.href=u})("'+myc+'");return}}});})();</script>')
def inject(fn,s1,rh,icons,th,myc):
    p=OUT+'/'+fn;s=open(p).read()
    s=re.sub(r'<div class="stk" id="stk">.*?<!--/stk-->','',s,flags=re.S)
    bar=('<div class="stk" id="stk" style="--rh:'+str(rh)+'px"><div class="s1">'+s1+'</div><div class="s2"><span class="stk-p"><img src="a/f4f0dce29ab3ce40fadfd5d6bb126581.png" alt=""><b data-bal>6,000</b><small>พอยท์</small></span>'
         +''.join(ICON[i].replace('class="stk-b"','class="stk-b pop"') if pop else ICON[i] for i,pop in icons)+'</div></div><!--/stk-->')
    i=s.find('<body');i=s.find('>',i)+1
    s=s[:i]+bar+s[i:]
    s=s.replace('</head>',CSS+'</head>',1)
    k=s.rfind('</body>');s=s[:k]+js(th,myc)+s[k:]
    open(p,'w').write(s)
REW1=('<div style="height:112px;overflow:hidden"><img src="a/c328b1235c37e76b76c0f519b1323e33.jpg" alt="Amaze rewards" style="width:375px;display:block"></div>'
 '<button class="hit" data-stk="x" aria-label="ปิด" style="left:328px;top:60px;width:40px;height:44px"></button><button class="hit" aria-label="ค้นหา" style="left:282px;top:60px;width:40px;height:44px"></button>')
inject('rewards.html',REW1,60,[('search',False),('coupon',True),('x',False)],58,'pdp.html?id=fries&v=myc')
ev=open(OUT+'/ev.html').read()
sb=re.search(r'<div class="sbar">.*?</svg></div>',ev,re.S).group(0)
tb='<div class="tbar"><h1>Amaze <em>E-Voucher</em></h1><button class="stk-b" data-stk="x" aria-label="ปิด"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 3l16 16M19 3 3 19" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>'
inject('ev.html',sb+tb,62,[('ev',True),('x',False)],66,'pdp.html?id=ev-chester&v=myc')
print('sticky ok')
