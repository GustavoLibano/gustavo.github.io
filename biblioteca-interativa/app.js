import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const catalog={
  guarda:{title:"Guarda-roupa em Ordem",icon:"👕",desc:"Organização por frequência, dobras e manutenção"},
  carro:{title:"Carro limpo, sem improviso",icon:"🚗",desc:"Cuidados de limpeza e conservação"},
  fps:{title:"FPS sem achismo",icon:"🎮",desc:"Medição e otimização consciente"},
  excel:{title:"Excel que resolve",icon:"📈",desc:"Planilhas práticas com exercícios"},
  tenis:{title:"Tênis limpo, material preservado",icon:"👟",desc:"Cuidados por material"},
  natal:{title:"Ceia de Natal sem pânico",icon:"🎄",desc:"Receitas, porções e planejamento"},
  ia:{title:"IA na prática: prepare-se para 2027",icon:"✨",desc:"Prompts, validação e fluxos"}
};
const $=id=>document.getElementById(id);
let config={};
let ready=false;
let client, lastSession, refreshLock=false;
const show=(id,on)=>$(id).classList.toggle("hidden",!on);
function clean(s){return String(s==null?"":s);}
function el(tag,cls,content){const node=document.createElement(tag);if(cls)node.className=cls;if(content!==undefined)node.textContent=clean(content);return node;}
async function load(){
 // Buscar configurações PÚBLICAS somente em tempo de execução (nunca no build).
 try{
   const response=await fetch("/api/public-config",{cache:"no-store"});
   if(response.ok){
     const data=await response.json();
     config={url:String(data.url||""),publishableKey:String(data.publishableKey||"")};
     ready=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(config.url)
       && /^(sb_publishable_|eyJ)/.test(config.publishableKey);
   }
 }catch(error){console.warn("Falha ao carregar configuração pública",error);}
 if(!ready){show("setup",true);return;}
 client=createClient(config.url,config.publishableKey,{auth:{detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
 const {data:{session},error}=await client.auth.getSession();
 if(error) console.warn("Falha ao restaurar sessão",error.message);
 await render(session);
 client.auth.onAuthStateChange((_event,session)=>{
   queueMicrotask(()=>{void render(session);});
 });
}
async function render(session){
 lastSession=session;
 const signed=!!session?.user;
 show("setup",false);show("login",!signed);show("library",signed);show("logout",signed);
 if(!signed){$("login-result").textContent="";return;}
 $("account-email").textContent=clean(session.user.email);
 await refresh();
}
async function refresh(){
 if(!client || !lastSession?.user || refreshLock)return;
 refreshLock=true;
 const parent=$("my-products");parent.replaceChildren(el("p","quiet","Conferindo os guias que você possui..."));
 try{
   const {data,error}=await client.from("entitlements").select("product_slug").eq("status","active");
   if(error)throw error;
   const ids=[...new Set((data||[]).map(x=>x.product_slug))];
   parent.replaceChildren();
   if(!ids.length){
     const empty=el("div","empty");
     empty.append(el("strong",null,"Nenhuma compra liberada para este e-mail."),el("p",null,"Se você acabou de pagar, aguarde a confirmação, clique em Atualizar biblioteca e confira se usou o mesmo e-mail do checkout."));
     parent.append(empty);
   }
   for(const id of ids){
     if(!catalog[id])continue;
     const card=el("article","product");
     card.append(el("div","symbol",catalog[id].icon),el("h3",null,catalog[id].title),el("p",null,catalog[id].desc));
     const btn=el("button",null,"Abrir meu guia ↗");btn.type="button";btn.addEventListener("click",()=>{void openGuide(id);});
     card.append(btn);parent.append(card);
   }
 }catch(error){
   parent.replaceChildren(el("div","empty","Não foi possível consultar o acesso. Confira a conexão e tente novamente."));
   console.error(error);
 }finally{refreshLock=false;}
}
async function openGuide(id){
 const host=$("lesson-view");host.classList.remove("hidden");host.replaceChildren(el("p","quiet","Carregando aulas autorizadas..."));
 try {
   // RLS no Supabase: sem uma compra ativa NENHUMA aula paga retorna dados.
   const {data,error}=await client.from("guide_lessons")
      .select("position,title,content_json").eq("product_slug",id).eq("published",true).order("position");
   if(error)throw error;
   host.replaceChildren(el("h2",null,catalog[id]?.title||"Meu guia"));
   if(!data?.length){
     host.append(el("p","quiet","Ainda não há aulas publicadas neste guia. Se o produto foi vendido, fale com o suporte informado na compra."));
   }else for(const lesson of data){
     const box=el("article","lesson");
     box.append(el("h3",null,"Aula "+lesson.position+" · "+lesson.title));
     const body=lesson.content_json||{};
     if(body.text)box.append(el("p",null,body.text));
     if(Array.isArray(body.steps)){
       const list=el("ol");for(const s of body.steps)list.append(el("li",null,s));
       box.append(list);
     }
     if(body.tip)box.append(el("p","quiet","Dica: "+body.tip));
     host.append(box);
   }
   host.scrollIntoView({behavior:"smooth",block:"start"});
 }catch(error){
   host.replaceChildren(el("p","quiet","Não foi possível carregar as aulas. Verifique sua conexão e tente novamente."));console.error(error);
 }
}
$("login-form").addEventListener("submit",async e=>{
 e.preventDefault();
 if(!client)return;
 const email=$("email").value.trim().toLowerCase();
 const btn=e.currentTarget.querySelector("button");btn.disabled=true;
 $("login-result").textContent="Enviando link seguro...";
 try{
  const {error}=await client.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+"/",shouldCreateUser:true}});
  if(error)throw error;
  $("login-result").textContent="Se o endereço estiver correto, você receberá um e-mail para entrar. Veja também spam e promoções.";
 }catch(error){$("login-result").textContent="Não foi possível enviar agora. Tente novamente mais tarde.";console.error(error);}
 finally{btn.disabled=false;}
});
$("refresh").addEventListener("click",()=>{void refresh();});
$("logout").addEventListener("click",async()=>{if(client)await client.auth.signOut();});
void load();