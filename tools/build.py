import re,os,sys
D=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(D,'original.html'),encoding='utf-8').read()
tpl=open(os.path.join(D,'tpl/quiz.html'),encoding='utf-8').read()
js=open(os.path.join(D,'tpl/quiz.js'),encoding='utf-8').read()
# 1) assets locais
def fix(m):
    p=m.group(2).replace('%3D','-').replace('%26','-')
    return m.group(1)+'"'+p[3:]+'"'
s=re.sub(r'(src=|href=)"(\.\./wp-content/[^"]+)"',fix,s)
# 1b) VTurb: remove o script que carregava no inicio (WP Rocket dispara no 1o clique); o quiz chama carregarVSL() so na tela final
n0=s.count('converteai')
s=re.sub(r'<script type="text/rocketlazyloadscript"[^>]*>\s*var s = document\.createElement\("script"\);\s*s\.src = "https://scripts\.converteai\.net[^<]*</script>','',s)
assert n0==1 and 'converteai' not in s, 'vturb script nao removido'
# 2) WhatsApp icon do CTA original para o botao do resultado
icon=re.search(r'<a class="mc-cta"[^>]*>\s*<svg[^>]*>\s*<path d="([^"]+)"',s).group(1)
tpl=tpl.replace('__WPP__','https://chat.whatsapp.com/GH9JhZC9cpNHnmuGkJko1T').replace('__WPPICON__',icon)
# 3) quiz no topo do body; PV original escondida ate o resultado
m=re.search(r'<body class="',s)
s=s[:m.end()]+'qz-on '+s[m.end():]
b=s.find('>',m.end())+1
s=s[:b]+'\n<style>body.qz-on>.elementor{display:none!important}[hidden]{display:none!important}</style>\n'+tpl+'\n'+s[b:]
e=s.rfind('</body>')
s=s[:e]+'<script>\n'+js+'\n</script>\n'+s[e:]
open(sys.argv[1],'w',encoding='utf-8').write(s)
print('ok',len(s))
