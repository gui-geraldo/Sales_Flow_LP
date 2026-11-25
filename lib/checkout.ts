// Checkout da Greenn: botão "Começar por R$ 9,90" das páginas do plano de
// captação (/equipe-whatsapp e /ia-whatsapp, 25/11/2026).
//
// O link vai com a origem da visita na URL, para a conversão que a GREENN
// manda (pagamento aprovado, configurada pelo usuário lá) carregar a origem:
// todas as UTMs e ids de clique que a pessoa trouxe, mais
//   sck = código de 4 caracteres (o mesmo do WhatsApp direto, lib/whatsappDirect.ts)
//   src = origem em uma palavra (google_ads, meta_ads, bing_ads...)
// ATENÇÃO: a documentação pública da Greenn não diz quais parâmetros ela lê
// e repassa (pesquisado em 25/11/2026). Conferir com uma compra de teste:
// o link com ?utm_source=teste&sck=TESTE deve aparecer na venda/webhook.

import type { LeadContext } from "./lead";
import { LINK_PAGAMENTO_EQUIPE, LINK_PAGAMENTO_IA, PRECO_1O_MES } from "./oferta";

// Links e valor ficam em lib/oferta.ts (no topo, para trocar fácil), um
// link por página. null = ainda não existe: o botão abre o WhatsApp direto
// no lugar, para ninguém ficar sem saída.
export function checkoutBaseFor(path: string): string | null {
  if (path.includes("/equipe-whatsapp")) return LINK_PAGAMENTO_EQUIPE;
  if (path.includes("/ia-whatsapp")) return LINK_PAGAMENTO_IA;
  return null;
}

// Valor da entrada (1º mês), usado nos eventos de begin_checkout.
export const ENTRY_PRICE_BRL = PRECO_1O_MES;

// Parâmetros só nossos, que não fazem sentido no checkout.
const SKIP = new Set(["teste", "lang", "currency"]);

// Repassa TUDO o que veio no link do anúncio (pedido do usuário, 25/11/2026):
// UTMs, ids de clique (gclid, gbraid, wbraid, fbclid, msclkid, ttclid) e
// qualquer parâmetro extra que a Meta, o Google ou a Microsoft acrescentem.
// Ordem de prioridade, sem sobrescrever:
//   1. o que já está fixo no link da Greenn;
//   2. o que está na URL desta visita (todos os parâmetros);
//   3. o que ficou guardado da última visita com campanha (se a URL perdeu);
//   4. sck = código de 4 caracteres e src = origem, se o anúncio não mandou.
// A Greenn (ajuda oficial, lida em 25/11/2026) documenta só utm_source,
// utm_medium, utm_campaign, utm_content e utm_term, que aparecem na venda em
// "Metas Adicionais". src e sck são o padrão dos checkouts brasileiros; o
// fbclid na URL deixa o Pixel da Meta no checkout ligar a compra ao clique.
export function checkoutUrl(base: string, context: LeadContext, code: string): string {
  const url = new URL(base);
  const add = (key: string, value: string | null | undefined) => {
    if (value && !SKIP.has(key) && !url.searchParams.has(key)) url.searchParams.set(key, value);
  };
  for (const [key, value] of new URLSearchParams(window.location.search)) add(key, value);
  for (const [key, value] of Object.entries(context.attribution)) add(key, value);
  add("sck", code);
  add("src", context.origin);
  return url.toString();
}
