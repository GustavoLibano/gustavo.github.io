import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Webhook Kiwify (área de membros EXTERNA, API de vendas).
 * NUNCA publicar service_role, token ou IDs em código frontend.
 * Configure na Netlify as variáveis de ambiente detalhadas no README.
 */
export const config = { path: "/api/kiwify" };

const productIds = {
  guarda: process.env.KIWIFY_PRODUCT_GUARDA_ID,
  carro: process.env.KIWIFY_PRODUCT_CARRO_ID,
  fps: process.env.KIWIFY_PRODUCT_FPS_ID,
  excel: process.env.KIWIFY_PRODUCT_EXCEL_ID,
  tenis: process.env.KIWIFY_PRODUCT_TENIS_ID,
  natal: process.env.KIWIFY_PRODUCT_NATAL_ID,
  ia: process.env.KIWIFY_PRODUCT_IA_ID,
};
const json = (body,status=200) => {
 // Apenas status e categoria, sem dados pessoais, payloads ou credenciais.
 console.info("kiwify_webhook_result", JSON.stringify({
   http_status: status,
   result: body?.event || body?.ignored || body?.error || "unknown"
 }));
 return new Response(JSON.stringify(body),{
   status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}
 });
};
function validSignature(raw,signature,secret){
 if(typeof signature!=="string"||!/^[a-f0-9]{40}$/i.test(signature))return false;
 const actual=Buffer.from(signature.toLowerCase(),"hex");
 const expected=Buffer.from(createHmac("sha1",secret).update(raw).digest("hex"),"hex");
 return actual.length===expected.length && timingSafeEqual(actual,expected);
}
async function callRpc(name, params) {
 const base=process.env.SUPABASE_URL?.replace(/\/+$/,"");
 const secret=process.env.SUPABASE_SECRET_KEY;
 const response=await fetch(base+"/rest/v1/rpc/"+name,{
   method:"POST",
   headers:{"content-type":"application/json","apikey":secret},
   body:JSON.stringify(params)
 });
 if(!response.ok)throw new Error("Supabase RPC failed: "+response.status+" "+(await response.text()).slice(0,350));
}
async function sendInvite(email){
 const base=process.env.SUPABASE_URL?.replace(/\/+$/,"");
 const secret=process.env.SUPABASE_SECRET_KEY;
 const redirect=process.env.LIBRARY_SITE_URL;
 if(!/^https:\/\//.test(redirect||""))return {sent:false,reason:"missing_library_url"};
 const response=await fetch(base+"/auth/v1/invite?redirect_to="+encodeURIComponent(redirect),{
   method:"POST",
   headers:{"content-type":"application/json","apikey":secret},
   body:JSON.stringify({email})
 });
 // Já cadastrado ou limite de envio: comprador pode usar link de login da biblioteca.
 if(!response.ok){console.warn("Supabase invite not sent. Status",response.status);return {sent:false};}
 return {sent:true};
}
export default async function handler(request){
 if(request.method!=="POST")return json({error:"method_not_allowed"},405);
 const secret=process.env.KIWIFY_WEBHOOK_TOKEN;
 if(!secret||secret.length<8||!process.env.SUPABASE_URL||!process.env.SUPABASE_SECRET_KEY) {
    return json({error:"not_configured"},503);
 }
 const raw=await request.text();
 if(Buffer.byteLength(raw)>1048576)return json({error:"payload_too_large"},413);
 const signature=new URL(request.url).searchParams.get("signature");
 if(!validSignature(raw,signature,secret))return json({error:"invalid_signature"},401);
 let event;
 try{event=JSON.parse(raw);}catch{return json({error:"invalid_json"},400);}
 const eventType=String(event?.webhook_event_type||"");
 const orderId=String(event?.order_id||"");
 const productId=String(event?.Product?.product_id||"");
 const slug=Object.entries(productIds).find(([,value])=>value&&value===productId)?.[0];
 const email=typeof event?.Customer?.email==="string"?event.Customer.email.trim().toLowerCase():"";
 if(!orderId||!slug){
   // Diagnóstico sem e-mail, ID de compra, ID de produto ou payload de cliente.
   console.info("kiwify_webhook_diagnostic",JSON.stringify({
     event_type:eventType,
     order_status:String(event?.order_status||""),
     has_order_id:Boolean(orderId),
     has_product_id:Boolean(productId),
     guarda_id_configured:Boolean(productIds.guarda),
     product_id_matched:Boolean(slug),
     looks_like_example_product:event?.Product?.product_name==="Example product"
   }));
   return json({ok:true,ignored:"unknown_product_or_order"});
 }
 // Opcional: reforça a validação para não aceitar outra loja mesmo com token comprometido.
 if(process.env.KIWIFY_STORE_ID && event.store_id!==process.env.KIWIFY_STORE_ID) {
   return json({error:"unexpected_store"},403);
 }
 try {
  if(eventType==="order_approved" && event.order_status==="paid") {
    if(!email||!email.includes("@"))return json({error:"missing_customer_email"},422);
    await callRpc("apply_kiwify_entitlement",{
      p_order_id:orderId,p_buyer_email:email,p_product_slug:slug,p_status:"active"
    });
    // Falha de e-mail não desfaz a compra: o cliente também pode solicitar magic link no site.
    let invite={sent:false};
    try{invite=await sendInvite(email);}catch(e){console.warn("Invite failed",e?.message);}
    return json({ok:true,event:"approved",invite_sent:invite.sent});
  }
  if(eventType==="order_refunded" || eventType==="chargeback") {
    await callRpc("revoke_kiwify_entitlement",{
      p_order_id:orderId,p_status:eventType==="chargeback"?"charged_back":"refunded"
    });
    return json({ok:true,event:"revoked"});
  }
  return json({ok:true,ignored:"unhandled_event"});
 }catch(error){
  console.error("Webhook processing failed",error?.message);
  // Retorna 500, para que a Kiwify tente novamente (até 5 vezes).
  return json({error:"processing_failed"},500);
 }
}