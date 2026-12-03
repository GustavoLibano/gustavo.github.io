# Biblioteca Aprenda Fazendo — implantação

Esta pasta é o SEGUNDO site Netlify, separado da vitrine. Para publicar Netlify Functions, conecte o GitHub à Netlify e use a base directory biblioteca-interativa. Netlify Drop pode não publicar a função de pagamento.

## Implementado
- Página responsiva de login por link no e-mail (Supabase Auth).
- Biblioteca que lista produtos comprados, sem expor aulas sem permissão.
- Banco de permissões e aulas protegidos por Row Level Security (RLS) no Supabase.
- Função backend /api/kiwify para validar HMAC-SHA1 de webhooks de vendas e registrar pedidos aprovados, reembolsos e chargebacks.
- Convite por e-mail do Supabase, sujeito aos limites de envio.

## Ainda não implementado ou conectado
- As aulas premium completas e validadas. A tabela de aulas começa vazia.
- Projeto Supabase e autenticação reais, variáveis secretas e Kiwify real.
- SMTP próprio para e-mails e teste completo de compra/liberação/reembolso.
- Publicação do segundo site e testes do endpoint.
Não ative vendas até resolver estes itens.

## Passo 1 — Supabase
1. No seu projeto Supabase abra SQL Editor > New query.
2. Execute todo o arquivo supabase/schema.sql uma vez.
3. Em Connect ou Project Settings > API, encontre Project URL e Publishable key (ou anon pública).
4. Preencha somente esses dois dados públicos em config.js. Nunca coloque service_role, secret key ou token Kiwify no frontend ou GitHub.

## Passo 2 — Segundo site Netlify
1. Add new project > Import an existing project > GitHub > GustavoLibano/gustavo.github.io.
2. Configure Base directory = biblioteca-interativa e publish directory = . (ou o valor do netlify.toml).
3. Verifique deploy e acesse /api/kiwify no novo domínio: GET deve retornar 405, não 404.
4. Supabase > Authentication > URL Configuration: configure Site URL para endereço do segundo site e adicione https://SEU-SITE.netlify.app/** como redirect permitido.
5. Teste login por e-mail. Configure SMTP próprio para produção.

## Passo 3 — Segredos da Netlify
Configure apenas nas variáveis de ambiente do SEGUNDO site Netlify:
- SUPABASE_URL: Project URL
- SUPABASE_SECRET_KEY: chave moderna sb_secret_... do Supabase, somente servidor
- KIWIFY_WEBHOOK_TOKEN: token gerado automaticamente pela Kiwify no formulário do webhook (normalmente 11 caracteres)
- KIWIFY_PRODUCT_GUARDA_ID: ID exato do produto cadastrado
- LIBRARY_SITE_URL: URL pública do segundo site
- KIWIFY_STORE_ID: ID exato da loja Kiwify (opcional)
Para novos produtos: KIWIFY_PRODUCT_CARRO_ID, KIWIFY_PRODUCT_FPS_ID, KIWIFY_PRODUCT_EXCEL_ID, KIWIFY_PRODUCT_TENIS_ID, KIWIFY_PRODUCT_NATAL_ID e KIWIFY_PRODUCT_IA_ID.
Não compartilhe as chaves secretas na conversa.

## Passo 4 — Kiwify
Em Apps > Webhooks > Criar webhook, selecione o produto e os eventos Compra aprovada, Reembolso e Chargeback. URL: https://SEU-SITE.netlify.app/api/kiwify . Use o mesmo token cadastrado nas variáveis de ambiente. Confira Testar Webhook e logs. O código rejeita assinatura inválida (401) e ignora ID de produto desconhecido.
Teste a liberação com seu e-mail, o login e a remoção do acesso ao reembolsar. Sem compra-teste não assuma que o fluxo de venda funciona.

## Como preencher conteúdo pago no Supabase
Na tabela public.guide_lessons insira product_slug (guarda, carro, fps, excel, tenis, natal ou ia), position, title, content_json e published. Exemplo content_json: {"text":"Conteúdo revisado da aula","steps":["Etapa 1","Etapa 2"],"tip":"Dica"}. A RLS impede acesso sem compra ativa do mesmo produto. Somente marque published=true quando o material tiver sido revisado.

## Segurança
Não hospede conteúdos premium estáticos dentro de uma pasta pública do Netlify. Não compartilhe secret keys nem o token do webhook. Use e-mail verificado para login. Configure domínio autorizado e SMTP antes de entregar a clientes. Para escala, acrescentar monitoramento/reconciliação via API da Kiwify.

Referências: https://supabase.com/docs/guides/auth/auth-email-passwordless ; https://docs.netlify.com/build/functions/get-started/ ; https://ajuda.kiwify.com.br/pt-br/article/como-funcionam-os-webhooks-2ydtgl/