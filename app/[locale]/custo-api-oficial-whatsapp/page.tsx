import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LeadProvider } from "@/components/lead/LeadProvider";
import { PlatformMockup } from "@/components/mockup/PlatformMockup";
import { CapFaq, CapFinalCta, CapFooter, CapHeader, CapNumbered, MockupFrame } from "@/components/captacao/blocks";
import { PRIMARY_BTN, WhatsappButton } from "@/components/captacao/buttons";
import { ApiExamples, ApiHardPart, ApiHero, ApiPricing, IMPLANT_TEXT } from "@/components/captacao/apiCost";
import { META_ATENDIMENTO_GRATIS, META_PRECO_ATENDIMENTO, brlUnit, int } from "@/lib/metaPrices";
import { getRequestCurrency } from "@/lib/request-currency";
import { PRODUCT } from "@/lib/site";

// LP 3 do plano de captação, VERSÃO 2 (25/11/2026), refeita do zero a pedido
// do usuário. Textos: vault comercial, nota "LP 3 - Custo da API oficial do
// WhatsApp (textos, 25-11)". Google e Microsoft. Oferta: implantação grátis
// pelo WhatsApp (não é o R$ 9,90). Página curta: sem "Quem está por trás",
// sem selo verde, sem "quando vale a pena sair do WhatsApp comum".
// Preços da Meta: lib/metaPrices.ts. Preço do Sales Flow: lib/oferta.ts.
export const dynamic = "force-dynamic";

const TITLE = "Quanto custa a API oficial do WhatsApp? Calculadora | Sales Flow";
const DESCRIPTION =
  "Veja os valores oficiais da Meta para o Brasil e calcule a sua conta. Implantação grátis com o Sales Flow.";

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

const S = "apicusto";

export default async function CustoApiOficialPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "pt") notFound();
  setRequestLocale(locale);
  const currency = await getRequestCurrency();

  return (
    <LeadProvider enabled locale={locale} currency={currency}>
      <main>
        <CapHeader
          cta={
            <WhatsappButton
              source={`${S}_header`}
              text={IMPLANT_TEXT}
              className="inline-flex h-10 items-center whitespace-nowrap rounded bg-brand-500 px-4 text-sm font-semibold text-gray-950 transition-colors hover:bg-brand-400"
            >
              Quero a implantação grátis
            </WhatsappButton>
          }
        />

        <ApiHero />

        <ApiExamples />

        <ApiHardPart source={`${S}_implantacao`} />

        <CapNumbered
          id="depois-de-pronta"
          title="Com a API pronta, sua equipe usa assim"
          tone="raised"
          items={[
            { title: "A equipe toda no mesmo número", body: "Cada cliente com um responsável." },
            {
              title: "A IA atende na hora",
              body: "De dia e de noite, e passa para a equipe com o resumo pronto.",
            },
            { title: "Você sabe de onde veio cada cliente", body: "De qual anúncio e de qual campanha." },
          ]}
          visual={
            <MockupFrame>
              <PlatformMockup />
            </MockupFrame>
          }
        />

        <ApiPricing source={`${S}_precos`} />

        <CapFaq
          items={[
            {
              question: "A conversa que o cliente começa é paga?",
              answer: `As primeiras ${int(META_ATENDIMENTO_GRATIS)} mensagens de atendimento do mês são grátis. Depois, a Meta cobra ${brlUnit(META_PRECO_ATENDIMENTO)} por mensagem.`,
            },
            {
              question: "Posso usar o meu número atual?",
              answer: "Sim. Você continua com o número que já usa hoje.",
            },
            {
              question: "Como pago as mensagens da Meta?",
              answer:
                "Direto à Meta, pela forma de pagamento cadastrada na conta da sua empresa. Essa cobrança não passa pelo Sales Flow.",
            },
            {
              question: "Quanto tempo leva a implantação?",
              answer: "Cerca de 24 horas, com a nossa equipe fazendo junto com você.",
            },
          ]}
        />

        <CapFinalCta
          title="Sua API oficial funcionando em 24 horas"
          subtitle="Implantação grátis com a nossa equipe"
          cta={
            <WhatsappButton source={`${S}_final`} text={IMPLANT_TEXT} className={PRIMARY_BTN}>
              Quero a implantação grátis
            </WhatsappButton>
          }
        />

        <CapFooter />
      </main>
    </LeadProvider>
  );
}
