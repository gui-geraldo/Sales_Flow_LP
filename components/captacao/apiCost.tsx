import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import {
  META_ATENDIMENTO_GRATIS,
  META_DATA_DOS_PRECOS,
  META_EXEMPLOS,
  META_PRECO_ATENDIMENTO,
  META_PRECO_MARKETING,
  brlTotal,
  brlUnit,
  int,
  metaCusto,
} from "@/lib/metaPrices";
import { PRECO_DISPARO_API, PRECO_PLANO_API, brl } from "@/lib/oferta";
import { Txt } from "./blocks";
import { PRIMARY_BTN, WhatsappButton } from "./buttons";
import { MetaCostCalculator } from "./MetaCostCalculator";

// Blocos da /custo-api-oficial-whatsapp, versão 2 (25/11/2026), refeita do
// zero a partir da nota "LP 3 - Custo da API oficial do WhatsApp (textos,
// 25-11)". Público: quem JÁ decidiu usar a API e quer (1) o número e (2)
// saber se é complicado. Oferta: implantação grátis, pelo WhatsApp.
// Regras: preço do Sales Flow só no cartão de preço (nunca perto da
// calculadora); nada de "sem taxa nossa na mensagem" (cobramos por disparo).

export const IMPLANT_TEXT = "Olá, quero a implantação grátis da API oficial do WhatsApp ({code})";

function Title({ children }: { children: React.ReactNode }) {
  return <h2 className="text-balance text-3xl font-bold tracking-[-0.02em] text-white md:text-[2.25rem]">{children}</h2>;
}

// 1. Topo: a resposta em 3 segundos. Os dois preços da Meta já no
// subtítulo, a calculadora ao lado.
export function ApiHero() {
  return (
    <section id="topo" className="relative overflow-x-clip border-b border-white/10 bg-gray-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[720px] rounded-full bg-brand-500/[0.07] blur-3xl"
      />
      <Container className="relative grid items-center gap-10 pb-14 pt-10 md:grid-cols-[1fr_1.05fr] md:gap-14 md:pb-20 md:pt-16">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
            <span className="h-px w-7 bg-brand-500" aria-hidden="true" />
            API oficial do WhatsApp
          </p>
          <h1 className="mt-6 text-balance text-[2.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-white md:text-[3rem]">
            Quanto custa a <span className="text-brand-400">API oficial</span> do WhatsApp
          </h1>
          <p className="mt-6 text-lg text-gray-400">Os valores oficiais da Meta para o Brasil, sem letra miúda:</p>
          <ul className="mt-5 space-y-3">
            <li className="flex items-baseline gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <span className="min-w-[6.5rem] text-3xl font-bold tracking-[-0.02em] text-white tabular-nums">
                {brlUnit(META_PRECO_MARKETING)}
              </span>
              <span className="text-[15px] leading-snug text-gray-300">por mensagem de disparo de marketing</span>
            </li>
            <li className="flex items-baseline gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <span className="min-w-[6.5rem] text-3xl font-bold tracking-[-0.02em] text-white tabular-nums">
                {int(META_ATENDIMENTO_GRATIS)}
              </span>
              <span className="text-[15px] leading-snug text-gray-300">
                mensagens de atendimento grátis por mês, depois {brlUnit(META_PRECO_ATENDIMENTO)} cada
              </span>
            </li>
          </ul>
          <p className="mt-4 text-sm text-gray-500">Valores da Meta em {META_DATA_DOS_PRECOS}.</p>
        </Reveal>
        <div className="min-w-0">
          <MetaCostCalculator />
        </div>
      </Container>
    </section>
  );
}

// 2. Como fica a conta na prática: os mesmos exemplos dos botões da
// calculadora, com o valor calculado (não escrito à mão).
export function ApiExamples() {
  return (
    <section id="exemplos" className="border-t border-white/10 bg-gray-900/40 py-16 md:py-20">
      <Container>
        <Reveal>
          <div className="text-center">
            <Title>Quanto as empresas pagam por mês</Title>
          </div>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-3">
            {META_EXEMPLOS.map((e) => (
              <li key={e.nome} className="rounded-2xl border border-white/10 bg-gray-950 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-400">{e.nome}</p>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold tracking-[-0.02em] text-white tabular-nums">
                    {brlTotal(metaCusto(e.disparos, e.atendimento).total)}
                  </span>
                  <span className="text-gray-400">/mês</span>
                </p>
                <div className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-[14px] text-gray-400">
                  <p className="flex justify-between">
                    <span>Disparos</span>
                    <span className="tabular-nums text-gray-200">{int(e.disparos)}</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Atendimento</span>
                    <span className="tabular-nums text-gray-200">{int(e.atendimento)}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

// 3. A parte difícil: o que a Meta pede, e que a gente faz junto, de graça.
export function ApiHardPart({ source }: { source: string }) {
  const steps = [
    { title: "Verificar a empresa", body: "na Meta" },
    { title: "Aprovar os modelos", body: "das mensagens que você vai disparar" },
    { title: "Conectar o número", body: "à API oficial" },
  ];
  return (
    <section id="implantacao" className="border-t border-white/10 bg-gray-950 py-16 md:py-24">
      <Container className="max-w-5xl">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <Title>O difícil não é o preço, é colocar para funcionar</Title>
            <p className="mt-5 text-lg leading-relaxed text-gray-400">
              Para usar a API oficial, a Meta pede três coisas, e é aqui que muita empresa trava:
            </p>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/10 bg-gray-900/70 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-sm font-semibold text-gray-300">
                  {i + 1}
                </span>
                <p className="mt-4 text-lg font-semibold text-white">{s.title}</p>
                <p className="mt-1 text-gray-400">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col items-center gap-5 rounded-2xl border border-brand-500/40 bg-brand-500/10 p-6 text-center md:flex-row md:justify-between md:p-7 md:text-left">
            <p className="text-xl font-semibold text-white md:text-2xl">Nós fazemos tudo isso com você, de graça</p>
            <WhatsappButton source={source} text={IMPLANT_TEXT} className={PRIMARY_BTN}>
              Quero a implantação grátis
            </WhatsappButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// 5. Preço: o único lugar da página com o preço do Sales Flow.
export function ApiPricing({ source }: { source: string }) {
  const plan = PRECO_PLANO_API === null ? "[DEFINIR: valor do plano]" : brl(PRECO_PLANO_API);
  const items = [
    { label: "Implantação", value: "Grátis", strong: true },
    { label: "Mensagens da Meta", value: "Você paga direto à Meta" },
    { label: "Disparos e automações", value: `${brl(PRECO_DISPARO_API)} cada` },
  ];
  return (
    <section id="precos" className="border-t border-white/10 bg-gray-950 py-16 md:py-20">
      <Container className="max-w-xl">
        <Reveal>
          <div className="rounded-2xl border border-brand-500/40 bg-gray-900 p-7 shadow-[0_20px_50px_-20px_rgba(22,163,74,0.35)]">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-400">
              Sales Flow com API oficial
            </p>
            <p className="mt-4 flex flex-wrap items-baseline gap-2">
              <span className="text-5xl font-bold tracking-[-0.03em] text-white">
                <Txt>{plan}</Txt>
              </span>
              <span className="text-gray-400">por mês</span>
            </p>
            <dl className="mt-6 divide-y divide-white/10 border-t border-white/10">
              {items.map((it) => (
                <div key={it.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-[15px] text-gray-400">{it.label}</dt>
                  <dd
                    className={`text-[15px] sm:text-right ${it.strong ? "font-semibold text-brand-400" : "text-gray-200"}`}
                  >
                    {it.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col">
              <WhatsappButton source={source} text={IMPLANT_TEXT} className={PRIMARY_BTN}>
                Quero a implantação grátis
              </WhatsappButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
