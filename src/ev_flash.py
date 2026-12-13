import re,sys
OUT=sys.argv[1]
rw=open(OUT+'/rewards.html').read()
def bal(s,st):
    d=0
    for m in re.finditer(r'<(/?)div\b',s[st:]):
        d+=-1 if m.group(1) else 1
        if d==0: return s.find('>',st+m.end())+1
i=rw.find('id="fsBlue"'); j=rw.rfind('<div style="width: 375px; height: 250px',0,i); fs=rw[j:bal(rw,j)]
inner='<div style="display: flex; gap: 12px; padding: 26px 16px 0 130px; width: max-content; align-items: flex-start">'
head=fs[:fs.find(inner)]+inner.replace('<div ','<div id="efsRow" ',1)
head=head.replace('linear-gradient(118deg,#003672 0%,#0067FF 57%,#32C0FF 100%)','linear-gradient(118deg,#9E2023 0%,#E52836 55%,#FF6B5E 100%)')
head=head.replace('background: #0067FF; color: #fff; font-weight: 700','background: #E52836; color: #fff; font-weight: 700').replace('color: #0067FF; font-size: 13px','color: #E52836; font-size: 13px')
w=head+'</div></div></div></div>'
assert w.count('<div')==w.count('</div')
mk=re.search(r'\.fsblue\{[^}]*\}',rw).group(0)
fonts=''.join(re.findall(r"@font-face\{font-family:'DBH'[^}]*\}",rw)[:2])
css='<style>'+fonts+'@keyframes fsfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes fsfall{0%{transform:translateY(0) rotate(0deg)}100%{transform:translateY(300px) rotate(300deg)}}@keyframes fstw{0%,100%{opacity:.35;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}'+mk+'.efsw *{box-sizing:border-box}#fsScroll::-webkit-scrollbar{display:none}#fsLight{filter:hue-rotate(150deg) saturate(.8)}.efc .pcl{margin-top:2px}</style>'
js='''<script>(function(){var s=document.getElementById('fsScroll');if(!s)return;s.addEventListener('scroll',function(){var x=s.scrollLeft,k=Math.min(x,150)/150,p=Math.min(x/860,1);var bl=document.getElementById('fsBlue');bl.style.webkitMaskPosition=bl.style.maskPosition=(-368*p).toFixed(1)+'px 0px';document.getElementById('fsLight').style.transform='translateX('+(-278+278*p).toFixed(1)+'px)';var h=document.getElementById('fsHero');h.style.transform='translateX('+(-x*.3).toFixed(1)+'px)';h.style.opacity=(1-k*.9).toFixed(3);var c=document.getElementById('fsCoin');if(c)c.style.transform='rotateY('+(x*1.2).toFixed(1)+'deg)';},{passive:true});
var t=4*3600+41*60+11,sp=document.querySelectorAll('#fsHero span');var iv=setInterval(function(){if(!document.body.contains(s))return clearInterval(iv);t=t>0?t-1:0;var v=[t/3600|0,(t%3600)/60|0,t%60];sp.forEach(function(e,i){e.textContent=('0'+v[i]).slice(-2)})},1000);})();</script>'''
p=OUT+'/ev.html';e=open(p).read()
e=e.replace('<!--EVFS-->',w).replace('</head>',css+'</head>',1)
k=e.rfind('</body>');e=e[:k]+js+e[k:]
open(p,'w').write(e);print('ev flash ok')
