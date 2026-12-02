(function(){
var SB_URL="https://gmycqvvvglexbtbqkjzi.supabase.co/rest/v1/quiz_filosofia_leads";
var SB_KEY="sb_publishable_N4DdqinjzjnMBWsik5qj2A_ksPBX9Av";
var SB_EV="https://gmycqvvvglexbtbqkjzi.supabase.co/rest/v1/quiz_filosofia_eventos";
var SID=(function(){try{var k=sessionStorage.getItem("qz_sid");if(!k){k=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2));sessionStorage.setItem("qz_sid",k)}return k}catch(e){return String(Date.now())+Math.random().toString(16).slice(2)}})();
function ev(nome,passo){try{fetch(SB_EV,{method:"POST",keepalive:true,headers:{"apikey":SB_KEY,"Authorization":"Bearer "+SB_KEY,"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify({session_id:SID,evento:nome,passo:passo==null?null:passo,utm:utms()})}).catch(function(){})}catch(e){}}
var IMG="https://aprendafilosofia.com.br/wp-content/uploads/2026/12/";

var P={
 S:{nome:"Sócrates",img:"socrates.png",lic:"Questione aquilo que você acredita saber.",txt:"Suas respostas mostram que o seu próximo salto não está em acumular mais certezas, e sim em examinar as que você já tem. Sócrates ensinava que reconhecer os limites do próprio conhecimento é o começo da sabedoria, e é isso que protege você de certezas infundadas."},
 D:{nome:"René Descartes",img:"descartes.png",lic:"Procure fundamentos para suas crenças.",txt:"Você já percebe que nem tudo o que parece verdadeiro se sustenta. Descartes vai ajudar você a separar o que é apenas crença do que tem boas razões para ser considerado verdadeiro, usando a dúvida como método, e não como angústia."},
 P:{nome:"Platão",img:"platao.png",lic:"Aprenda a enxergar além das aparências.",txt:"Algo em você quer sair do piloto automático e entender o que está por trás do que todo mundo aceita sem pensar. A alegoria da caverna de Platão mostra como a educação transforma a maneira como enxergamos a realidade."},
 K:{nome:"Immanuel Kant",img:"kant.png",lic:"Tenha coragem de pensar por conta própria.",txt:"O que você busca para 2027 é autonomia intelectual: depender menos do julgamento dos outros e formar suas próprias conclusões. Para Kant, esse é o verdadeiro significado do esclarecimento."},
 A:{nome:"Aristóteles",img:"aristoteles.png",lic:"Construa uma vida boa por meio dos hábitos.",txt:"Você já sabe o que quer, o desafio está na constância. Aristóteles mostra que a felicidade e o caráter são construídos no dia a dia, pelas ações que repetimos, e não por grandes decisões isoladas."},
 E:{nome:"Epicteto",img:"epicteto.png",lic:"Concentre-se naquilo que depende de você.",txt:"Boa parte da sua energia vai para o que está fora do seu controle. O estoico Epicteto ensina a examinar juízos, desejos e escolhas, distinguindo o que depende de você dos acontecimentos que não podemos controlar."}
};

var Q=[
 {k:"Seu primeiro compromisso com 2027",q:"Qual capacidade você gostaria de desenvolver no próximo ano?",o:[
  ["Pensar com mais clareza e autonomia","K"],["Ampliar meu conhecimento filosófico","S"],["Compreender melhor o mundo","P"],["Tomar decisões mais conscientes","E"],["Criar uma rotina de leitura e estudos","A"]]},
 {k:"Sua relação com a Filosofia",q:"Qual frase descreve melhor a sua relação com a Filosofia hoje?",o:[
  ["Nunca estudei, mas tenho muita curiosidade",""],["Estudei na escola e quero retomar",""],["Leio e estudo por conta própria",""],["Estudo ou trabalho com Filosofia",""]]},
 {k:"Sócrates · Questionar",q:"Quando foi a última vez que você mudou de opinião sobre algo importante?",o:[
  ["Recentemente: gosto de rever minhas certezas","D"],["Faz tempo: costumo confiar no que já sei","S"],["Não lembro, nunca parei para pensar nisso","S"],["Mudo com frequência, às vezes sem saber bem por quê","D"]]},
 {k:"Descartes · Fundamentos",q:"Diante de uma notícia ou opinião que viraliza, o que você costuma fazer?",o:[
  ["Acredito se vier de alguém em quem confio","K"],["Procuro entender os fundamentos antes de concordar","D"],["Desconfio, mas não sei bem como avaliar","P"],["Prefiro nem me envolver","E"]]},
 {k:"Platão · Além das aparências",q:"Você sente que vive no piloto automático em algum aspecto da sua vida?",o:[
  ["Sim, quase sempre","P"],["Às vezes, em alguns momentos","A"],["Raramente, tento viver de forma consciente","S"],["Nunca tinha pensado nisso","P"]]},
 {k:"Epicteto · O que depende de você",q:"O que mais costuma tirar a sua tranquilidade no dia a dia?",o:[
  ["Coisas que fogem do meu controle","E"],["A opinião e o julgamento dos outros","K"],["Falta de constância nos meus hábitos","A"],["Dúvidas sobre minhas escolhas e caminhos","D"]]}
];

var TOTAL=Q.length+1, step=0, ans=[], stage=document.getElementById("qzStage"),
    bar=document.getElementById("qzBar"), cnt=document.getElementById("qzCount"), back=document.getElementById("qzBack");
var FOOT='<p class="qz-foot">15 de dezembro · 20h · Online e ao vivo</p>';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function track(ev,data){if(ev==="quiz_start")window.__ev&&__ev("quiz_start");if(ev==="quiz_answer")window.__ev&&__ev("quiz_answer",data.question);if(ev==="Lead")window.__ev&&__ev("lead");if(ev==="click_whatsapp")window.__ev&&__ev("click_whatsapp");try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev},data||{}))}catch(e){}try{if(window.fbq)fbq("trackCustom",ev,data||{})}catch(e){}}
function prog(){bar.style.width=Math.round(step/TOTAL*100)+"%";cnt.textContent=step<Q.length?("Pergunta "+(step+1)+" de "+Q.length):"Último passo";back.hidden=step===0}

function renderQ(){
 var it=Q[step],h='<div class="qz-step"><p class="qz-kicker">'+esc(it.k)+'</p><h2 class="qz-q">'+esc(it.q)+'</h2><div class="qz-opts" role="radiogroup">';
 it.o.forEach(function(o,i){h+='<button type="button" role="radio" aria-checked="'+(ans[step]===i)+'" class="qz-opt'+(ans[step]===i?" is-on":"")+'" data-i="'+i+'"><span class="qz-radio" aria-hidden="true"></span>'+esc(o[0])+'</button>'});
 h+='</div><button type="button" class="qz-btn" id="qzNext"'+(ans[step]==null?" disabled":"")+'>'+(step===0?"Quero participar gratuitamente":(step===Q.length-1?"Ver meu resultado":"Continuar"))+'</button>'+FOOT+'</div>';
 stage.innerHTML=h;prog();
 var lock=false;
 stage.querySelectorAll(".qz-opt").forEach(function(b){b.onclick=function(){
  if(lock)return;ans[step]=+b.dataset.i;
  stage.querySelectorAll(".qz-opt").forEach(function(x){x.classList.remove("is-on");x.setAttribute("aria-checked","false")});
  b.classList.add("is-on");b.setAttribute("aria-checked","true");document.getElementById("qzNext").disabled=false;
  lock=true;setTimeout(next,380);
 }});
 document.getElementById("qzNext").onclick=next;
}
function next(){if(ans[step]==null)return;if(step===0)track("quiz_start");track("quiz_answer",{question:step+1});step++;step<Q.length?renderQ():renderForm();scrollCard()}
function scrollCard(){var c=document.querySelector("#qz .qz-card");if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView({behavior:"smooth",block:"start"})}
back.onclick=function(){if(step>0){step--;renderQ()}};

function renderForm(){
 stage.innerHTML='<form class="qz-step" id="qzForm" novalidate><p class="qz-kicker">Seu resultado está pronto</p><h2 class="qz-q">Para onde enviamos o link da Masterclass?</h2>'+
 '<label class="qz-field"><span>Seu nome</span><input id="fNome" name="nome" autocomplete="given-name" placeholder="Como podemos te chamar?" maxlength="80"></label>'+
 '<label class="qz-field"><span>Seu WhatsApp</span><input id="fWpp" name="whatsapp" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(00) 00000-0000" maxlength="16"></label>'+
 '<p class="qz-err" id="fErr" role="alert"></p>'+
 '<button type="submit" class="qz-btn">Ver meu resultado</button>'+
 '<p class="qz-lgpd">Seus dados estão seguros e serão usados apenas para enviar informações sobre a Masterclass.</p>'+FOOT+'</form>';
 prog();
 var w=document.getElementById("fWpp");
 w.oninput=function(){var d=w.value.replace(/\D/g,"").slice(0,11),r=d;if(d.length>2)r="("+d.slice(0,2)+") "+d.slice(2);if(d.length>7)r="("+d.slice(0,2)+") "+d.slice(2,d.length-4)+"-"+d.slice(-4);w.value=r};
 document.getElementById("qzForm").onsubmit=function(e){
  e.preventDefault();var n=document.getElementById("fNome"),err=document.getElementById("fErr"),nm=n.value.trim(),wd=w.value.replace(/\D/g,"");
  n.classList.toggle("is-err",nm.length<2);w.classList.toggle("is-err",wd.length<10);
  if(nm.length<2){err.textContent="Digite seu nome.";n.focus();return}
  if(wd.length<10){err.textContent="Digite um WhatsApp válido com DDD.";w.focus();return}
  finish(nm,wd);
 };
}

function compute(){var sc={S:0,D:0,P:0,K:0,A:0,E:0};ans.forEach(function(a,i){var k=Q[i].o[a][1];if(k)sc[k]+=(i===0?1.5:1)});
 var best="K",m=-1;["K","S","P","D","A","E"].forEach(function(k){if(sc[k]>m){m=sc[k];best=k}});return best}

function utms(){var o={},p=new URLSearchParams(location.search);["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid","gclid"].forEach(function(k){if(p.get(k))o[k]=p.get(k)});return o}

function finish(nome,wpp){
 var r=compute(),resp=Q.map(function(it,i){return{pergunta:it.q,resposta:it.o[ans[i]][0]}});
 try{fetch(SB_URL,{method:"POST",keepalive:true,headers:{"apikey":SB_KEY,"Authorization":"Bearer "+SB_KEY,"Content-Type":"application/json","Prefer":"return=minimal"},
  body:JSON.stringify({session_id:SID,nome:nome,whatsapp:wpp,respostas:resp,resultado:P[r].nome,utm:utms(),referrer:document.referrer||null,user_agent:navigator.userAgent.slice(0,300)})}).catch(function(){})}catch(e){}
 track("Lead",{resultado:P[r].nome});
 step=TOTAL;prog();
 stage.innerHTML='<div class="qz-loading qz-step"><div class="qz-spin"></div><p>Analisando suas respostas...</p></div>';
 setTimeout(function(){showResult(nome,r)},1600);
}

var vslCarregada=false;
function carregarVSL(){if(vslCarregada)return;vslCarregada=true;
 var s=document.createElement("script");s.src="https://scripts.converteai.net/16f756fb-79a8-443d-b5ae-8a53e19b6f13/players/6b0f8b2997890611dc007362/v4/player.js";s.async=true;document.head.appendChild(s);}
window.carregarVSL=carregarVSL;
function showResult(nome,r){
 var p=P[r],first=nome.split(" ")[0];first=first.charAt(0).toUpperCase()+first.slice(1);
 document.getElementById("rsImg").src=IMG+p.img;document.getElementById("rsImg").alt="Retrato de "+p.nome;
 document.getElementById("rsTag").textContent=p.nome;
 document.getElementById("rsTitle").innerHTML=esc(first)+", seu guia para 2027 é <span>"+esc(p.nome)+"</span>.";
 document.getElementById("rsQuote").textContent="“"+p.lic+"”";
 document.getElementById("rsText").innerHTML=esc(p.txt)+" <strong>Na Masterclass, o Prof. Danilo Drumond explica esse ensinamento ao vivo, junto com as lições de outros cinco grandes filósofos.</strong>";
 document.getElementById("qz").hidden=true;
 document.getElementById("rs").hidden=false;document.body.classList.remove("qz-on");carregarVSL();setTimeout(function(){window.dispatchEvent(new Event("scroll"));window.dispatchEvent(new Event("resize"))},50);
 window.scrollTo(0,0);track("quiz_result",{resultado:p.nome});
}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="chat.whatsapp.com"]');if(a)track("click_whatsapp")});
window.__ev=ev;ev("visita");
renderQ();
})();
