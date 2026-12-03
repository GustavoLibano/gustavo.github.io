import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const catalog={
  guarda:{title:"Guarda-roupa em Ordem",icon:"👕",desc:"Um guia completo e ilustrado para organizar e manter seu guarda-roupa"},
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
 if(!client||!lastSession?.user)return;
 try{
  const {showGuideReader}=await import("./reader.js");
  await showGuideReader({
   client,slug:id,product:catalog[id],user:lastSession.user,
   onExit:()=>{show("library",true);show("reader",false);}
  });
 }catch(error){
  console.error("Falha ao abrir guia",error);
  const host=$("lesson-view");host.classList.remove("hidden");
  host.replaceChildren(el("p","quiet","Não foi possível abrir o leitor. Atualize a página e tente novamente."));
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