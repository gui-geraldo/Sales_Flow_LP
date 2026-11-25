// ╔══════════════════════════════════════════════════════════════════════╗
// ║  OFERTA DO PLANO ESSENCIAL: TROQUE AQUI                                ║
// ║  Vale para /equipe-whatsapp e /ia-whatsapp (botões, textos, preços,    ║
// ║  dúvidas, título da aba e eventos de conversão). Depois de trocar,     ║
// ║  confira as páginas no localhost antes de subir.                       ║
// ╚══════════════════════════════════════════════════════════════════════╝

// Link do checkout da Greenn de cada página, entre aspas.
// null = ainda não tem link: o botão de compra abre o WhatsApp do comercial.
export const LINK_PAGAMENTO_EQUIPE: string | null = "https://payfast.greenn.com.br/195281/offer/aXJ12V"; // /equipe-whatsapp
export const LINK_PAGAMENTO_IA: string | null = "https://payfast.greenn.com.br/195281/offer/yLBWyS"; // /ia-whatsapp

// Preço do 1º mês (use ponto nos centavos: 9.90).
export const PRECO_1O_MES = 9.9;

// Preço por mês a partir do 2º mês.
export const PRECO_MENSAL = 97;

// Limites do plano.
export const LIMITE_PESSOAS = 5;
export const LIMITE_CAIXAS = 3;
export const LIMITE_RESPOSTAS_IA = 500;          // na /ia-whatsapp
export const BONUS_RESPOSTAS_IA_EQUIPE = 350;    // na /equipe-whatsapp (IA como bônus)

// Carteira: pacotes de respostas da IA para comprar quando acabarem as do mês.
// O menor preço aparece nas dúvidas como "a partir de".
export const PACOTES_IA = [
  { respostas: 300, preco: 14.9 },
  { respostas: 1000, preco: 39.9 },
];

// ── /custo-api-oficial-whatsapp (oferta: implantação grátis) ──
// Mensalidade do plano para quem usa a API. null = ainda não definido
// (aparece em amarelo na página, não pode subir assim).
export const PRECO_PLANO_API: number | null = 599;
// Disparo ou automação do Sales Flow, pela carteira.
export const PRECO_DISPARO_API = 0.05;

// ─── Daqui para baixo não precisa mexer ─────────────────────────────────

/** 9.9 -> "R$ 9,90"; 97 -> "R$ 97" */
export function brl(valor: number): string {
  const [inteiro, centavos] = valor.toFixed(2).split(".");
  return centavos === "00" ? `R$ ${inteiro}` : `R$ ${inteiro},${centavos}`;
}

export const ENTRADA = brl(PRECO_1O_MES);
export const MENSAL = brl(PRECO_MENSAL);
export const BOTAO_COMPRA = `Começar por ${ENTRADA}`;
/** menor preço da carteira, ex.: "R$ 14,90" */
export const PACOTE_IA_A_PARTIR = brl(Math.min(...PACOTES_IA.map((p) => p.preco)));
