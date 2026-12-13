import shutil,re,os
S='/home/claude/deploy-asis/';D='/home/claude/deploy-pc2/'
if os.path.exists(D): shutil.rmtree(D)
shutil.copytree(S,D,ignore=shutil.ignore_patterns('.netlify','netlify.toml'))
BCSS=('.pcbg{display:inline-flex;align-items:center;height:18px;border-radius:5px;padding:0 6px 0 2px;gap:3px;flex:none;'
 'background:linear-gradient(100deg,#2F6BFF 0%,#48A6FF 54%,#FBDD09 54.3%,#F7B214 100%);'
 'font:italic 900 11.5px/1 -apple-system,"Helvetica Neue",Arial,sans-serif;letter-spacing:-.2px;white-space:nowrap}'
 '.pcbg img{width:14px!important;height:14px!important;display:block}'
 '.pcbg b{color:#fff;font-weight:900}.pcbg b.cs{color:#8A3A0C}'
 '.pcbg i{width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,#FF6A4D,#E2306E);color:#fff;font:normal 900 13px/14px Arial,sans-serif;text-align:center;margin:0 -1px;box-shadow:0 0 0 1.5px rgba(255,255,255,.7)}')
# ---- E-Voucher
p=D+'pointcash/ev.html';s=open(p).read()
old="'<span class=\"pcl\">หรือ <img src=\"'+coin+'\" alt=\"\">'+f(t.p)+' + ฿'+f(r.price-t.d)+'</span>'"
n=s.count(old);assert n>=2,n
new=("'<span class=\"pcl\"><span class=\"pcbg\"><img src=\"'+coin+'\" alt=\"\"><b>POINTS</b><i>+</i><b class=\"cs\">CASH</b></span>"
     "<span class=\"pcv\"><img src=\"'+coin+'\" alt=\"\">'+f(t.p)+' + ฿'+f(r.price-t.d)+'</span></span>'")
s=s.replace(old,new)
s=s.replace('</style>',BCSS+'.pcl{background:none!important;padding:0!important;flex-wrap:wrap;gap:4px 6px!important;color:#0067FF!important;font-size:14px!important}.pcv{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}.efc .pcl{margin-top:3px}</style>',1)
open(p,'w').write(s)
# ---- Homepage rewards shelf
p=D+'index.html';s=open(p).read()
k=0
def rep(m):
    global k;k+=1
    return '<div class="pcx pcx2"><span class="pcbg"><img src="img/671efa2c6a407903616429f42abd498b.png" alt=""><b>POINTS</b><i>+</i><b class="cs">CASH</b></span></div>'
s=re.sub(r'<div class="pcx">.*?</span></div>',rep,s)
s=s.replace('</head>','<style id="pc2-css">'+BCSS+'.rws .pcx.pcx2{background:#fff;align-items:center;padding:0 8px;box-shadow:none}.rws .pcx.pcx2>span.pcbg{flex:none;flex-direction:row;justify-content:flex-start;align-items:center;padding:0 7px 0 3px;height:18px;overflow:visible;font-size:10.5px;letter-spacing:-.3px;gap:2px}.rws .pcx.pcx2 .pcbg i{position:static;display:block;font-style:normal}.rws .pcx.pcx2 .pcbg img{width:13px!important;height:13px!important}.rws .pcx.pcx2 .pcbg i{width:13px;height:13px;font-size:12px;line-height:13px}</style></head>',1)
open(p,'w').write(s);print('home badges',k)
# ---- Rewards pages (rewards.html, plp.html) + PDP
def bal(s,st):
    d=0
    for m in re.finditer(r'<(/?)div\b',s[st:]):
        d+=-1 if m.group(1) else 1
        if d==0: return s.find('>',st+m.end())+1
COIN='a/f4f0dce29ab3ce40fadfd5d6bb126581.png'
BADGE='<span class="pcbg"><img src="'+COIN+'" alt=""><b>POINTS</b><i>+</i><b class="cs">CASH</b></span>'
for fn in ['rewards.html','plp.html']:
    p=D+'pointcash/'+fn;s=open(p).read();n=0;pos=0
    key='<div style="position: relative; display: flex; height: 36px">'
    while True:
        i=s.find(key,pos)
        if i<0:break
        e=bal(s,i);blk=s[i:e]
        if 'จ่ายเพิ่ม' in blk:
            s=s[:i]+'<div class="pcx3">'+BADGE+'</div>'+s[e:];n+=1;pos=i+10
        else: pos=e
    s=s.replace('</style>',BCSS+'.pcx3{height:36px;display:flex;align-items:center;padding:0 6px;background:#fff;border-top:1px solid #EEF1F6}.pcx3 .pcbg{font-size:10.5px;letter-spacing:-.3px;gap:2px;height:19px}.pcx3 .pcbg img{width:13px!important;height:13px!important}.pcx3 .pcbg i{width:13px;height:13px;font-size:12px;line-height:13px}</style>',1)
    open(p,'w').write(s);print(fn,'bands',n)
p=D+'pointcash/pdp.html';s=open(p).read()
old="'<div class=\"gh\">ใช้พอยท์ + จ่ายเพิ่ม</div>'"
assert old in s
s=s.replace(old,"'<div class=\"gh\" style=\"display:flex;align-items:center;gap:8px\">"+BADGE.replace('"','\\"')+"<span>ใช้พอยท์ + จ่ายเพิ่ม</span></div>'")
s=s.replace('</style>',BCSS+'</style>',1)
open(p,'w').write(s);print('pdp ok')

import subprocess
subprocess.run(['python3','/home/claude/pcsite/noindex.py',D],check=True)
