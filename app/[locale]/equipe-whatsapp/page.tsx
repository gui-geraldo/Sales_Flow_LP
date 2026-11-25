import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LeadProvider } from "@/components/lead/LeadProvider";
import { TeamMockup } from "@/components/mockup/TeamMockup";
import { PermissionsMockup } from "@/components/mockup/PermissionsMockup";
import {
  CapFaq,
  CapFinalCta,
  CapFooter,
  CapHeader,
  CapHero,
  CapNumbered,
  CapPricing,
  CapProblem,
  CapSteps,
  MockupFrame,
} from "@/components/captacao/blocks";
import { CheckoutButton, WhatsappButton } from "@/components/captacao/buttons";
import { getRequestCurrency } from "@/lib/request-currency";
import { PRODUCT } from "@/lib/site";
import { BONUS_RESPOSTAS_IA_EQUIPE, BOTAO_COMPRA, ENTRADA } from "@/lib/oferta";
import { ClinicAbout } from "@/components/clinic/ClinicAbout";
import {
  ABOUT_TITLE,
  API_FAQ,
  ESSENTIAL,
  ESSENTIAL_FAQ,
  ESSENTIAL_FEATURES,
} from "@/components/captacao/essential";

// LP 1 do plano de captação (25/11/2026): equipe no mesmo WhatsApp.
// Canais: Meta BR, Google (grupo Equipe) e Microsoft. Textos do vault
// comercial, nota "LP 1 - Equipe no mesmo WhatsApp (textos, 25-11)".
// Regras de produto: não prometer trava contra duas pessoas respondendo ao
// mesmo tempo (não existe); só responsável, filtro "Minhas", notas
// internas, perfis e caixas.
export const dynamic = "force-dynamic";

const TITLE = `WhatsApp com vários atendentes por ${ENTRADA} | Sales Flow`;
const DESCRIPTION =
  `Sua equipe toda no mesmo número de WhatsApp, cada cliente com um responsável e IA respondendo fora do horário. 1º mês por ${ENTRADA}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    siteName: PRODUCT,
    title: TITLE,
    description: DESCRIPTION,
    locale: "pt_BR",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: PRODUCT }],
  },
};

const S = "equipe";

export default async function EquipeWhatsappPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "pt") notFound();
  setRequestLocale(locale);
  const currency = await getRequestCurrency();

  return (
    <LeadProvider enabled locale={locale} currency={currency}>
      <main>
        <CapHeader
          cta={
            <CheckoutButton source={`${S}_header`} className="inline-flex h-10 items-center rounded bg-brand-500 px-4 text-sm font-semibold text-gray-950 transition-colors hover:bg-brand-400">
              {BOTAO_COMPRA}
            </CheckoutButton>
          }
        />

        <CapHero
          badge="WhatsApp com vários atendentes"
          title="Sua equipe toda no mesmo WhatsApp, sem bagunça"
          emphasis="no mesmo WhatsApp"
          subtitle="Cada pessoa com o seu acesso e cada cliente com um responsável. Todo mundo sabe quem está com quem, e nenhum cliente fica sem resposta."
          actions={
            <>
              <CheckoutButton source={`${S}_hero`}>{BOTAO_COMPRA}</CheckoutButton>
              <WhatsappButton source={`${S}_hero_duvida`} text="Olá, tenho uma dúvida sobre o Sales Flow para a minha equipe ({code})">
                Tirar dúvida no WhatsApp
              </WhatsappButton>
            </>
          }
          note={`1º mês por ${ENTRADA}. Você continua com o seu número. Cancela quando quiser.`}
          visual={
            <MockupFrame>
              <TeamMockup speed={1.4} />
            </MockupFrame>
          }
        />

        <CapProblem
          id="problema"
          title="O WhatsApp da sua empresa está assim?"
          items={[
            "O mesmo celular passa de mão em mão o dia todo",
            "Duas pessoas respondem o mesmo cliente, ou ninguém responde",
            "Na troca de turno ninguém sabe onde a conversa parou",
            "Cliente que pediu orçamento fica esperando e compra do concorrente",
          ]}
          closing="Não é falta de esforço da equipe. É o WhatsApp, que não foi feito para várias pessoas atenderem juntas."
        />

        <CapNumbered
          id="como-fica"
          title="Cada um sabe o que é seu"
          tone="raised"
          items={[
            {
              title: "Cada cliente tem um responsável",
              body: "Cada pessoa vê as conversas dela com um clique e sabe na hora quem está com quem.",
            },
            {
              title: "O histórico fica na conversa, não no celular",
              body: "Quem entra no turno continua de onde o colega parou, com notas internas que o cliente não vê.",
            },
            {
              title: "Cada um vê só o que precisa",
              body: "Você decide quem acessa o quê: vendas de um lado, suporte do outro.",
            },
            {
              title: "A IA responde quando ninguém pode",
              body: "De noite, no fim de semana ou no horário de pico, ela atende, entende o que o cliente quer e passa para a equipe com o resumo pronto.",
            },
          ]}
          visual={
            <MockupFrame>
              <PermissionsMockup />
            </MockupFrame>
          }
        />

        <CapSteps
          id="como-comecar"
          title="Em 3 passos, hoje mesmo"
          subtitle="Sem instalação e sem trocar de número"
          items={[
            { title: `Assine por ${ENTRADA}`, body: "Pix ou cartão, leva 1 minuto." },
            {
              title: "Conecte o seu WhatsApp",
              body: "O mesmo número de hoje, sem trocar nada. Você mesmo conecta, sem precisar de ajuda.",
            },
            { title: "Chame a equipe", body: "Cada pessoa entra com o próprio usuário." },
          ]}
          live="para tirar dúvida e sair usando"
          cta={<CheckoutButton source={`${S}_passos`}>{BOTAO_COMPRA}</CheckoutButton>}
        />

        <ClinicAbout namespace="about" excludeMedia={["/team/Video_2.mp4"]} title={ABOUT_TITLE} />

        <CapPricing
          {...ESSENTIAL}
          features={[
            ESSENTIAL_FEATURES.people,
            ESSENTIAL_FEATURES.inboxes,
            ESSENTIAL_FEATURES.aiBonus,
            ESSENTIAL_FEATURES.rest,
          ]}
          cta={<CheckoutButton source={`${S}_precos`}>{BOTAO_COMPRA}</CheckoutButton>}
        />

        <CapFaq
          items={[
            { question: "Preciso trocar meu número?", answer: "Não. Você continua com o número que já usa." },
            {
              question: "Continuo usando o WhatsApp no celular?",
              answer: "Sim. O celular continua funcionando junto com o Sales Flow.",
            },
            API_FAQ,
            {
              question: "Quantas pessoas podem usar?",
              answer: ESSENTIAL_FAQ.people,
            },
            { question: "O que acontece depois do 1º mês?", answer: ESSENTIAL_FAQ.afterFirstMonth },
            {
              question: `E se acabarem as ${BONUS_RESPOSTAS_IA_EQUIPE} respostas da IA?`,
              answer: ESSENTIAL_FAQ.aiOut,
            },
            {
              question: "Como evito que duas pessoas respondam o mesmo cliente?",
              answer:
                "Cada conversa tem um responsável e cada pessoa vê as suas com um clique. Assim a equipe sabe de relance quem está com cada cliente.",
            },
          ]}
        />

        <CapFinalCta
          title={`Teste com a sua equipe por ${ENTRADA}`}
          subtitle="Se em 30 dias não fizer diferença, você cancela e pronto."
          cta={<CheckoutButton source={`${S}_final`}>{BOTAO_COMPRA}</CheckoutButton>}
        />

        <CapFooter />
      </main>
    </LeadProvider>
  );
}
