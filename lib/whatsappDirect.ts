// Botão flutuante de WhatsApp abre o WhatsApp DIRETO, sem formulário
// (pedido do comercial, 20/11/2026: metade das aberturas do formulário vinha
// do ícone verde e ninguém digitava nada; a pessoa esperava conversar).
//
// A mensagem pronta termina com um CÓDIGO de 4 caracteres, que vai também no
// webhook do n8n. É por ele que o comercial cruza a conversa com a visita.
// Desde 25/11/2026 o mesmo código vai também no link do checkout da Greenn
// (botão "Começar por R$ 9,90", lib/checkout.ts).
//
//   Posição 1, origem:   G Google Ads · M Meta (anúncio, Instagram, Facebook)
//                        B Microsoft/Bing Ads · O Google orgânico
//                        D direto ou outro
//   Posição 2, página:   H home · A /api-oficial-whatsapp
//                        C /crm-para-whatsapp ou /crm-whatsapp
//                        W /whatsapp-multiatendimento ou /whatsapp-multiagente
//                        Q /equipe-whatsapp · R /ia-whatsapp
//                        K /custo-api-oficial-whatsapp
//   Posição 3, país:     B Brasil (R$) · E Espanha e o resto
//   Posição 4:           aleatório (sem 0, 1, I, O), separa dois cliques iguais
//
// Ex.: GCB7 = Google Ads, página de CRM, Brasil. Legenda também no vault
// (notas "Pedido LP - Botao WhatsApp direto (20-11)" e "Pedido LP - Paginas
// do plano de captacao (25-11)").

import type { LeadContext } from "./lead";

const RANDOM_CHARS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

function originChar(origin: LeadContext["origin"]): string {
  if (origin === "google_ads") return "G";
  if (origin === "meta_ads" || origin === "instagram" || origin === "facebook") return "M";
  if (origin === "bing_ads") return "B";
  if (origin === "google_organic") return "O";
  return "D";
}

function pageChar(path: string): string {
  // K ANTES de A: "/custo-api-oficial-whatsapp" também contém "api-oficial".
  if (path.includes("custo-api-oficial")) return "K";
  if (path.includes("api-oficial")) return "A";
  if (path.includes("equipe-whatsapp")) return "Q";
  if (path.includes("ia-whatsapp")) return "R";
  if (path.includes("crm")) return "C";
  if (path.includes("multiatendimento") || path.includes("multiagente")) return "W";
  return "H";
}

function randomChar(): string {
  try {
    const n = crypto.getRandomValues(new Uint8Array(1))[0];
    return RANDOM_CHARS[n % RANDOM_CHARS.length];
  } catch {
    return RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)];
  }
}

export function whatsappDirectCode(context: LeadContext, currency: string): string {
  return (
    originChar(context.origin) +
    pageChar(context.page.path) +
    (currency === "BRL" ? "B" : "E") +
    randomChar()
  );
}

// Registro do clique: mesmo caminho do formulário (/api/lead), sem nome nem
// telefone; o servidor manda só para o n8n (a plataforma exige os dois).
// tipo "clique_whatsapp" (WhatsApp direto) ou "clique_checkout" (botão do
// checkout da Greenn, 25/11/2026).
export function sendClickRecord(input: {
  tipo: "clique_whatsapp" | "clique_checkout";
  code: string;
  context: LeadContext;
  locale: string;
  currency: string;
  source: string;
  isTest: boolean;
}) {
  fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      tipo: input.tipo,
      codigo: input.code,
      source: input.source,
      locale: input.locale,
      currency: input.currency,
      context: input.context,
      isTest: input.isTest,
    }),
    // O envio termina mesmo com a pessoa já no WhatsApp ou no checkout.
    keepalive: true,
  }).catch(() => {});
}
