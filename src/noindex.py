import sys,glob,os
M='<meta name="robots" content="noindex, nofollow">'
n=0
for root in sys.argv[1:]:
    for p in glob.glob(os.path.join(root,'**','*.html'),recursive=True):
        if '/.git/' in p: continue
        s=open(p,encoding='utf-8').read()
        if M in s: continue
        i=s.lower().find('<head')
        if i<0: continue
        j=s.find('>',i)+1
        s=s[:j]+M+s[j:];open(p,'w',encoding='utf-8').write(s);n+=1
print('added',n)
