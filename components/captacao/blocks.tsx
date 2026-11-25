import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Logo, Wordmark } from "@/components/Logo";
import { CookieSettingsLink } from "@/components/CookieBanner";
import { DemoCaption } from "@/components/DemoCaption";
import { COMPANY } from "@/lib/legal";

// Blocos das páginas do plano de captação (25/11/2026): /equipe-whatsapp,
// /ia-whatsapp e /custo-api-oficial-whatsapp. Páginas CURTAS, só pt-BR,
// texto direto no conteúdo (content/captacao/*.ts), sem i18n.
// Cada bloco é um <section> filho direto do <main>: é o que o
// startEngagementEvents (lib/track.ts) conta como seção vista.

// Itens ainda sem resposta do usuário, escritos no texto como
// "[DEFINIR: ...]" ou "[CONFIRMAR: ...]", aparecem em amarelo na página para
// ninguém publicar sem ver. Antes do push, nenhum pode sobrar.
const PENDING = /(\[(?:DEFINIR|CONFIRMAR)[^\]]*\])/g;

export function Txt({ children }: { children: string }) {
  const parts = children.split(PENDING);
  if (parts.length === 1) return <>{children}</>;
  return (
    <>
      {parts.map((part, i) =>
        /^\[(?:DEFINIR|CONFIRMAR)/.test(part) ? (
          <mark key={i} className="rounded bg-yellow-300 px-1 text-[0.85em] font-semibold text-black">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function CapHeader({ cta }: { cta: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gray-950/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Logo size={30} />
          <Wordmark />
        </div>
        <div className="hidden sm:block">{cta}</div>
      </Container>
    </header>
  );
}

export function CapHero({
  badge,
  title,
  emphasis,
  subtitle,
  actions,
  note,
  visual,
}: {
  badge: string;
  title: string;
  /** trecho do título em verde */
  emphasis?: string;
  subtitle: string;
  actions?: React.ReactNode;
  note?: string;
  /** tela da plataforma (mockup) ou a calculadora */
  visual: React.ReactNode;
}) {
  const at = emphasis ? title.indexOf(emphasis) : -1;
  const before = at >= 0 ? title.slice(0, at) : title;
  const after = at >= 0 && emphasis ? title.slice(at + emphasis.length) : "";
  return (
    <section
      id="topo"
      className="overflow-x-clip border-b border-white/10 bg-gray-950 selection:bg-brand-500/30 selection:text-white"
    >
      <Container className="grid items-center gap-12 pb-12 pt-10 md:grid-cols-2 md:pb-16 md:pt-14">
        <Reveal>
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
            <span className="h-px w-7 bg-brand-500" aria-hidden="true" />
            {badge}
          </p>
          <h1 className="mt-6 text-[2.25rem] font-bold leading-[1.1] tracking-[-0.03em] text-white md:text-[2.75rem]">
            {before}
            {at >= 0 && <span className="text-brand-400">{emphasis}</span>}
            {after}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-400">{subtitle}</p>
          {/* flex-wrap: se os dois botões não couberem lado a lado, o 2º
              desce inteiro (o texto do botão nunca quebra). */}
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
          {note && (
            <p className="mt-4 text-sm text-gray-500">
              <Txt>{note}</Txt>
            </p>
          )}
        </Reveal>
        <div className="min-w-0">{visual}</div>
      </Container>
    </section>
  );
}

// Moldura da tela animada da plataforma, igual à do SeoHero.
export function MockupFrame({ children }: { children: React.ReactNode }) {
  return (
    <figure
      data-nosnippet
      className="hero-bleed-right overflow-hidden rounded-lg border border-white/10 bg-gray-900 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)]"
    >
      <DemoCaption />
      {children}
    </figure>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl font-bold tracking-[-0.02em] text-white md:text-[2.25rem]">{children}</h2>;
}

export function CapProblem({
  id,
  title,
  items,
  closing,
}: {
  id: string;
  title: string;
  items: string[];
  closing?: string;
}) {
  return (
    <section id={id} className="bg-gray-950 py-14 md:py-20">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionTitle>{title}</SectionTitle>
          <ul className="mt-8 space-y-4">
            {items.map((item) => (
              <li key={item} className="flex gap-3 text-[17px] leading-relaxed text-gray-300">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" aria-hidden="true" />
                <Txt>{item}</Txt>
              </li>
            ))}
          </ul>
          {closing && <p className="mt-8 text-lg leading-relaxed text-gray-400">{closing}</p>}
        </Reveal>
      </Container>
    </section>
  );
}

export type NumberedItem = { title: string; body: string };

export function CapNumbered({
  id,
  title,
  items,
  note,
  visual,
  tone = "dark",
}: {
  id: string;
  title: string;
  items: NumberedItem[];
  note?: string;
  visual?: React.ReactNode;
  tone?: "dark" | "raised";
}) {
  const list = (
    <ol className="mt-8 space-y-6">
      {items.map((item, i) => (
        <li key={item.title} className="flex gap-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-500/40 text-sm font-semibold text-brand-400">
            {i + 1}
          </span>
          <div>
            <p className="text-[17px] font-semibold text-white">
              <Txt>{item.title}</Txt>
            </p>
            <p className="mt-1 leading-relaxed text-gray-400">
              <Txt>{item.body}</Txt>
            </p>
          </div>
        </li>
      ))}
    </ol>
  );

  return (
    <section
      id={id}
      className={`overflow-x-clip border-t border-white/10 py-14 md:py-20 ${tone === "raised" ? "bg-gray-900/40" : "bg-gray-950"}`}
    >
      <Container className={visual ? "grid items-center gap-12 md:grid-cols-2" : "max-w-3xl"}>
        <Reveal>
          <SectionTitle>{title}</SectionTitle>
          {list}
          {note && (
            <p className="mt-8 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-[15px] leading-relaxed text-gray-300">
              <Txt>{note}</Txt>
            </p>
          )}
        </Reveal>
        {visual && <div className="min-w-0">{visual}</div>}
      </Container>
    </section>
  );
}

// "Em 3 passos, hoje mesmo": mais chamativo que a lista numerada (pedido do
// usuário, 25/11/2026). Três cards lado a lado ligados por uma linha verde,
// número grande, e a aula ao vivo como um selo pulsando embaixo.
export function CapSteps({
  id,
  title,
  subtitle,
  items,
  live,
  cta,
}: {
  id: string;
  title: string;
  subtitle?: string;
  items: NumberedItem[];
  /** frase da aula ao vivo */
  live?: string;
  cta?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative overflow-x-clip border-t border-white/10 bg-gray-950 py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/[0.08] blur-3xl"
      />
      <Container className="relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <SectionTitle>{title}</SectionTitle>
            {subtitle && <p className="mt-4 text-lg text-gray-400">{subtitle}</p>}
          </div>
          <ol className="relative mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute left-[16.66%] right-[16.66%] top-10 hidden h-px bg-gradient-to-r from-brand-500/0 via-brand-500/60 to-brand-500/0 md:block"
            />
            {items.map((item, i) => (
              <li
                key={item.title}
                className="relative rounded-2xl border border-white/10 bg-gray-900/70 p-6 pt-5 shadow-[0_20px_40px_-25px_rgba(0,0,0,0.8)] transition-colors hover:border-brand-500/40 md:text-center"
              >
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-gray-950 shadow-[0_0_0_6px_rgba(22,163,74,0.2)] md:mx-auto">
                  {i + 1}
                </span>
                <p className="mt-5 text-xl font-semibold text-white">
                  <Txt>{item.title}</Txt>
                </p>
                <p className="mt-2 leading-relaxed text-gray-400">
                  <Txt>{item.body}</Txt>
                </p>
              </li>
            ))}
          </ol>
          {(live || cta) && (
            <div className="mt-10 flex flex-col items-center gap-6">
              {live && (
                <p className="inline-flex items-center gap-3 rounded-full border border-brand-500/30 bg-brand-500/10 px-5 py-2.5 text-[15px] text-gray-200">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                  </span>
                  <span>
                    <span className="font-semibold text-white">Aula ao vivo toda semana</span>
                    <span className="text-gray-400"> · </span>
                    <Txt>{live}</Txt>
                  </span>
                </p>
              )}
              {cta}
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}

export function CapBullets({ id, title, items }: { id: string; title: string; items: string[] }) {
  return (
    <section id={id} className="border-t border-white/10 bg-gray-950 py-14 md:py-20">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionTitle>{title}</SectionTitle>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 leading-relaxed text-gray-300"
              >
                <span className="mt-0.5 text-brand-400" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <Txt>{item}</Txt>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

export type PlanContent = {
  /** título acima do cartão; o Essencial vai sem (pedido do usuário, 25/11) */
  title?: string;
  name: string;
  firstMonth: string;
  after: string;
  features: string[];
  cta: React.ReactNode;
  note?: React.ReactNode;
};

export function CapPricing({ title, name, firstMonth, after, features, cta, note }: PlanContent) {
  return (
    <section id="precos" className="border-t border-white/10 bg-gray-950 py-14 md:py-20">
      <Container className="max-w-xl">
        <Reveal>
          {title && (
            <div className="mb-10 text-center">
              <SectionTitle>{title}</SectionTitle>
            </div>
          )}
          <div className="rounded-xl border border-brand-500/40 bg-gray-900 p-7 shadow-[0_20px_50px_-20px_rgba(22,163,74,0.35)]">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-400">{name}</p>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-[-0.03em] text-white">{firstMonth}</span>
              <span className="text-gray-400">no 1º mês</span>
            </p>
            <p className="mt-2 text-gray-300">
              <Txt>{after}</Txt>
            </p>
            <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
              {features.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-gray-300">
                  <span className="text-brand-400" aria-hidden="true">
                    ✓
                  </span>
                  <span>
                    <Txt>{f}</Txt>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col">{cta}</div>
          </div>
          {note && <div className="mt-6 text-center text-[15px] leading-relaxed text-gray-400">{note}</div>}
        </Reveal>
      </Container>
    </section>
  );
}

export type FaqContent = { question: string; answer: string };

export function CapFaq({ items }: { items: FaqContent[] }) {
  return (
    <section id="duvidas" className="border-t border-white/10 bg-gray-950 py-14 md:py-20">
      <Container className="max-w-2xl">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-white">Dúvidas</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {items.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[15px] font-semibold text-white">
                {item.question}
                <span className="ml-4 text-gray-500 transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-400">
                <Txt>{item.answer}</Txt>
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CapFinalCta({ title, subtitle, cta }: { title: string; subtitle: string; cta: React.ReactNode }) {
  return (
    <section id="cta" className="border-t border-white/10 bg-gray-950 py-16 md:py-20">
      <Container className="max-w-4xl text-center">
        <Reveal>
          {/* Numa linha só no computador (pedido do usuário); no celular quebra. */}
          <h2 className="text-balance text-3xl font-bold text-white md:whitespace-nowrap">{title}</h2>
          <p className="mt-3 text-gray-400">
            <Txt>{subtitle}</Txt>
          </p>
          <div className="mt-8 flex justify-center">{cta}</div>
        </Reveal>
      </Container>
    </section>
  );
}

// Rodapé mínimo: sem as âncoras da home (que não existem aqui) e sem links
// para outras páginas (a pessoa veio de anúncio; a saída é o botão).
export function CapFooter() {
  return (
    <footer className="border-t border-white/10 bg-gray-950">
      {/* pb-24 no celular: o botão flutuante do WhatsApp cobria o texto. */}
      <Container className="flex flex-col items-center justify-between gap-4 pb-24 pt-8 text-sm text-gray-500 md:flex-row md:pb-8">
        <p>
          &copy; {new Date().getFullYear()} {COMPANY.name}
        </p>
        <div className="flex items-center gap-6">
          <a href="/privacy" className="text-gray-400 hover:text-white">
            Privacidade
          </a>
          <a href="/terms" className="text-gray-400 hover:text-white">
            Termos
          </a>
          <CookieSettingsLink label="Cookies" />
        </div>
      </Container>
    </footer>
  );
}
