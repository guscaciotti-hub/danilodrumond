import json,re,sys
d=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__file__),'sections.json')))
tpl=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'tpl/quiz.html')).read(); js=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'tpl/quiz.js')).read()
WPP="https://chat.whatsapp.com/GH9JhZC9cpNHnmuGkJko1T"
hero=d['mc27-hero']
icon=re.search(r'<a class="mc-cta"[^>]*>\s*<svg[^>]*>\s*<path d="([^"]+)"',hero).group(1)
vt=re.search(r's\.src = "([^"]+)"',hero).group(1)
hero=re.sub(r'<script type="text/rocketlazyloadscript".*?</script>','',hero,flags=re.S)
pv=[]
for k in ['mc27-hero','mc27-metas','mc27-conteudo','mc27-professor','mc27-inscricao']:
    h=hero if k=='mc27-hero' else d[k]
    h=re.sub(r'<noscript>.*?</noscript>','',h,flags=re.S)
    h=re.sub(r'src="data:image/svg\+xml[^"]*"','',h)
    h=h.replace('data-lazy-srcset=','srcset=').replace('data-lazy-sizes=','sizes=').replace('data-lazy-src=','loading="lazy" src=')
    assert 'rocket' not in h.lower() or print('rocket left in',k)
    pv.append(h)
tpl=tpl.replace('__WPP__',WPP).replace('__WPPICON__',icon)
js=js.replace('__VTURB__',vt)
html='''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Um novo ano, uma nova forma de pensar | Aprenda Filosofia</title>
<meta name="description" content="Descubra qual grande filósofo pode guiar o seu 2027 e garanta sua vaga na Masterclass gratuita e ao vivo com o Prof. Danilo Drumond. 15 de dezembro, 20h.">
<meta property="og:title" content="Qual filósofo vai guiar o seu 2027?">
<meta property="og:description" content="Responda 6 perguntas rápidas e garanta sua vaga na Masterclass gratuita com o Prof. Danilo Drumond.">
<meta property="og:image" content="https://aprendafilosofia.com.br/wp-content/uploads/2026/12/kant.png">
<meta name="theme-color" content="#061321">
<link rel="icon" href="favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="preconnect" href="https://aprendafilosofia.com.br">
<style>html,body{margin:0;padding:0;background:#061321}[hidden]{display:none!important}body{overflow-x:hidden}img{max-width:100%}</style>
<!-- Cole aqui o Meta Pixel / GTM. O quiz dispara: quiz_start, quiz_answer, Lead, quiz_result, click_whatsapp -->
</head>
<body>
'''+tpl+'\n<div id="pv" hidden>\n'+'\n'.join(pv)+'\n</div>\n<script>\n'+js+'\n</script>\n</body>\n</html>\n'
open(sys.argv[1],'w').write(html)
print(len(html))
# minify
h=open(sys.argv[1]).read()
h=re.sub(r'<!--(?!\s*Cole).*?-->','',h,flags=re.S)
h=re.sub(r'/\*.*?\*/','',h,flags=re.S)
h=re.sub(r'\n\s*\n+','\n',h)
h=re.sub(r'[ \t]+',' ',h)
h=re.sub(r'\n ','\n',h)
open(sys.argv[1],'w').write(h)
print('min',len(h))
