# Gera o bloco para colar no inicio do 1o widget HTML (hero) da pagina no Elementor.
import re,os,sys
D=os.path.dirname(os.path.abspath(__file__))
tpl=open(os.path.join(D,'tpl/quiz.html'),encoding='utf-8').read()
js=open(os.path.join(D,'tpl/quiz.js'),encoding='utf-8').read()
orig=open(os.path.join(D,'original.html'),encoding='utf-8').read()
icon=re.search(r'<a class="mc-cta"[^>]*>\s*<svg[^>]*>\s*<path d="([^"]+)"',orig).group(1)
tpl=tpl.replace('__WPP__','https://chat.whatsapp.com/GH9JhZC9cpNHnmuGkJko1T').replace('__WPPICON__',icon)
pre='''<script nowprocket data-qz="1" data-cfasync="false" data-no-optimize="1">
(function(){var b=document.body;b.classList.add("qz-on");
var q=document.getElementById("qz"),r=document.getElementById("rs");b.insertBefore(r,b.firstChild);b.insertBefore(q,b.firstChild);
function kill(s){if(s&&s.tagName==="SCRIPT"&&!s.hasAttribute("data-qz")&&/converteai\\.net/.test(s.textContent+(s.getAttribute("data-rocket-src")||"")+(s.src||""))&&!s.hasAttribute("data-qz-vsl")){s.type="text/qz-disabled";s.textContent="";s.removeAttribute("data-rocket-src");if(s.parentNode)s.parentNode.removeChild(s)}}
var mo=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){kill(n);if(n.querySelectorAll)n.querySelectorAll("script").forEach(kill)})})});
mo.observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll("script").forEach(kill)});
})();
</script>'''
js=js.replace('s.async=true;document.head.appendChild(s);','s.async=true;s.setAttribute("data-qz-vsl","1");document.head.appendChild(s);')
out=('<!-- QUIZ MASTERCLASS - INICIO (nao editar) -->\n<style>body.qz-on .elementor-17193{display:none!important}[hidden]{display:none!important}</style>\n'
     +tpl+'\n'+pre+'\n<script nowprocket data-qz="1" data-cfasync="false" data-no-optimize="1">\n'+js+'\n</script>\n<!-- QUIZ MASTERCLASS - FIM -->\n')
out=re.sub(r'/\*.*?\*/','',out,flags=re.S)
open(sys.argv[1],'w',encoding='utf-8').write(out)
# simulacao: original com o bloco no inicio do 1o widget HTML
i=orig.find('<div class="elementor-widget-container">')+len('<div class="elementor-widget-container">')
open(sys.argv[2],'w',encoding='utf-8').write(orig[:i]+'\n'+out+orig[i:])
print('ok',len(out))
