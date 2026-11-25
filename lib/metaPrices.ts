// ╔══════════════════════════════════════════════════════════════════════╗
// ║  PREÇOS DA META NO BRASIL: TROQUE AQUI                                 ║
// ║  Usados na /custo-api-oficial-whatsapp (topo, calculadora, exemplos   ║
// ║  e dúvidas). Use ponto nos centavos: 0.32                             ║
// ║  A Meta só muda preço em 1º/jan, 1º/abr, 1º/jul e 1º/out: conferir    ║
// ║  a tabela nessas datas e trocar a data abaixo junto.                   ║
// ╚══════════════════════════════════════════════════════════════════════╝

// Dia em que os valores foram conferidos (aparece na página).
export const META_DATA_DOS_PRECOS = "25/11/2026";

// Disparo de marketing (promoção, oferta), por mensagem.
export const META_PRECO_MARKETING = 0.32;

// Atendimento (quando o cliente chama), por mensagem, acima das grátis.
export const META_PRECO_ATENDIMENTO = 0.035;

// Mensagens de atendimento grátis por mês.
export const META_ATENDIMENTO_GRATIS = 1000;

// Exemplos do bloco "Quanto as empresas pagam por mês" e dos botões da
// calculadora. O valor em reais é calculado, não escrito à mão.
export const META_EXEMPLOS = [
  { nome: "Pequena", disparos: 200, atendimento: 800 },
  { nome: "Média", disparos: 500, atendimento: 2000 },
  { nome: "Grande", disparos: 2000, atendimento: 5000 },
];

// ─── Daqui para baixo não precisa mexer ─────────────────────────────────
// Utilidade e autenticação ficam FORA da calculadora para não complicar
// (decisão da sessão Comercial, 25/11/2026).

export function metaCusto(disparos: number, atendimento: number) {
  const atendimentoPago = Math.max(0, atendimento - META_ATENDIMENTO_GRATIS);
  const marketing = disparos * META_PRECO_MARKETING;
  const service = atendimentoPago * META_PRECO_ATENDIMENTO;
  return { marketing, service, atendimentoPago, total: marketing + service };
}

const MOEDA = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 3,
});
const MOEDA_REDONDA = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});
const MOEDA_CENTAVOS = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const INTEIRO = new Intl.NumberFormat("pt-BR");

/** preço unitário: 0.32 -> "R$ 0,32"; 0.035 -> "R$ 0,035" */
export const brlUnit = (v: number) => MOEDA.format(v);
/** total sem centavos quando redondo: 64 -> "R$ 64"; 515.5 -> "R$ 515,50" */
export const brlTotal = (v: number) =>
  Number.isInteger(Math.round(v * 100) / 100) ? MOEDA_REDONDA.format(v) : MOEDA_CENTAVOS.format(v);
export const int = (v: number) => INTEIRO.format(v);
