/**
 * Exposes ONLY the two client-safe values required by Supabase Auth.
 * This runs at REQUEST time to avoid secret-scanning false positives
 * from placing the public key and project URL in the repository/build.
 * NEVER put service-role/secret keys or Kiwify tokens in the response.
 */
export const config = { path: "/api/public-config" };

export default async function handler(request) {
  if(request.method !== "GET") {
    return new Response(JSON.stringify({error:"method_not_allowed"}), {
      status:405, headers:{"content-type":"application/json","cache-control":"no-store"}
    });
  }
  const url = process.env.SUPABASE_URL || "";
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || "";
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)
      || !/^(sb_publishable_|eyJ)/.test(publishableKey)) {
    return new Response(JSON.stringify({error:"public_config_not_configured"}), {
      status:503,headers:{"content-type":"application/json","cache-control":"no-store"}
    });
  }
  return new Response(JSON.stringify({url,publishableKey}), {
    status:200,
    headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}
  });
}
