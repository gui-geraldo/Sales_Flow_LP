// Textos do Plano Essencial nas páginas /equipe-whatsapp e /ia-whatsapp.
// Link, preços e limites NÃO ficam aqui: ficam em lib/oferta.ts (no topo,
// para trocar fácil). Aqui só se monta o texto a partir deles.
import {
  ENTRADA,
  LIMITE_CAIXAS,
  LIMITE_PESSOAS,
  LIMITE_RESPOSTAS_IA,
  MENSAL,
  PACOTE_IA_A_PARTIR,
  BONUS_RESPOSTAS_IA_EQUIPE,
} from "@/lib/oferta";

export const ESSENTIAL_LIMITS = {
  people: LIMITE_PESSOAS,
  inboxes: LIMITE_CAIXAS,
  aiReplies: LIMITE_RESPOSTAS_IA,
};

export const ESSENTIAL = {
  name: "Plano Essencial",
  firstMonth: ENTRADA,
  after: `Depois, ${MENSAL}/mês, no Pix ou no cartão, sem fidelidade`,
};

const L = ESSENTIAL_LIMITS;
export const ESSENTIAL_FEATURES = {
  people: `Até ${L.people} pessoas da equipe`,
  inboxes: `Até ${L.inboxes} caixas de entrada (ex.: Vendas e Suporte)`,
  ai: `IA com até ${L.aiReplies} respostas por mês`,
  // /ia-whatsapp: a IA é o produto, o limite não aparece sozinho
  aiIncluded: `${L.aiReplies} respostas da IA incluídas, e pode adicionar mais quando precisar`,
  // /equipe-whatsapp: a IA entra como bônus (quem chega quer multiatendimento)
  aiBonus: `Bônus: IA com ${BONUS_RESPOSTAS_IA_EQUIPE} respostas por mês para atender fora do horário`,
  rest: "Histórico, notas internas, responsável por conversa e perfis de acesso",
};

// Título da faixa de fotos/números da equipe (ClinicAbout) nas 3 páginas.
export const ABOUT_TITLE = "Quem está por trás do Sales Flow";

// Dúvida da API oficial (pedido do usuário, 25/11): o cliente escolhe entre o
// WhatsApp que já usa e a API oficial. Na /equipe-whatsapp e na /ia-whatsapp.
// A /custo-api-oficial-whatsapp (versão 2) não tem: o público já decidiu
// usar a API.
const API_FAQ_BASE =
  "Sim. O Sales Flow funciona com o WhatsApp que você já usa e também com a API oficial do WhatsApp. Você escolhe a que preferir.";
export const API_FAQ = {
  question: "Funciona com a API oficial do WhatsApp?",
  answer: `${API_FAQ_BASE} Na API oficial, a Meta cobra as mensagens direto de você.`,
};
// /ia-whatsapp: sem a frase da cobrança da Meta (pedido do usuário, 25/11).
export const API_FAQ_SHORT = { question: API_FAQ.question, answer: API_FAQ_BASE };

// Respostas iguais nas duas páginas.
export const ESSENTIAL_FAQ = {
  people: `No Essencial, até ${L.people} pessoas. Se a equipe for maior, fale com o nosso time.`,
  aiOut: `Você compra mais respostas na hora, pela carteira, a partir de ${PACOTE_IA_A_PARTIR}. Se não comprar, só a IA pausa até o mês seguinte e a equipe segue atendendo normalmente.`,
  afterFirstMonth: `A partir do 2º mês o plano passa a ${MENSAL}, no mesmo Pix ou cartão. Se não quiser continuar, é só cancelar antes.`,
};
