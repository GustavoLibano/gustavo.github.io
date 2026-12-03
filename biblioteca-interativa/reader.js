/* Biblioteca Aprenda Fazendo. Conteúdo premium não deve existir aqui.
   O leitor recebe capítulos exclusivamente via Supabase RLS. */
const dom=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=String(text);return x;};
const safeSet=(key,val)=>{try{localStorage.setItem(key,val)}catch{}};
const safeGet=(key)=>{try{return localStorage.getItem(key)}catch{return null}};
const draw={
  wardrobe:'<svg viewBox="0 0 640 310" role="img" aria-label="Armário organizado por frequência de uso"><rect x="96" y="21" width="448" height="272" rx="12" fill="#decdb1"/><rect x="109" y="34" width="200" height="245" rx="4" fill="#f6f0e6"/><rect x="320" y="34" width="210" height="75" rx="4" fill="#f6f0e6"/><rect x="320" y="120" width="210" height="75" rx="4" fill="#f6f0e6"/><rect x="320" y="206" width="210" height="73" rx="4" fill="#f6f0e6"/><path d="M130 70H290" stroke="#927d62" stroke-width="5"/><path d="M145 86l19-9 20 9 8 117h-55z" fill="#b6cabf"/><path d="M206 86l19-9 20 9 8 117h-55z" fill="#d3aaa0"/><path d="M267 86l13-9 10 9 6 117h-35z" fill="#8fa69b"/><rect x="338" y="55" width="54" height="31" rx="5" fill="#c3d3c4"/><rect x="401" y="55" width="55" height="31" rx="5" fill="#e3bda2"/><rect x="464" y="55" width="48" height="31" rx="5" fill="#b8c9d1"/><rect x="338" y="143" width="80" height="32" rx="5" fill="#dbbfaa"/><rect x="429" y="143" width="83" height="32" rx="5" fill="#a9c0af"/><rect x="338" y="224" width="174" height="36" rx="5" fill="#bfc9b8"/><g fill="#3b5f4d" font-size="12" font-weight="800" text-anchor="middle"><text x="208" y="244">USO FREQUENTE</text><text x="425" y="50">OCASIONAL</text><text x="425" y="137">DOBRADOS</text><text x="425" y="219">ACESSÓRIOS</text></g></svg>',
  sorting:'<svg viewBox="0 0 640 310" role="img" aria-label="Quatro destinos possíveis para as roupas"><rect x="48" y="36" width="262" height="104" rx="17" fill="#c6d9c6"/><rect x="331" y="36" width="262" height="104" rx="17" fill="#e8d6b9"/><rect x="48" y="161" width="262" height="104" rx="17" fill="#d6dfd0"/><rect x="331" y="161" width="262" height="104" rx="17" fill="#ecc9c0"/><g fill="#315440" font-size="21" font-weight="800" text-anchor="middle"><text x="179" y="94">FICAR</text><text x="462" y="94">GUARDAR</text><text x="179" y="220">CONSERTAR</text><text x="462" y="220">SAIR</text></g><g fill="#42654e" font-size="13" text-anchor="middle"><text x="179" y="118">cabe e você usa</text><text x="462" y="118">sazonal e útil</text><text x="179" y="244">ajuste simples</text><text x="462" y="244">doação ou reciclagem</text></g></svg>',
  zones:'<svg viewBox="0 0 640 310" role="img" aria-label="Zonas de alcance do guarda-roupa"><rect x="146" y="20" width="350" height="270" rx="18" fill="#eadbc5"/><rect x="158" y="32" width="326" height="70" rx="8" fill="#d9e1d7"/><rect x="158" y="111" width="326" height="110" rx="8" fill="#b8d6c1"/><rect x="158" y="230" width="326" height="48" rx="8" fill="#ddc0a6"/><g fill="#2f5b43" text-anchor="middle" font-weight="800"><text x="321" y="64" font-size="19">ZONA ALTA</text><text x="321" y="87" font-size="13">uso ocasional</text><text x="321" y="160" font-size="23">NA ALTURA DOS OLHOS</text><text x="321" y="188" font-size="16">o que você mais usa</text><text x="321" y="260" font-size="16">ZONA BAIXA · PESADOS</text></g></svg>',
  folding:'<svg viewBox="0 0 640 310" role="img" aria-label="Etapas esquemáticas de dobra: estender, dobrar, guardar"><g stroke="#91a599" stroke-width="3" stroke-linejoin="round"><path d="M53 91l42-22 31 22h34l29 40-29 21v118H80V152l-29-21z" fill="#e6c4af"/><path d="M257 107l33-19 28 19h29l26 35-26 18v103H257V160l-25-18z" fill="#c4d7c9"/><rect x="463" y="152" width="126" height="93" rx="11" fill="#d7b89d"/></g><path d="M208 163h35l-11-11m11 11-11 11M391 163h51l-11-11m11 11-11 11" stroke="#3c765b" stroke-width="4" fill="none"/><g fill="#2f5a43" font-size="17" font-weight="800" text-anchor="middle"><text x="119" y="293">ESTENDER</text><text x="303" y="293">DOBRAR</text><text x="526" y="293">GUARDAR</text></g></svg>',
  small:'<svg viewBox="0 0 640 310" role="img" aria-label="Gaveta dividida em áreas para peças diferentes"><rect x="72" y="25" width="496" height="266" rx="19" fill="#dec9af"/><rect x="86" y="39" width="228" height="233" rx="7" fill="#f8f1e8"/><rect x="326" y="39" width="229" height="111" rx="7" fill="#f8f1e8"/><rect x="326" y="161" width="229" height="111" rx="7" fill="#f8f1e8"/><rect x="100" y="52" width="200" height="66" rx="7" fill="#a5c5b3"/><rect x="100" y="130" width="95" height="128" rx="7" fill="#edc9b8"/><rect x="205" y="130" width="95" height="128" rx="7" fill="#d4dfc6"/><rect x="339" y="53" width="203" height="85" rx="7" fill="#e6d0b2"/><rect x="339" y="174" width="96" height="84" rx="7" fill="#b6cfbe"/><rect x="445" y="174" width="97" height="84" rx="7" fill="#bac6cd"/><g fill="#2a5540" font-size="13" font-weight="800" text-anchor="middle"><text x="199" y="91">CAMISETAS</text><text x="149" y="198">MEIAS</text><text x="252" y="198">ÍNTIMAS</text><text x="439" y="100">ROUPA DE CAMA</text><text x="385" y="219">BOLSAS</text><text x="493" y="219">EXTRAS</text></g></svg>',
  routine:'<svg viewBox="0 0 640 310" role="img" aria-label="Rotina de manutenção diária, semanal e sazonal"><rect x="104" y="22" width="432" height="266" rx="22" fill="#f7f1e7" stroke="#d2bda1" stroke-width="6"/><rect x="125" y="92" width="112" height="81" rx="10" fill="#bbd9c6"/><rect x="264" y="92" width="112" height="81" rx="10" fill="#dce1d4"/><rect x="403" y="92" width="112" height="81" rx="10" fill="#ead0b9"/><rect x="125" y="192" width="390" height="56" rx="8" fill="#f0e5d3"/><g text-anchor="middle" font-weight="800" fill="#305a43"><text x="320" y="65" font-size="24">MANTER É MAIS FÁCIL</text><text x="181" y="137" font-size="16">TODO DIA</text><text x="320" y="137" font-size="16">SEMANA</text><text x="459" y="137" font-size="16">ESTAÇÃO</text><text x="320" y="224" font-size="18">UM LUGAR PARA CADA PEÇA</text></g></svg>'
};
function block(b){
  const type=b?.type;let n;
  if(type==="heading")return dom("h2","guide-subheading",b.text);
  if(type==="paragraph")return dom("p","guide-paragraph",b.text);
  if(type==="lead")return dom("p","guide-lead",b.text);
  if(type==="figure"){
   n=dom("figure","guide-figure");const v=dom("div","guide-figure-art");
   v.innerHTML=draw[b.visual]||draw.wardrobe;n.append(v);
   if(b.caption)n.append(dom("figcaption",null,b.caption));return n;
  }
  if(type==="note"||type==="warning"){
   n=dom("aside","guide-note"+(type==="warning"?" warn":""));
   n.append(dom("span","guide-note-kicker",type==="warning"?"ATENÇÃO":b.label||"DICA PRÁTICA"));
   if(b.title)n.append(dom("h3",null,b.title));
   n.append(dom("p",null,b.text));return n;
  }
  if(type==="list"){
   n=dom("div","guide-list");
   if(b.title)n.append(dom("h3",null,b.title));
   const ol=dom(b.ordered?"ol":"ul");
   for(const item of b.items||[]){
    const li=dom("li");
    if(typeof item==="string")li.textContent=item;
    else {if(item.title)li.append(dom("strong",null,item.title));if(item.text)li.append(dom("p",null,item.text));}
    ol.append(li);
   }
   n.append(ol);return n;
  }
  if(type==="columns"){
   n=dom("div","guide-columns");
   for(const item of b.items||[]){
    const col=dom("div","guide-column");
    if(item.label)col.append(dom("span","guide-column-label",item.label));
    col.append(dom("h3",null,item.title),dom("p",null,item.text));n.append(col);
   }
   return n;
  }
  if(type==="quote")return dom("blockquote","guide-quote",b.text);
  return null;
}
export async function showGuideReader({client,slug,product,user,onExit}){
 const host=document.getElementById("reader");
 host.replaceChildren(dom("div","reader-loading","Abrindo seu guia..."));
 host.classList.remove("hidden");document.body.classList.add("reading");
 const key="aprenda-reader-"+user.id+"-"+slug;
 const close=()=>{document.body.classList.remove("reading");host.replaceChildren();onExit();document.title="Biblioteca | Aprenda Fazendo";scrollTo({top:0,behavior:"instant"});};
 let lessons;
 try{
  const {data,error}=await client.from("guide_lessons").select("position,title,content_json").eq("product_slug",slug).eq("published",true).order("position");
  if(error)throw error;lessons=data||[];
 }catch(err){
  const box=dom("section","reader-unavailable");box.append(dom("h2",null,"Não foi possível abrir o guia"),dom("p",null,"Tente novamente após verificar sua conexão."));
  const btn=dom("button","reader-button","Voltar à biblioteca");btn.onclick=close;box.append(btn);host.replaceChildren(box);return;
 }
 if(!lessons.length){
  const box=dom("section","reader-unavailable");box.append(dom("h2",null,"Este guia ainda não tem capítulos publicados"),dom("p",null,"Entre em contato com o suporte informado na sua compra."));
  const btn=dom("button","reader-button","Voltar à biblioteca");btn.onclick=close;box.append(btn);host.replaceChildren(box);return;
 }
 let index=Math.min(lessons.length-1,Math.max(0,Number(safeGet(key))||0));
 const shell=dom("div","reader-shell");
 const sidebar=dom("aside","reader-sidebar");
 const main=dom("main","reader-main");shell.append(sidebar,main);host.replaceChildren(shell);
 const jump=i=>{index=Math.max(0,Math.min(lessons.length-1,i));safeSet(key,index);paint();scrollTo({top:0,behavior:"instant"});};
 function paint(){
  sidebar.replaceChildren();
  sidebar.append(dom("span","reader-brand","aprenda fazendo"));
  const exit=dom("button","reader-exit","← Minha biblioteca");exit.onclick=close;sidebar.append(exit);
  sidebar.append(dom("span","reader-kicker","GUIA DIGITAL"),dom("h2","reader-side-title",product.title));
  const menu=dom("nav","reader-menu");menu.setAttribute("aria-label","Capítulos");
  lessons.forEach((l,i)=>{const item=dom("button","reader-item"+(index===i?" selected":""),String(i+1).padStart(2,"0")+"  "+l.title);item.type="button";if(index===i)item.setAttribute("aria-current","step");item.onclick=()=>jump(i);menu.append(item);});
  sidebar.append(menu);
  const progress=dom("div","reader-progress");progress.append(dom("span",null,"PROGRESSO DA LEITURA"),dom("strong",null,(index+1)+" / "+lessons.length));
  const track=dom("div","reader-track"),fill=dom("div","reader-fill");fill.style.width=((index+1)/lessons.length*100)+"%";track.append(fill);progress.append(track);sidebar.append(progress);
  main.replaceChildren();
  const l=lessons[index],data=l.content_json||{};
  const article=dom("article","reader-article");
  article.append(dom("span","reader-section","CAPÍTULO "+String(index+1).padStart(2,"0")+" / "+String(lessons.length).padStart(2,"0")));
  article.append(dom("h1","reader-title",l.title));
  article.append(dom("p","reader-subtitle",data.subtitle||"Prático e direto ao ponto."));
  article.append(dom("div","reader-meta",(data.duration||"Leitura orientada")+"  •  Guia ilustrado"));
  const hero=dom("div","reader-illustration");hero.innerHTML=draw[data.cover]||draw.wardrobe;article.append(hero);
  const content=dom("div","guide-copy");for(const item of data.blocks||[]){const node=block(item);if(node)content.append(node);}article.append(content);
  const bottom=dom("div","reader-bottom");
  bottom.append(dom("span","reader-bottom-kicker","FIM DO CAPÍTULO "+String(index+1).padStart(2,"0")));
  bottom.append(dom("h2",null,index===lessons.length-1?"Seu guia está completo.":"Continue quando quiser."));
  bottom.append(dom("p",null,index===lessons.length-1?"Você pode consultar qualquer capítulo sempre que precisar.":"A leitura continua no seu ritmo. Não há exercícios ou tarefas obrigatórias."));
  const actions=dom("div","reader-actions");
  const prev=dom("button","reader-button secondary",index===0?"← Biblioteca":"← Capítulo anterior");prev.onclick=index===0?close:()=>jump(index-1);
  const next=dom("button","reader-button",index===lessons.length-1?"Voltar ao início ↗":"Próximo capítulo →");next.onclick=()=>jump(index===lessons.length-1?0:index+1);
  actions.append(prev,next);bottom.append(actions);article.append(bottom);main.append(article);
  document.title=l.title+" | Aprenda Fazendo";
 }
 paint();scrollTo({top:0,behavior:"instant"});
}