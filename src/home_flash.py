import re
R='/home/claude/deploy-asis/'
fs=open('/tmp/fs_rw.html').read()
def balanced(s,start):
    d=0
    for m in re.finditer(r'<(/?)div\b',s[start:]):
        d+= -1 if m.group(1) else 1
        if d==0: return s.find('>',start+m.end())+1
# head = up to inner flex container open tag
inner='<div style="display: flex; gap: 12px; padding: 26px 16px 0 130px; width: max-content; align-items: flex-start">'
hi=fs.find(inner)+len(inner)
head=fs[:hi]
head=head.replace('src="a/','src="pointcash/a/').replace('url(a/','url(pointcash/a/')
head=head.replace('linear-gradient(118deg,#003672 0%,#0067FF 57%,#32C0FF 100%)','linear-gradient(118deg,#9E2023 0%,#E52836 55%,#FF6B5E 100%)')
head=head.replace('background: #0067FF; color: #fff; font-weight: 700','background: #E52836; color: #fff; font-weight: 700').replace('color: #0067FF; font-size: 13px','color: #E52836; font-size: 13px')
for a in ['fsScroll','fsBlue','fsLight','fsHero','fsCoin']: head=head.replace('id="'+a+'"','id="h'+a+'"')
head=head.replace('<div id="hfsHero" ','<div id="hfsHero" class="hfh" ',1)
head=head.replace('<div style="width: 375px; height: 250px','<div id="hfs" style="width: 375px; height: 250px',1)
P=[('u-41645b6ec9f4.png','Amaze Mall','LG PuriCare AeroFurniture','เครื่องฟอกอากาศ ทรงโต๊ะข้างโซฟา',8990,10990,11,62),
   ('u-3c05a6739a9c.png','Amaze Mall','เครื่องชงกาแฟดริป 0.6 ลิตร','ชงได้ 6 แก้ว ระบบกันหยด',1290,1990,14,48),
   ('u-77268365329c.png','Amaze Mall','Samsung Crystal UHD 65 นิ้ว','ส่งฟรี ผ่อน 0% นาน 10 เดือน',25500,27890,6,85),
   ('u-f01688f423d3.png',"Lotus's",'ไข่ไก่สด เบอร์ 2 แพ็ก 10 ฟอง','ส่งทันที ภายใน 1 ชม.',89,109,23,40)]
f=lambda n:f'{n:,}'
cards=''
for img,st,nm,ds,p,o,left,sold in P:
    pct=round((o-p)/o*100)
    cards+=(f'<a class="hfc" href="#" style="width: 184px; height: 203px; flex: none; scroll-snap-align: start; background: #fff; border-radius: 16px; color: #262626; display: flex; flex-direction: column; box-shadow: 0 6px 18px rgba(120,10,20,.18); position: relative; z-index: 2; padding: 8px; text-decoration: none">'
     f'<div style="height: 92px; border-radius: 12px; background: #fff; border: 1px solid #F0F0F0; position: relative; overflow: hidden"><img src="v3/{img}" alt="" style="width: 100%; height: 100%; object-fit: contain; display: block; padding: 6px; box-sizing: border-box">'
     f'<span style="position: absolute; left: 6px; top: 6px; display: flex; align-items: center; gap: 2px; background: #E52836; color: #fff; font-size: 13px; font-weight: 700; border-radius: 10px; padding: 0 7px 0 5px; height: 20px"><svg width="9" height="12" viewBox="0 0 9 12" aria-hidden="true"><path d="M5.5 0 0 7h3.5L2.8 12 9 4.6H5.4z" fill="#FFC700"/></svg>–{pct}%</span>'
     f'<span style="position: absolute; right: 6px; bottom: 6px; background: #FFF2CA; color: #3D2A00; font-size: 12px; border-radius: 9px; padding: 0 8px; height: 18px; display: flex; align-items: center">ประหยัดไป {f(o-p)} บาท</span></div>'
     f'<div style="padding: 6px 4px 0; display: flex; flex-direction: column; gap: 1px; flex: 1; min-width: 0">'
     f'<div style="font-size: 13px; color: #737373; line-height: 1.1">{st}</div>'
     f'<div style="font-size: 18px; font-weight: 700; color: #262626; line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{nm}</div>'
     f'<div style="font-size: 12px; color: #737373; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{ds}</div>'
     f'<div style="display: flex; align-items: baseline; gap: 5px; margin-top: 3px"><b style="font-size: 25px; color: #E52836; line-height: 1">฿{f(p)}</b><span style="font-size: 14px; color: #8C8C8C; text-decoration: line-through">฿{f(o)}</span></div>'
     f'<div style="display: flex; align-items: center; gap: 8px; margin-top: auto"><div style="flex: 1; height: 5px; border-radius: 3px; background: #FFE8E7; overflow: hidden"><div style="width: {sold}%; height: 100%; background: #E52836"></div></div><span style="font-size: 13px; color: #9E2023; white-space: nowrap">เหลือ {left}</span></div>'
     '</div></a>')
widget=head+cards+'</div></div></div></div>'
assert widget.count('<div')==widget.count('</div'), (widget.count('<div'),widget.count('</div'))
css=("<style id=\"hfs-css\">@font-face{font-family:'DBH';src:url(pointcash/a/2851836b2c08a593535bcd307535f406.woff2) format('woff2');font-weight:300 500}"
 "@font-face{font-family:'DBH';src:url(pointcash/a/766afbba5ba39f605e06326908e5b7bc.woff2) format('woff2');font-weight:600 900}"
 "@keyframes fsfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes fsfall{0%{transform:translateY(0) rotate(0deg)}100%{transform:translateY(300px) rotate(300deg)}}@keyframes fstw{0%,100%{opacity:.35;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}"
 "#hfs *{box-sizing:border-box}#hfs .fsblue{-webkit-mask-image:url(pointcash/a/MASK);mask-image:url(pointcash/a/MASK);-webkit-mask-size:743px 270px;mask-size:743px 270px;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}#hfsScroll::-webkit-scrollbar{display:none}#hfsLight{filter:hue-rotate(150deg) saturate(.8)}.v2w .hfsw{margin:0 -0px}</style>")
rw=open(R+'pointcash/rewards.html').read()
mk=re.search(r'\.fsblue\{-webkit-mask-image:url\(a/([^)]+)\)',rw).group(1)
css=css.replace('MASK',mk)
js=('<script id="hfs-js">(function(){var s=document.getElementById("hfsScroll");if(!s)return;s.addEventListener("scroll",function(){var x=s.scrollLeft,k=Math.min(x,150)/150,p=Math.min(x/860,1);'
 'var bl=document.getElementById("hfsBlue");bl.style.webkitMaskPosition=bl.style.maskPosition=(-368*p).toFixed(1)+"px 0px";'
 'document.getElementById("hfsLight").style.transform="translateX("+(-278+278*p).toFixed(1)+"px)";'
 'var h=document.getElementById("hfsHero");h.style.transform="translateX("+(-x*.3).toFixed(1)+"px)";h.style.opacity=(1-k*.9).toFixed(3);'
 'var c=document.getElementById("hfsCoin");if(c)c.style.transform="rotateY("+(x*1.2).toFixed(1)+"deg)";},{passive:true});'
 'var t=2*3600+45*60+18,sp=document.querySelectorAll("#hfsHero span");setInterval(function(){t=t>0?t-1:0;var v=[t/3600|0,(t%3600)/60|0,t%60];sp.forEach(function(e,i){e.textContent=("0"+v[i]).slice(-2)})},1000);'
 'document.querySelectorAll("#hfs a.hfc").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault()})});})();</script>')
s=open(R+'index.html').read()
for old in [r'<style id="hfs-css">.*?</style>',r'<script id="hfs-js">.*?</script>']: s=re.sub(old,'',s,flags=re.S)
i=s.find('<div class="fsx">')
if i<0: i=s.find('<div class="hfsw">')
e=balanced(s,i)
s=s[:i]+'<div class="hfsw">'+widget+'</div>'+s[e:]
s=s.replace('</head>',css+'</head>',1)
s=s.replace('</body>',js+'</body>',1)
open(R+'index.html','w').write(s)
print('ok',len(widget))
