(() => {
"use strict";
const products=[
 {id:"carro",cat:"casa",name:"Carro limpo, sem improviso",subtitle:"Cuidados básicos com pintura, rodas e interior, com uma sequência de lavagem consciente.",price:49.90,emoji:"🚗",tone:"#bce0d2",tag:"CUIDADOS COM O CARRO",features:["Pré-lavagem","Checklist","Materiais"],subject:"Antes de encostar na pintura",illustration:"🫧",steps:[
 ["Observe o estado da superfície","Procure poeira grossa, areia ou partículas abrasivas. Se houver contaminação intensa, procure orientação profissional."],
 ["Escolha materiais adequados","Prefira produtos próprios para automóveis, seguindo diluição e compatibilidade indicadas pelo fabricante."],
 ["Reduza a sujeira antes do contato","Uma pré-lavagem adequada diminui o atrito. Não esfregue poeira seca com pano."]
 ],quiz:{question:"O carro está coberto por poeira e areia. O que é mais prudente antes de passar uma luva?",options:["Esfregar com pano seco para ganhar tempo","Realizar uma etapa de remoção inicial da sujeira, sem abrasão","Aplicar qualquer detergente concentrado diretamente"],correct:1,feedback:"A redução prévia de partículas minimiza o atrito. Sempre avalie o material e as orientações dos produtos."},modules:["Identificar sujeiras, superfícies e riscos","Materiais, rótulos e diluições","Pré-lavagem e ordem das etapas","Rodas e áreas mais sujas sem contaminação cruzada","Limpeza interna por tipo de superfície","Secagem, inspeção e manutenção"]},
 {id:"fps",cat:"digital",name:"FPS sem achismo",subtitle:"Entenda gargalos de desempenho no PC e aprenda a testar mudanças de forma organizada.",price:49.90,emoji:"🎮",tone:"#d5d0ff",tag:"OTIMIZAÇÃO DE PC",features:["Diagnóstico","Benchmark","Checklist"],subject:"O que significa FPS instável?",illustration:"📊",steps:[
 ["Crie uma linha de base","Registre FPS, quedas, temperatura e condições do teste antes de alterar qualquer coisa."],
 ["Mude apenas uma variável","Altere uma configuração por vez para saber se a melhoria foi causada por ela."],
 ["Compare em condições semelhantes","Use o mesmo mapa, cenário e resolução. Guarde os números para reverter mudanças ruins."]
 ],quiz:{question:"Você mudou cinco opções de uma vez e ganhou 8 FPS. Qual é o problema do teste?",options:["É impossível ter ganho real de FPS","Não dá para saber qual mudança ajudou","É obrigatório reinstalar o Windows"],correct:1,feedback:"Sem isolar variáveis, você não consegue atribuir o ganho a uma configuração específica."},modules:["FPS médio, 1% low e frametime","Coleta de dados sem ferramentas pagas","CPU, GPU, RAM e armazenamento","Configurações gráficas e latência","Testes A/B sem prometer FPS milagroso","Plano de manutenção e registro"]},
 {id:"excel",cat:"digital",name:"Excel que resolve",subtitle:"Aprenda funções úteis resolvendo situações simples, não decorando fórmulas.",price:49.90,emoji:"📈",tone:"#c4e6a0",tag:"EXCEL PRÁTICO",features:["Exercícios","Planilhas","Feedback"],subject:"Uma soma condicional de verdade",illustration:"▦",steps:[
 ["Entenda o problema","Uma loja quer somar apenas os pedidos marcados como 'Pago'."],
 ["Defina critério e valores","Critério: status do pedido. Intervalo de soma: valores cobrados."],
 ["Confira com um exemplo","A soma precisa ignorar pedidos pendentes. Verifique os dados antes de confiar no resultado."]
 ],quiz:{question:"Qual função do Excel em português soma valores que atendem a um critério?",options:["SOMASE","CONT.SE","MÉDIA"],correct:0,feedback:"SOMASE(intervalo; critério; [intervalo_soma]) soma valores conforme um critério. A sintaxe pode variar conforme a versão/idioma."},modules:["Organização da planilha","SOMA e SOMASE","SE e condições","PROCX e pesquisas de dados","Tabelas dinâmicas: quando usar","Validação, rastreabilidade e exercícios"]},
 {id:"guarda",cat:"casa",name:"Guarda-roupa em ordem",subtitle:"Um método visual para organizar espaços pequenos e manter cada peça fácil de encontrar.",price:29.90,emoji:"👕",tone:"#f2d5c9",tag:"ORGANIZAÇÃO DE GUARDA-ROUPA",features:["Antes e depois","Método por zonas","Checklist"],subject:"Onde cada roupa deve ficar?",illustration:"🧺",steps:[
 ["Separe por frequência de uso","Peças diárias devem ficar mais acessíveis; itens ocasionais podem ocupar áreas altas."],
 ["Agrupe categorias","Camisetas com camisetas, roupa íntima com roupa íntima. Evite criar categorias difíceis de manter."],
 ["Respeite o espaço real","Meça prateleiras antes de comprar caixas. Deixe circulação de ar e preserve tecidos delicados."]
 ],quiz:{question:"Você usa camisetas todos os dias e casacos pesados duas vezes ao ano. Qual arranjo faz mais sentido?",options:["Casacos na altura dos olhos e camisetas no alto","Tudo misturado para aproveitar o espaço","Camisetas ao alcance, casacos em zona menos acessível"],correct:2,feedback:"Agrupar por frequência torna a rotina mais simples. O melhor sistema é aquele que você consegue manter."},modules:["Diagnóstico do espaço em 15 minutos","Triagem sem compras impulsivas","Categorias e frequência de uso","Dobras, cabides e peças delicadas","Espaços pequenos: prateleiras e gavetas","Rotina semanal de manutenção"]},
 {id:"tenis",cat:"casa",name:"Tênis limpo, material preservado",subtitle:"Aprenda a identificar o material e escolher cuidados sem arriscar danificar o calçado.",price:29.90,emoji:"👟",tone:"#f5e3b5",tag:"LIMPEZA DE TÊNIS",features:["Materiais","Cuidados","Erros comuns"],subject:"Primeiro descubra o material",illustration:"🔍",steps:[
 ["Leia a etiqueta e as instruções","Nem todo tênis aceita água, escova ou detergente. O fabricante deve orientar a limpeza."],
 ["Teste em área discreta","Antes de qualquer produto, faça um teste suave em região pouco visível quando apropriado."],
 ["Evite agressões comuns","Não use alvejante ou calor intenso sem indicação do fabricante; couro e camurça exigem cuidado específico."]
 ],quiz:{question:"Você não sabe se seu tênis é de camurça ou tecido sintético. O melhor primeiro passo é:",options:["Mergulhar em água quente","Identificar o material e consultar as orientações do fabricante","Usar uma escova dura"],correct:1,feedback:"O tratamento depende do material. Uma técnica adequada para tecido pode danificar camurça ou couro."},modules:["Materiais e leitura de etiquetas","Ferramentas adequadas para cada superfície","Limpeza leve e manutenção","Solado e cadarços","Secagem segura e armazenamento","O que não fazer: manchas e deformações"]}
];
const cards=document.getElementById("cards"),modal=document.getElementById("modal"),demo=document.getElementById("demo");
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function render(filter="todos"){
 cards.innerHTML=products.filter(p=>filter==="todos"||p.cat===filter).map(p=>
 '<article class="product"><div class="product-cover" style="--tone:'+p.tone+'"><span class="cover-label">'+p.tag+'</span><span class="cover-emoji" aria-hidden="true">'+p.emoji+'</span></div><div class="product-body"><h3>'+p.name+'</h3><p>'+p.subtitle+'</p><div class="tags">'+p.features.map(x=>"<span>"+x+"</span>").join("")+'</div><div class="product-foot"><div class="price">'+money(p.price)+'<small>Preço proposto · acesso a definir</small></div><button type="button" class="open-demo" data-open="'+p.id+'" aria-label="Experimentar guia '+p.name+'">Testar prévia ↗</button></div></div></article>').join("");
}
function buyLink(p){ const url=window.GUIA_CHECKOUT&&window.GUIA_CHECKOUT[p.id];return typeof url==="string"&&/^https:\/\/[a-zA-Z0-9.-]+(?:\/|$)/.test(url)?url:null;}
function extraTool(p){
 if(p.id==="excel")return '<div class="tool-line"><label for="amount">Simulador de pedidos pagos: valor A (pago) + valor B (pendente) + valor C (pago)</label><input inputmode="decimal" type="number" id="amount" min="0" max="999999" value="120"></div><p class="tool-answer" id="tool-result">Total de pedidos pagos: R$ 200,00 (120 + 80). O pedido pendente de R$ 55,00 não entra.</p>';
 if(p.id==="fps")return '<div class="tool-line"><label for="baseline">Simule um teste de FPS: valor antes</label><input type="number" id="baseline" min="1" max="1000" value="125"><label for="after">Valor depois, mesmo cenário</label><input type="number" id="after" min="1" max="1000" value="130"></div><p class="tool-answer" id="tool-result">Variação: +4,0%. Uma medição não basta para concluir melhora.</p>';
 if(p.id==="guarda")return '<div class="tool-line"><label for="count">Quantas categorias de roupa você usa semanalmente?</label><input type="range" id="count" min="2" max="12" value="5"><p class="tool-answer" id="tool-result">5 categorias: comece reservando áreas acessíveis para as mais frequentes.</p></div>';
 return "";
}
function open(p){
 const link=buyLink(p);
 demo.innerHTML='<div class="demo-top"><span class="demo-kicker">PRÉVIA GRATUITA · '+p.tag+'</span><h2 id="modal-title">'+p.name+'</h2><p>'+p.subtitle+'</p></div>'+
 '<div class="lesson-layout"><div class="lesson-visual"><small>EXEMPLO DE AULA INTERATIVA</small><div class="huge-icon" aria-hidden="true">'+p.illustration+'</div><strong>'+p.subject+'</strong></div><div class="lesson-steps">'+p.steps.map((s,i)=>'<div class="step"><b>'+(i+1)+'. '+s[0]+'</b><p>'+s[1]+'</p></div>').join("")+'</div></div>'+
 '<section class="activity"><h3>Teste seu entendimento</h3><p>'+p.quiz.question+'</p><div class="options">'+p.quiz.options.map((x,i)=>'<button type="button" class="opt" data-answer="'+i+'">'+escapeHtml(x)+'</button>').join("")+'</div><p class="feedback" id="feedback" role="status" aria-live="polite"></p>'+extraTool(p)+'</section>'+
 '<section class="demo-modules"><h3>Roteiro proposto do guia completo</h3><ol>'+p.modules.map(x=>'<li>'+x+'</li>').join("")+'</ol></section>'+
 '<div class="demo-bottom"><p>Esta é uma prévia funcional, não o conteúdo premium completo. Nenhum pagamento é solicitado aqui.</p>'+(link?'<a class="buy-ready" rel="noopener noreferrer" target="_blank" href="'+escapeHtml(link)+'">Ver oferta e condições ↗</a>':'<button type="button" disabled class="buy-disabled">Vendas ainda não abertas</button>')+'</div><p class="notice">As simulações são educativas e não demonstram resultados físicos reais.</p>';
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";document.querySelector(".close").focus();
 demo.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>{
  const picked=Number(b.dataset.answer),right=p.quiz.correct;
  demo.querySelectorAll("[data-answer]").forEach(x=>{x.disabled=true;x.classList.toggle("correct",Number(x.dataset.answer)===right);x.classList.toggle("wrong",Number(x.dataset.answer)===picked&&picked!==right);});
  document.getElementById("feedback").textContent=(picked===right?"✓ Correto. ":"✕ Quase. ")+p.quiz.feedback;
 }));
 const amount=document.getElementById("amount");if(amount){amount.addEventListener("input",()=>{const v=Math.max(0,Number(amount.value)||0);document.getElementById("tool-result").textContent="Total de pedidos pagos: "+money(v+80)+" ("+money(v)+" + R$ 80,00). Pedido pendente de R$ 55,00 fica fora.";});}
 const baseline=document.getElementById("baseline"),after=document.getElementById("after");if(baseline&&after){const calc=()=>{const a=Number(baseline.value),b=Number(after.value);document.getElementById("tool-result").textContent=a>0&&b>0?"Variação: "+(((b-a)/a)*100).toLocaleString("pt-BR",{maximumFractionDigits:1})+"%. Repita medições no mesmo cenário.":"Informe valores acima de zero.";};baseline.addEventListener("input",calc);after.addEventListener("input",calc);}
 const count=document.getElementById("count");if(count)count.addEventListener("input",()=>{document.getElementById("tool-result").textContent=count.value+" categorias: deixe as peças usadas frequentemente em áreas mais acessíveis.";});
}
function close(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}render();
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("on",x===b));render(b.dataset.filter);}));
cards.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b){const p=products.find(x=>x.id===b.dataset.open);if(p)open(p);}});
modal.addEventListener("click",e=>{if(e.target.closest("[data-close]"))close();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))close();});
})();