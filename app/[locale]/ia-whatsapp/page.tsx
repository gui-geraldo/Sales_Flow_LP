import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LeadProvider } from "@/components/lead/LeadProvider";
import { PlatformMockup } from "@/components/mockup/PlatformMockup";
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
import { ClinicAbout } from "@/components/clinic/ClinicAbout";
import {
  ABOUT_TITLE,
  API_FAQ_SHORT,
  ESSENTIAL,
  ESSENTIAL_FAQ,
  ESSENTIAL_FEATURES,
  ESSENTIAL_LIMITS,
} from "@/components/captacao/essential";
import { getRequestCurrency } from "@/lib/request-currency";
import { PRODUCT } from "@/lib/site";
import { BOTAO_COMPRA, ENTRADA } from "@/lib/oferta";

// LP 2 do plano de captação (25/11/2026): IA que atende no WhatsApp. Só
// Meta BR. Textos do vault comercial, nota "LP 2 - IA que atende no
// WhatsApp (textos, 25-11)". Só promete o que a IA faz hoje: responde,
// entende o pedido, classifica (frio, morno, quente), transcreve áudio, pega
// o nome, resume quando o cliente pede uma pessoa. Agenda: só Google Agenda.
// NÃO prometer lembrete, remarcar/cancelar pela IA, integração com sistema.
// Botão secundário: WhatsApp da IA de demonstração (lib/contact.ts).
export const dynamic = "force-dynamic";

const TITLE = "IA que responde o WhatsApp da sua empresa | Sales Flow";
const DESCRIPTION =
  `Atendimento com IA no WhatsApp 24 horas: responde na hora, entende áudio e passa para a sua equipe com o resumo pronto. 1º mês por ${ENTRADA}.`;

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

const S = "ia";

export default async function IaWhatsappPage({ params }: { params: Promise<{ locale: string }> }) {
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
          badge="Atendimento com IA no WhatsApp"
          title="Seu WhatsApp respondendo na hora, até de madrugada"
          emphasis="respondendo na hora"
          subtitle="A IA atende o cliente no segundo em que ele chama, entende o que ele quer e passa para a sua equipe com o resumo pronto. Você para de perder venda por demorar."
          actions={
            <>
              <CheckoutButton source={`${S}_hero`}>{BOTAO_COMPRA}</CheckoutButton>
              <WhatsappButton
                source={`${S}_hero_testar_ia`}
                to="ia_demo"
                text="Oi! Quero ver a IA do Sales Flow respondendo ({code})"
              >
                Ver a IA respondendo no WhatsApp
              </WhatsappButton>
            </>
          }
          note={`1º mês por ${ENTRADA}. Você continua com o seu número. Cancela quando quiser.`}
          visual={
            <MockupFrame>
              <PlatformMockup />
            </MockupFrame>
          }
        />

        <CapProblem
          id="problema"
          title="Quem demora para responder, perde a venda"
          items={[
            "O cliente chama às 21h e só recebe resposta no dia seguinte",
            "No horário de pico a equipe não dá conta e as mensagens acumulam",
            "Áudio de 2 minutos que ninguém tem tempo de ouvir",
            "Enquanto você responde, o cliente já fechou com quem respondeu primeiro",
          ]}
        />

        <CapNumbered
          id="o-que-a-ia-faz"
          title="Uma atendente que não dorme, com a sua equipe no comando"
          tone="raised"
          items={[
            {
              title: "Responde na hora, 24 horas",
              body: "Com as informações da sua empresa: o que você vende, preço, horário, como funciona.",
            },
            { title: "Entende áudio", body: "O cliente manda áudio, a IA transcreve e responde." },
            {
              title: "Separa quem está pronto para comprar",
              body: "Cada conversa ganha uma temperatura (frio, morno, quente) para a equipe atacar primeiro quem quer fechar.",
            },
            {
              title: "Passa para uma pessoa quando precisa",
              body: "Se o cliente pede para falar com alguém, a IA resume a conversa e a equipe assume na hora, sem perguntar tudo de novo.",
            },
            {
              title: "Marca horário no Google Agenda",
              body: "Se você quiser, a IA marca clientes direto no Google Agenda, só nos horários livres, sem marcar dois clientes no mesmo horário.",
            },
          ]}
        />

        <CapSteps
          id="como-comecar"
          title="Em 3 passos, hoje mesmo"
          subtitle="Sem instalação e sem trocar de número"
          items={[
            { title: `Assine por ${ENTRADA}`, body: "Pix ou cartão, leva 1 minuto." },
            {
              title: "Conecte o seu WhatsApp",
              body: "O mesmo número de hoje. Você mesmo conecta, sem precisar de ajuda.",
            },
            {
              title: "Conte para a IA sobre a sua empresa",
              body: "Preencha o básico (o que vende, preço, horário) e ela começa a responder.",
            },
          ]}
          live="para quem está começando tirar dúvida e sair usando"
          cta={<CheckoutButton source={`${S}_passos`}>{BOTAO_COMPRA}</CheckoutButton>}
        />

        <ClinicAbout namespace="about" excludeMedia={["/team/Video_2.mp4"]} title={ABOUT_TITLE} />

        <CapPricing
          {...ESSENTIAL}
          features={[
            ESSENTIAL_FEATURES.aiIncluded,
            ESSENTIAL_FEATURES.people,
            ESSENTIAL_FEATURES.inboxes,
            ESSENTIAL_FEATURES.rest,
          ]}
          cta={<CheckoutButton source={`${S}_precos`}>{BOTAO_COMPRA}</CheckoutButton>}
        />

        <CapFaq
          items={[
            {
              question: "A IA vai falar besteira para o meu cliente?",
              answer:
                "Ela responde só com o que você ensinou sobre a sua empresa. E a equipe pode assumir qualquer conversa a qualquer momento.",
            },
            {
              question: `E se acabarem as ${ESSENTIAL_LIMITS.aiReplies} respostas do mês?`,
              answer: ESSENTIAL_FAQ.aiOut,
            },
            {
              question: "O cliente vai saber que é uma IA?",
              answer:
                "Você escolhe o nome e o jeito de falar da sua IA, mais formal ou mais próximo, do jeito da sua empresa. Você está no comando.",
            },
            { question: "Preciso trocar meu número?", answer: "Não. Você continua com o número que já usa." },
            {
              question: "Continuo usando o WhatsApp no celular?",
              answer: "Sim. O celular continua funcionando junto com o Sales Flow.",
            },
            API_FAQ_SHORT,
            { question: "O que acontece depois do 1º mês?", answer: ESSENTIAL_FAQ.afterFirstMonth },
          ]}
        />

        <CapFinalCta
          title="Nenhum cliente sem resposta, a partir de hoje"
          subtitle={`Teste por 30 dias por ${ENTRADA}`}
          cta={<CheckoutButton source={`${S}_final`}>{BOTAO_COMPRA}</CheckoutButton>}
        />

        <CapFooter />
      </main>
    </LeadProvider>
  );
}
