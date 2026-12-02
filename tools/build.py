# Monta a pagina do quiz (independente). No final, o botao leva para a pagina do Danilo, mantendo as UTMs.
import os,re,sys
D=os.path.dirname(os.path.abspath(__file__))
tpl=open(os.path.join(D,'tpl/quiz.html'),encoding='utf-8').read().replace('__PV__','https://aprendafilosofia.com.br/filosofia-uma-nova-forma-de-pensar/')
js=open(os.path.join(D,'tpl/quiz.js'),encoding='utf-8').read()
html='''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>Qual filósofo vai guiar o seu 2027? | Aprenda Filosofia</title>
<meta name="description" content="Responda 6 perguntas rápidas, descubra qual grande filósofo pode guiar o seu 2027 e garanta sua vaga na Masterclass gratuita com o Prof. Danilo Drumond.">
<meta property="og:title" content="Qual filósofo vai guiar o seu 2027?">
<meta property="og:description" content="Responda 6 perguntas rápidas e garanta sua vaga na Masterclass gratuita e ao vivo com o Prof. Danilo Drumond. 15/12, às 20h.">
<meta property="og:image" content="https://aprendafilosofia.com.br/wp-content/uploads/2026/12/kant.png">
<meta name="theme-color" content="#061321">
<link rel="icon" href="img/favicon.png">
<link rel="preconnect" href="https://aprendafilosofia.com.br">
<style>html,body{margin:0;padding:0;background:#061321}body{overflow-x:hidden}[hidden]{display:none!important}img{max-width:100%}</style>
<!-- Cole aqui o Meta Pixel / GTM. Eventos: quiz_start, quiz_answer, Lead, quiz_result, click_pv -->
</head>
<body>
'''+tpl+'<script>\n'+js+'\n</script>\n</body>\n</html>\n'
html=re.sub(r'/\*.*?\*/','',html,flags=re.S)
open(sys.argv[1],'w',encoding='utf-8').write(html);print('ok',len(html))
