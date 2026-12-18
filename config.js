// Configurações do site. Edite só este arquivo.

// 1) Supabase (Project Settings > API). A chave "anon" é pública e pode ficar aqui.
window.SUPABASE_CONFIG = {
  adminEmails: ["contato@augustomoveisplanejados.com.br", "andnilsonsilva461@gmail.com"], // únicos e-mails que entram no painel
  url: "COLE_AQUI_A_PROJECT_URL",     // ex.: https://abcdefgh.supabase.co
  anonKey: "COLE_AQUI_A_ANON_KEY"     // começa com eyJ... (ou sb_publishable_...)
};

// 2) Google Analytics: ID de medição (ex.: G-ABC123XYZ).
// Só é carregado depois que o visitante clicar em "Aceitar" no aviso de privacidade.
window.SITE_CONFIG = { gaId: "G-XXXXXXXXXX" };
