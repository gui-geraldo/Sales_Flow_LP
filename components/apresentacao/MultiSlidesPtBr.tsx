import { Logo } from "@/components/Logo";

// Versão pt-BR de MULTIATENDIMENTO, derivada da genérica (GeneralSlidesPtBr.tsx).
// Foco: a equipe toda atendendo no mesmo WhatsApp, num só lugar, mais a IA e a
// integração nativa com a CAD Sistemas (enviar mensagem, nota e boleto ao
// cliente direto do CAD). Pedido do usuário (02/12): NADA de anúncios,
// webhook, rastreamento ou disparos; só equipe, multiatendimento e IA.
// Negócio fictício: "Norte Extintores" (venda, recarga e inspeção de
// extintores, o mesmo ramo dos clientes da CAD). Rótulos das telas tirados do pt.json da
// plataforma (auto_agendador, apps/web): times, nota interna, respostas
// rápidas, Minhas / Não lidas. Nomes, horários e conversas são fictícios.
//
// Regras do material: sem emoji, sem travessão, título sem ponto, nada de
// "CRM", "API", "lead", "pipeline", "omnicanal" (exceção: "número oficial do
// WhatsApp").

// 16:9 na mesma altura da A4 deitada (pedido do usuário, 02/12: estava estreito).
export const MULTI_W = 1411;
export const MULTI_H = 794;
const W = MULTI_W;
const H = MULTI_H;

export function MultiSlidesPtBr() {
  return (
    <div className="slides flex flex-col items-center gap-10 py-10">
      <SlideCover />
      <SlideProblem />
      <SlideTeam />
      <SlideOwnership />
      <SlideAssistant />
      <SlideAgenda />
      <SlideCad />
      <SlideConnect />
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Estrutura comum (igual à DanceSlides)                                     */
/* ------------------------------------------------------------------------ */

function Slide({
  children,
  glow = "78% 45%",
  header,
}: {
  children: React.ReactNode;
  glow?: string;
  /** Troca o cabeçalho padrão (logo da Sales Flow); a capa usa CAD + Sales Flow. */
  header?: React.ReactNode;
}) {
  return (
    <section
      className="slide relative shrink-0 overflow-hidden bg-gray-950 font-sans text-white"
      style={{ width: W, height: H }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(55% 70% at ${glow}, rgba(22,163,74,0.14), transparent 70%)` }}
      />
      {header ?? (
        <header className="absolute left-[56px] top-[28px] z-10 flex items-center gap-2.5">
          <Logo size={28} />
          <span className="text-[18px] font-semibold tracking-tight">Sales Flow</span>
        </header>
      )}
      {children}
    </section>
  );
}

const AREA_TOP = 76;
const AREA_BOTTOM = H - 28;
/** `top` que centraliza um bloco de altura `h` na área útil. */
const vCenter = (h: number) => AREA_TOP + (AREA_BOTTOM - AREA_TOP - h) / 2;

function TextColumn({ width = 420, children }: { width?: number; children: React.ReactNode }) {
  return (
    <div
      className="absolute left-[56px] flex flex-col justify-center"
      style={{ width, top: AREA_TOP, bottom: H - AREA_BOTTOM }}
    >
      {children}
    </div>
  );
}

function Title({ children, size = 50 }: { children: React.ReactNode; size?: number }) {
  return (
    <h2 className="font-semibold leading-[1.06] tracking-[-0.025em]" style={{ fontSize: size }}>
      {children}
    </h2>
  );
}

/** Tópicos; `compact` para slides com 5 tópicos (cabe sem encolher a tela). */
function Bullets({ items, compact = false }: { items: React.ReactNode[]; compact?: boolean }) {
  return (
    <ul className={compact ? "mt-7 space-y-3.5" : "mt-9 space-y-5"}>
      {items.map((item, i) => (
        <li
          key={i}
          className={["flex gap-3.5 text-gray-300", compact ? "text-[20px] leading-[1.3]" : "text-[25px] leading-[1.32]"].join(" ")}
        >
          <span
            className={["shrink-0 rounded-full bg-brand-500", compact ? "mt-[10px] h-2 w-2" : "mt-[12px] h-2.5 w-2.5"].join(" ")}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Tela da plataforma desenhada com `designW` px e ampliada até `width`. */
function Screen({
  designW,
  designH,
  width,
  className,
  style,
  children,
}: {
  designW: number;
  designH: number;
  width: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const scale = width / designW;
  return (
    <div className={className} style={{ width, height: designH * scale, ...style }}>
      <div
        className="font-sans text-slate-900"
        style={{ width: designW, height: designH, transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        {children}
      </div>
    </div>
  );
}

const SCREEN_SHADOW = "shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]";

function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  return (parts.length >= 2 ? parts[0][0] + parts[1][0] : name.slice(0, 2)).toUpperCase();
}

function ContactAvatar({ name, tone = "slate" }: { name: string; tone?: "slate" | "brand" }) {
  return (
    <span
      className={[
        "flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full text-[11px] font-semibold",
        tone === "brand" ? "bg-brand-100 text-brand-800" : "bg-slate-300 text-slate-700",
      ].join(" ")}
    >
      {initials(name)}
    </span>
  );
}

function AiAvatar() {
  // eslint-disable-next-line @next/next/no-img-element -- arquivo estático em public/
  return <img src="/mockup/ai-avatar.png" alt="" className="h-7 w-7 shrink-0 rounded-full object-cover" />;
}

/* ------------------------------------------------------------------------ */
/* Canais                                                                    */
/* ------------------------------------------------------------------------ */

type Channel = "whatsapp" | "instagram" | "facebook";
const CHANNEL_LABEL: Record<Channel, string> = { whatsapp: "WhatsApp", instagram: "Instagram", facebook: "Facebook" };

function ChannelIcon({ channel, size = 14 }: { channel: Channel; size?: number }) {
  if (channel === "whatsapp") {
    return (
      <span className="flex shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white" style={{ width: size, height: size }}>
        <svg viewBox="0 0 24 24" width={size * 0.66} height={size * 0.66} fill="currentColor">
          <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm4.6 12.5c-.2.6-1.1 1.1-1.6 1.1-.4 0-.9.2-3-.6-2.5-1-4.1-3.6-4.2-3.8-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.2.1.7-.2 1.3Z" />
        </svg>
      </span>
    );
  }
  if (channel === "instagram") {
    return (
      <span
        className="flex shrink-0 items-center justify-center rounded-[30%] text-white"
        style={{ width: size, height: size, background: "linear-gradient(45deg,#f9a825,#e91e63 55%,#7b1fa2)" }}
      >
        <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62} fill="none" stroke="currentColor" strokeWidth={2.4}>
          <rect x="4" y="4" width="16" height="16" rx="5" />
          <circle cx="12" cy="12" r="3.6" />
        </svg>
      </span>
    );
  }
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full bg-[#1877F2] text-white" style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6} fill="currentColor">
        <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7H16l.6-4h-3.1V9c0-.6.4-1 1-1Z" />
      </svg>
    </span>
  );
}


// Laço "infinito" da Meta: lemniscata suave calculada (laços mais altos que
// largos, como no símbolo), em vez de curva desenhada à mão.
const META_LOOP = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * Math.PI * 2;
    const d = 1 + Math.sin(t) ** 2;
    const x = 32 + (26 * Math.cos(t)) / d;
    const y = 18 + (26 * Math.sin(t) * Math.cos(t) * 1.45) / d;
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
})();

/** Só o símbolo da Meta, com `height` px de altura. */
function MetaGlyph({ height }: { height: number }) {
  return (
    <svg viewBox="0 0 64 36" height={height} width={(height * 64) / 36} aria-hidden className="shrink-0">
      <path d={META_LOOP} fill="none" stroke="#0573F0" strokeWidth={6.5} strokeLinejoin="round" />
    </svg>
  );
}

/** "G" colorido do Google. */
function GoogleGlyph({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden className="shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** Selo da Meta: símbolo + nome, em pílula branca. */
function MetaIcon({ height = 34 }: { height?: number }) {
  return (
    <span
      className="flex items-center gap-1.5 rounded-full bg-white pl-2.5 pr-3.5"
      style={{ height }}
      aria-label="Meta"
    >
      <MetaGlyph height={height * 0.62} />
      <span className="text-[17px] font-semibold tracking-tight text-[#1c2b33]">Meta</span>
    </span>
  );
}


function FormGlyph() {
  return (
    <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] bg-sky-500 text-white">
      <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
        <rect x="5" y="3.5" width="14" height="17" rx="2" />
        <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" />
      </svg>
    </span>
  );
}

/* ------------------------------------------------------------------------ */
/* Conversa (painel da /inbox)                                               */
/* ------------------------------------------------------------------------ */

type ChatItem =
  | { kind: "date"; text: string }
  | { kind: "msg"; dir: "in"; text: string; time: string }
  | { kind: "audio"; duration: string; time: string }
  | { kind: "msg"; dir: "out"; by: "ai" | string; text: string; time: string }
  | { kind: "note"; title: string; body: string }
  /** Nota interna (só a equipe vê), como o modo "Nota interna" da /inbox. */
  | { kind: "internal"; by: string; text: string; time: string }
  /** Arquivo enviado ao cliente (PDF de nota ou boleto). */
  | { kind: "doc"; dir: "out"; by: string; file: string; detail: string; time: string };

function ChatPanel({
  contact,
  channel = "whatsapp",
  items,
  ai,
  assignee,
  assigneeMenu,
  className,
}: {
  contact: string;
  channel?: Channel;
  items: ChatItem[];
  ai: boolean;
  assignee?: string;
  /** Lista de pessoas do seletor "Asignado a:", aberto por cima da conversa. */
  assigneeMenu?: string[];
  className?: string;
}) {
  let prevKey: string | null = null;
  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-sm ${className ?? ""}`}
    >
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 px-1 py-0.5">
          <ContactAvatar name={contact} />
          <div className="min-w-0">
            <div className="truncate text-sm font-medium leading-tight">{contact}</div>
            <div className="flex items-center gap-1 truncate text-[11px] uppercase text-slate-400">
              <ChannelIcon channel={channel} size={11} />
              {CHANNEL_LABEL[channel]}
              {!assignee && " · Recepção"}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {assignee && (
            <span
              className={[
                "flex items-center gap-1.5 rounded-full border bg-white px-2.5 py-1 text-xs text-slate-600",
                assigneeMenu ? "border-brand-500 ring-2 ring-brand-500/20" : "border-slate-200",
              ].join(" ")}
            >
              <span className="text-slate-400">Atribuído a:</span>
              <span className="font-medium text-slate-800">{assignee}</span>
              {assigneeMenu && (
                <svg viewBox="0 0 24 24" width={11} height={11} fill="none" stroke="currentColor" strokeWidth={2.4} className="text-slate-400">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              )}
            </span>
          )}
          {ai ? (
            <span className="flex items-center gap-2 rounded-full border border-green-600 bg-green-600 px-3 py-1.5 text-xs font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-white" />
              IA ativa
            </span>
          ) : (
            <span className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              IA desativada
            </span>
          )}
        </div>
      </header>

      {assigneeMenu && (
        <div className="absolute right-[118px] top-[46px] z-10 w-[170px] overflow-hidden rounded-[10px] border border-slate-200 bg-white py-1 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.35)]">
          <p className="px-3 pb-1 pt-1.5 text-[10px] font-semibold uppercase text-slate-400">Responsável</p>
          {assigneeMenu.map((person) => {
            const selected = person === assignee;
            return (
              <div
                key={person}
                className={["flex items-center gap-2 px-3 py-1.5 text-[13px]", selected ? "bg-brand-50 font-medium text-brand-800" : "text-slate-700"].join(" ")}
              >
                {person === "Ninguém" ? (
                  <span className="h-6 w-6 shrink-0 rounded-full border border-dashed border-slate-300" />
                ) : (
                  <span className="scale-[0.86]">
                    <ContactAvatar name={person} tone={selected ? "brand" : "slate"} />
                  </span>
                )}
                <span className="flex-1">{person}</span>
                {selected && <span className="text-brand-600">✓</span>}
              </div>
            );
          })}
        </div>
      )}

      <div className="mock-chat-bg flex min-h-0 flex-1 flex-col px-4 py-3">
        <div className="space-y-1">
          {items.map((item, i) => {
            if (item.kind === "date") {
              prevKey = null;
              return (
                <div key={i} className="flex justify-center py-1.5">
                  <span className="rounded-[8px] bg-white/80 px-3 py-1 text-[11px] text-slate-500 shadow-sm">{item.text}</span>
                </div>
              );
            }
            if (item.kind === "note") {
              return (
                <div key={i} className="flex justify-center py-1">
                  <span className="flex max-w-full items-center gap-2 rounded-[14px] bg-slate-900 py-1 pl-1 pr-3 text-[12px] leading-snug text-white shadow-[0_8px_22px_-8px_rgba(15,23,42,0.5)]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-[11px] text-brand-400">
                      ✓
                    </span>
                    <span>
                      <span className="font-semibold">{item.title}</span>
                      <span className="text-slate-300"> {item.body}</span>
                    </span>
                  </span>
                </div>
              );
            }
            if (item.kind === "internal") {
              prevKey = null;
              return (
                <div key={i} className="my-1.5 rounded-[8px] border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[12.5px] leading-snug text-amber-950 shadow-sm">
                  <span className="mb-0.5 flex items-center justify-between gap-2 text-[10.5px] font-semibold uppercase text-amber-700">
                    <span>Nota interna · {item.by}</span>
                    <span className="font-normal normal-case text-amber-600/80">{item.time}</span>
                  </span>
                  {item.text}
                </div>
              );
            }
            const mine = (item.kind === "msg" || item.kind === "doc") && item.dir === "out";
            const key = (item.kind === "msg" || item.kind === "doc") && item.dir === "out" ? `out-${item.by}` : "in";
            const startsGroup = prevKey !== key;
            prevKey = key;
            const author = (item.kind === "msg" || item.kind === "doc") && item.dir === "out" ? item.by : null;
            return (
              <div
                key={i}
                className={["flex min-w-0 items-end gap-2", mine ? "justify-end" : "justify-start", startsGroup ? "mt-2" : ""].join(" ")}
              >
                {!mine && (startsGroup ? <ContactAvatar name={contact} /> : <span className="w-7 shrink-0" />)}
                <div
                  className={[
                    "relative min-w-0 max-w-[78%] rounded-[8px] px-2.5 py-1.5 text-sm text-slate-800 shadow-sm",
                    mine ? "bg-[#d9fdd3]" : "bg-white",
                    startsGroup && mine ? "rounded-tr-none" : "",
                    startsGroup && !mine ? "rounded-tl-none" : "",
                  ].join(" ")}
                >
                  {author && author !== "ai" && startsGroup && (
                    <span className="block text-[11px] font-semibold text-brand-700">{author}</span>
                  )}
                  {item.kind === "audio" ? (
                    <AudioBubble duration={item.duration} />
                  ) : item.kind === "doc" ? (
                    <DocBubble file={item.file} detail={item.detail} />
                  ) : (
                    <span className="whitespace-pre-wrap break-words">{item.text}</span>
                  )}
                  <span className="ml-2 inline-block translate-y-0.5 whitespace-nowrap text-[10px] text-slate-400">
                    {item.time}
                    {mine && <span className="ml-1 text-[10px] text-sky-500">✓✓</span>}
                  </span>
                </div>
                {mine &&
                  (!startsGroup ? (
                    <span className="w-7 shrink-0" />
                  ) : author === "ai" ? (
                    <AiAvatar />
                  ) : (
                    <ContactAvatar name={author ?? ""} tone="brand" />
                  ))}
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
        <span className="flex min-h-[2.25rem] flex-1 items-center rounded-2xl border border-slate-200 px-4 py-1.5 text-sm text-slate-400 shadow-sm">
          Escreva uma mensagem…
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
          <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/** Arquivo PDF no balão (nota fiscal, boleto). */
function DocBubble({ file, detail }: { file: string; detail: string }) {
  return (
    <span className="mb-0.5 flex w-[230px] items-center gap-2.5 rounded-[6px] bg-black/[0.05] px-2 py-2 align-middle">
      <span className="flex h-9 w-7 shrink-0 items-end justify-center rounded-[3px] bg-red-500 pb-1 text-[8px] font-bold text-white">PDF</span>
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-medium text-slate-800">{file}</span>
        <span className="block text-[11px] text-slate-500">{detail}</span>
      </span>
    </span>
  );
}

/** Mensagem de voz: play, onda e duração (o cliente mandou um áudio). */
function AudioBubble({ duration }: { duration: string }) {
  const bars = [6, 10, 14, 8, 16, 12, 18, 9, 13, 7, 15, 11, 17, 8, 12, 6, 10, 14, 9, 5];
  return (
    <span className="inline-flex items-center gap-2 align-middle">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white">
        <svg viewBox="0 0 24 24" width={11} height={11} fill="currentColor">
          <path d="M7 4v16l13-8z" />
        </svg>
      </span>
      <span className="flex h-5 items-center gap-[2px]">
        {bars.map((h, i) => (
          <span key={i} className={`w-[3px] rounded-full ${i < 7 ? "bg-brand-600" : "bg-slate-300"}`} style={{ height: h }} />
        ))}
      </span>
      <span className="text-[11px] text-slate-500">{duration}</span>
    </span>
  );
}

/* ------------------------------------------------------------------------ */
/* Lista de conversas                                                        */
/* ------------------------------------------------------------------------ */

type Temperature = "cold" | "warm" | "hot";
const TEMPERATURE: Record<Temperature, { label: string; cls: string }> = {
  cold: { label: "Frio", cls: "bg-sky-100 text-sky-700" },
  warm: { label: "Morno", cls: "bg-amber-100 text-amber-700" },
  hot: { label: "Quente", cls: "bg-red-100 text-red-700" },
};

type Row = {
  name: string;
  channel: Channel;
  preview: string;
  time: string;
  out?: boolean;
  unread?: number;
  active?: boolean;
  temperature?: Temperature;
  tag?: { text: string; color: string };
  assignee?: string;
};

function ConversationList({ rows, filter = "Todas", width = 250 }: { rows: Row[]; filter?: "Todas" | "Não lidas"; width?: number }) {
  return (
    <div className="flex shrink-0 flex-col overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-sm" style={{ width }}>
      <div className="space-y-1.5 border-b border-slate-200 p-1.5">
        <span className="flex items-center justify-between rounded-[6px] border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700">
          Todas as caixas (3)
          <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} className="text-slate-400">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
        <div className="flex gap-1">
          {(["Todas", "Minhas", "Não lidas"] as const).map((tab) => (
            <span
              key={tab}
              className={[
                "rounded-full px-2 py-0.5 text-[11px]",
                tab === filter ? "bg-brand-600 font-medium text-white" : "bg-slate-100 text-slate-600",
              ].join(" ")}
            >
              {tab}
            </span>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-slate-100">
        {rows.map((row) => (
          <li
            key={row.name}
            className={[
              "flex items-center gap-2.5 px-2.5 py-2",
              row.active ? "bg-brand-50" : row.unread ? "bg-emerald-50/70" : "bg-white",
            ].join(" ")}
          >
            <span className="relative">
              <ContactAvatar name={row.name} />
              <span className="absolute -bottom-0.5 -right-0.5 rounded-full ring-2 ring-white">
                <ChannelIcon channel={row.channel} size={12} />
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <span className="flex min-w-0 items-center gap-1.5">
                <span className={`block min-w-0 truncate text-sm ${row.unread ? "font-bold" : "font-medium text-slate-700"}`}>
                  {row.name}
                </span>
                {row.assignee && (
                  <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                    {row.assignee}
                  </span>
                )}
              </span>
              <span className={`block truncate text-xs ${row.unread ? "font-semibold text-slate-800" : "text-slate-500"}`}>
                {row.out && "↩ "}
                {row.preview}
              </span>
              <div className="mt-1 flex items-center justify-between gap-1">
                <span className="flex min-w-0 items-center gap-1">
                  {row.tag && (
                    <span className="truncate rounded-full px-1.5 py-0.5 text-[10px] text-slate-800" style={{ backgroundColor: row.tag.color }}>
                      {row.tag.text}
                    </span>
                  )}
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  {row.temperature && (
                    <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${TEMPERATURE[row.temperature].cls}`}>
                      {TEMPERATURE[row.temperature].label}
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400">{row.time}</span>
                  {row.unread ? (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[9px] font-bold text-white">
                      {row.unread}
                    </span>
                  ) : null}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Página 1: capa                                                            */
/* ------------------------------------------------------------------------ */

// Capa no tom da LP (seção "Tudo em um só lugar"): de onde as conversas
// chegam à esquerda (anúncios e formulário entram aqui a pedido do usuário), o painel no meio, o que a equipe resolve à direita.
const COVER_SOURCES: { label: string; icon: React.ReactNode }[] = [
  { label: "CAD Sistemas", icon: <CadGlyph size={26} /> },
  { label: "WhatsApp Vendas", icon: <ChannelIcon channel="whatsapp" size={26} /> },
  { label: "WhatsApp Financeiro", icon: <ChannelIcon channel="whatsapp" size={26} /> },
  { label: "Meta Ads", icon: <MetaGlyph height={16} /> },
  { label: "Google Ads", icon: <GoogleGlyph size={22} /> },
  { label: "Formulário do site", icon: <FormGlyph /> },
];

const COVER_OUTPUTS = [
  { title: "Orçamento enviado pelo CAD", detail: "Ficou no histórico do cliente" },
  { title: "Marina pegou a conversa", detail: "Da fila do time Vendas" },
  { title: "Nota interna para o Paulo", detail: "O cliente não vê" },
  { title: "Respondido às 22:04", detail: "A IA atendeu fora do horário" },
  { title: "Ninguém sem resposta", detail: "Não lidas: zero" },
  { title: "Backup de todas as conversas", detail: "Mesmo se o celular for perdido ou roubado" },
];

const COVER_CHAT: ChatItem[] = [
  { kind: "note", title: "Atribuído a Marina:", body: "time Vendas" },
  { kind: "msg", dir: "in", text: "Oi, preciso recarregar os 18 extintores do condomínio", time: "18:32" },
  { kind: "msg", dir: "out", by: "Marina", text: "Oi, Luciana, aqui é a Marina! São de pó? Quais tamanhos?", time: "18:34" },
  { kind: "msg", dir: "in", text: "Pó, de 4 e 6 kg. Dá para parcelar?", time: "18:35" },
  { kind: "internal", by: "Marina", text: "Paulo, 18 recargas no condomínio e ela quer parcelar. Você assume?", time: "18:36" },
  { kind: "msg", dir: "out", by: "Paulo", text: "Oi, Luciana, aqui é o Paulo. Dá sim, em até 3x. Já te mando o orçamento.", time: "18:38" },
  { kind: "doc", dir: "out", by: "CAD Sistemas", file: "Orcamento_2419.pdf", detail: "18 recargas · em até 3x", time: "18:39" },
  { kind: "note", title: "Enviado pelo CAD:", body: "orçamento 2.419" },
];

/** Logo da CAD Sistemas (arquivo enviado pelo usuário, recortado), em fundo branco. */
function CadGlyph({ size }: { size: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-[6px] bg-white px-1.5"
      style={{ height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- arquivo estático em public/ */}
      <img src="/apresentacao/cad-logo.png" alt="CAD Sistemas" className="block" style={{ height: size * 0.5 }} />
    </span>
  );
}

/** Vermelho do logo da CAD (tirado do arquivo). */
const CAD_RED = "#E20A29";

/** Capa: quem vê é a CAD, então ela vem primeiro (pedido do usuário, 02/12). */
function CoverLockup() {
  return (
    <header className="absolute left-[56px] right-[56px] z-10 flex items-center gap-7" style={{ top: 34 }}>
      <span className="flex shrink-0 items-center gap-4">
        <span className="flex h-[56px] items-center justify-center rounded-[12px] bg-white px-4">
          {/* eslint-disable-next-line @next/next/no-img-element -- arquivo estático em public/ */}
          <img src="/apresentacao/cad-logo.png" alt="CAD Sistemas" className="block" style={{ height: 30 }} />
        </span>
        <span className="text-[28px] font-light leading-none text-gray-500">+</span>
        <span className="flex items-center gap-2.5">
          <Logo size={38} />
          <span className="whitespace-nowrap text-[24px] font-semibold tracking-tight">Sales Flow</span>
        </span>
      </span>
      <span className="h-[72px] w-px shrink-0 bg-white/15" />
      <h2 className="font-semibold leading-[1.1] tracking-[-0.025em]" style={{ fontSize: 38 }}>
        A equipe toda atendendo num só lugar,
        <br />
        integrado ao <span style={{ color: CAD_RED }}>CAD Sistemas</span>
      </h2>
    </header>
  );
}

// Geometria do diagrama (px da folha).
const HUB_TOP = 132;
const HUB_BOTTOM = AREA_BOTTOM;
const HUB_H = HUB_BOTTOM - HUB_TOP;
const SRC_X0 = 56;
const SRC_X1 = 326;
const PANEL_X0 = 400;
const PANEL_W = 480;
const PANEL_X1 = PANEL_X0 + PANEL_W;
const OUT_X0 = 950;
const OUT_X1 = W - 56;
const HUB_MID = HUB_TOP + HUB_H / 2;
const rowCenter = (i: number, n: number) => HUB_TOP + ((i + 0.5) * HUB_H) / n;

function SlideCover() {
  return (
    <Slide glow="50% 70%" header={<CoverLockup />}>


      {/* Linhas: cada fonte entra no painel; do painel sai cada resultado. */}
      <svg className="pointer-events-none absolute inset-0" width={W} height={H} aria-hidden>
        {COVER_SOURCES.map((_, i) => {
          const y = rowCenter(i, COVER_SOURCES.length);
          const mx = (SRC_X1 + PANEL_X0) / 2;
          return (
            <path
              key={`s${i}`}
              d={`M ${SRC_X1} ${y} C ${mx} ${y}, ${mx} ${HUB_MID}, ${PANEL_X0} ${HUB_MID}`}
              fill="none"
              stroke="rgba(34,197,94,0.45)"
              strokeWidth={1.6}
            />
          );
        })}
        {COVER_OUTPUTS.map((_, i) => {
          const y = rowCenter(i, COVER_OUTPUTS.length);
          const mx = (PANEL_X1 + OUT_X0) / 2;
          return (
            <path
              key={`o${i}`}
              d={`M ${PANEL_X1} ${HUB_MID} C ${mx} ${HUB_MID}, ${mx} ${y}, ${OUT_X0} ${y}`}
              fill="none"
              stroke="rgba(34,197,94,0.45)"
              strokeWidth={1.6}
            />
          );
        })}
      </svg>

      {COVER_SOURCES.map((s, i) => (
        <div
          key={s.label}
          className="absolute flex h-[50px] -translate-y-1/2 items-center gap-3 rounded-[14px] border px-4"
          style={{
            left: SRC_X0,
            width: SRC_X1 - SRC_X0,
            top: rowCenter(i, COVER_SOURCES.length),
            borderColor: i === 0 ? "rgba(226,10,41,0.7)" : "rgba(255,255,255,0.1)",
            background: i === 0 ? "rgba(226,10,41,0.14)" : "rgba(255,255,255,0.05)",
          }}
        >
          <span className="flex min-w-[30px] shrink-0 justify-center">{s.icon}</span>
          <span className="whitespace-nowrap text-[16px] font-medium text-white">{s.label}</span>
        </div>
      ))}

      <Screen
        designW={PANEL_W}
        designH={HUB_H}
        width={PANEL_W}
        className={`absolute z-10 rounded-[12px] ring-2 ring-brand-500/50 ${SCREEN_SHADOW}`}
        style={{ left: PANEL_X0, top: HUB_TOP }}
      >
        <ChatPanel contact="Luciana Ramos" items={COVER_CHAT} ai={false} assignee="Paulo" className="h-full" />
      </Screen>

      {COVER_OUTPUTS.map((o, i) => (
        <div
          key={o.title}
          className={[
            "absolute flex -translate-y-1/2 items-start gap-3 rounded-[14px] border px-4 py-3",
            i === 0 ? "" : "border-brand-500/30 bg-brand-500/[0.08]",
          ].join(" ")}
          style={{
            left: OUT_X0,
            width: OUT_X1 - OUT_X0,
            top: rowCenter(i, COVER_OUTPUTS.length),
            ...(i === 0 ? { borderColor: "rgba(226,10,41,0.7)", background: "rgba(226,10,41,0.14)" } : {}),
          }}
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-[11px] font-bold text-white">
            ✓
          </span>
          <span className="min-w-0">
            <span className="block text-[16px] font-semibold leading-tight text-white">{o.title}</span>
            <span className="mt-0.5 block text-[13.5px] leading-snug text-gray-400">{o.detail}</span>
          </span>
        </div>
      ))}
    </Slide>
  );
}

/* ------------------------------------------------------------------------ */
/* Página 2: o problema                                                      */
/* ------------------------------------------------------------------------ */

const UNANSWERED = [
  { name: "Luciana", text: "Alguém vai me responder?", time: "17:47", unread: 3 },
  { name: "Ana", text: "Já mandei o comprovante ontem", time: "17:15", unread: 1 },
  { name: "Carlos", text: "Duas pessoas me passaram preços diferentes", time: "16:58", unread: 2 },
  { name: "Valéria", text: "Cadê o orçamento da recarga?", time: "16:30", unread: 1 },
  { name: "Diego", text: "Meu extintor vence este mês, e agora?", time: "Ontem", unread: 2 },
  { name: "Rosa", text: "Quem está falando comigo?", time: "Ontem", unread: 1 },
  { name: "Mariana", text: "O técnico vem hoje ou não?", time: "Sábado", unread: 1 },
];

function SlideProblem() {
  return (
    <Slide>
      <TextColumn width={720}>
        <Title>Um celular para a equipe toda não dá conta</Title>
        <div className="mt-9 space-y-1.5 text-[27px] leading-[1.4] text-gray-300">
          <p>Duas pessoas respondem o mesmo cliente.</p>
          <p>Outro fica sem resposta, porque cada um achou que o colega ia responder.</p>
          <p className="font-semibold text-white">E quando alguém sai da empresa, as conversas vão junto.</p>
        </div>
      </TextColumn>

      {/* Celular inteiro dentro da folha (antes passava da borda e cortava no meio de uma linha). */}
      <div className="absolute left-[880px]" style={{ top: vCenter(714) }}>
        <div
          className="rounded-[52px] border border-white/10 bg-[#1b1e23] p-[12px] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
          style={{ width: 420 }}
        >
          <div className="h-[690px] overflow-hidden rounded-[42px] bg-white">
            <div className="px-6 pb-3 pt-6">
              <div className="flex items-center justify-between text-[14px] font-semibold text-slate-900">
                <span>17:52</span>
                <span className="h-2 w-10 rounded-full bg-slate-900/80" />
              </div>
              <p className="mt-4 text-[28px] font-bold text-slate-900">Conversas</p>
            </div>
            <ul>
              {UNANSWERED.map((c) => (
                <li key={c.name} className="flex items-center gap-3.5 border-t border-slate-100 px-6 py-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[17px] font-semibold text-slate-600">
                    {initials(c.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[18px] font-semibold text-slate-900">{c.name}</span>
                      <span className="shrink-0 text-[13px] font-medium text-[#25D366]">{c.time}</span>
                    </span>
                    <span className="mt-0.5 flex items-center justify-between gap-2">
                      <span className="truncate text-[15px] text-slate-500">{c.text}</span>
                      <span className="flex h-[22px] min-w-[22px] shrink-0 items-center justify-center rounded-full bg-[#25D366] px-1.5 text-[12px] font-bold text-white">
                        {c.unread}
                      </span>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------------ */
/* Página 3: a assistente (configuração + conversa)                          */
/* ------------------------------------------------------------------------ */

const AI_FIELDS = [
  { label: "Objetivo", text: "Tirar as dúvidas dos clientes e agendar a visita técnica para recarga ou inspeção." },
  { label: "Quem é o assistente", text: "Você se chama Sofia, assistente da Norte Extintores. É simpática e responde com frases curtas." },
  { label: "Sobre a empresa", text: "Venda, recarga e manutenção de extintores em São Paulo. Segunda a sexta, das 8:00 às 18:00." },
  { label: "O que faz", text: "Informa preços: recarga de pó 4 kg R$ 45, pó 6 kg R$ 60, teste hidrostático R$ 60. Retira e entrega no local." },
  { label: "O que NÃO faz", text: "Não dá desconto. Não promete prazo de vistoria do Corpo de Bombeiros. Não fala de concorrentes.", warn: true },
];

function AiConfigScreen() {
  return (
    <main className="h-full overflow-hidden rounded-[12px] border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold">Assistente de IA</h1>
          <p className="text-[11px] text-slate-500">Configure o que o assistente faz, em seções curtas.</p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-medium text-brand-700">
          <span className="relative h-3.5 w-6 rounded-full bg-brand-600">
            <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-white" />
          </span>
          Ligada
        </span>
      </div>
      <div className="mt-3 flex gap-4 border-b border-slate-200 text-[12px]">
        <span className="border-b-2 border-brand-600 pb-1.5 font-medium text-slate-900">Assistente</span>
        <span className="pb-1.5 text-slate-400">Comandos</span>
        <span className="pb-1.5 text-slate-400">Ferramentas</span>
      </div>
      <div className="mt-3 space-y-2.5">
        {AI_FIELDS.map((f) => (
          <div key={f.label}>
            <p className={`text-[11px] font-semibold ${f.warn ? "text-red-600" : "text-slate-600"}`}>{f.label}</p>
            <p
              className={[
                "mt-1 rounded-[8px] border px-2.5 py-1.5 text-[12px] leading-snug",
                f.warn ? "border-red-200 bg-red-50/60 text-slate-800" : "border-slate-200 text-slate-700",
              ].join(" ")}
            >
              {f.text}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}

const ASSISTANT_CHAT: ChatItem[] = [
  { kind: "date", text: "Hoje" },
  { kind: "msg", dir: "in", text: "Oi, quanto custa a recarga do extintor de 6 kg?", time: "22:41" },
  {
    kind: "msg",
    dir: "out",
    by: "ai",
    text: "Oi, Luciana! A recarga do extintor de pó de 6 kg custa R$ 60.",
    time: "22:41",
  },
  { kind: "audio", duration: "0:14", time: "22:43" },
  {
    kind: "msg",
    dir: "out",
    by: "ai",
    text: "Entendi, você quer saber se fica sem extintor. Não fica: deixamos um reserva enquanto o seu está na recarga.",
    time: "22:43",
  },
  { kind: "msg", dir: "in", text: "Prefiro falar com uma pessoa", time: "22:45" },
  { kind: "msg", dir: "out", by: "ai", text: "Claro, vou te passar para alguém da equipe.", time: "22:45" },
  { kind: "note", title: "Passou para a equipe:", body: "recarga de 6 kg, R$ 60, perguntou sobre extintor reserva" },
];

function SlideAssistant() {
  return (
    <Slide glow="72% 50%">
      <TextColumn width={560}>
        <Title size={46}>A IA atende junto com a equipe</Title>
        <Bullets
          compact
          items={[
            "Responde na hora, inclusive à noite e no fim de semana, da forma que você escolher",
            "Você ensina o que dizer e o que NÃO dizer: preços, prazos, horários, nada de desconto",
            "Entende áudios",
            "Liga ou desliga em cada conversa, com um clique",
            "Se o cliente pede para falar com uma pessoa, passa a conversa para a equipe com um resumo",
          ]}
        />
      </TextColumn>
      <Screen
        designW={430}
        designH={500}
        width={370}
        className={`absolute left-[650px] rounded-[12px] ${SCREEN_SHADOW}`}
        style={{ top: 96 }}
      >
        <AiConfigScreen />
      </Screen>
      <Screen
        designW={430}
        designH={600}
        width={400}
        className={`absolute right-[36px] z-10 rounded-[12px] ${SCREEN_SHADOW}`}
        style={{ top: vCenter(600 * (400 / 430)) + 20 }}
      >
        <ChatPanel contact="Luciana Ramos" items={ASSISTANT_CHAT} ai className="h-full" />
      </Screen>
    </Slide>
  );
}

/* ------------------------------------------------------------------------ */
/* Página 4: agenda                                                          */
/* ------------------------------------------------------------------------ */

const AGENDA_CHAT: ChatItem[] = [
  { kind: "date", text: "Hoje" },
  { kind: "msg", dir: "in", text: "Quero agendar a inspeção dos extintores da loja", time: "21:10" },
  {
    kind: "msg",
    dir: "out",
    by: "ai",
    text: "Claro! Tenho estes horários livres:\n• Quinta 12, 10:00\n• Quinta 12, 16:30\n• Sexta 13, 11:00\nQual você prefere?",
    time: "21:10",
  },
  { kind: "msg", dir: "in", text: "Quinta às 16:30", time: "21:12" },
  {
    kind: "msg",
    dir: "out",
    by: "ai",
    text: "Pronto, Valéria. A visita técnica ficou marcada para quinta, dia 12, às 16:30. O técnico confirma por aqui.",
    time: "21:12",
  },
  { kind: "note", title: "Agendado no Google Agenda:", body: "inspeção, quinta 12, 16:30" },
];

// Novembro de 2026: 12 = quinta, 13 = sexta, 14 = sábado. Horários livres
// batem com a conversa: quinta 10:00 e 16:30, sexta 11:00.
const CAL_DAYS = ["Qui 12", "Sex 13", "Sáb 14"];
const CAL_EVENT_DAY = 0;
const CAL_START = 9;
const CAL_END = 18;
const CAL_EVENTS: { day: number; start: number; end: number; title: string; isNew?: boolean }[] = [
  { day: 0, start: 9, end: 10, title: "Retirada" },
  { day: 0, start: 11, end: 12, title: "Inspeção" },
  { day: 0, start: 14, end: 15.5, title: "Instalação" },
  { day: 0, start: 16.5, end: 17.5, title: "Inspeção · Valéria Souza", isNew: true },
  { day: 1, start: 9.5, end: 10.5, title: "Entrega" },
  { day: 1, start: 12, end: 13, title: "Inspeção" },
  { day: 1, start: 15, end: 16.5, title: "Retirada" },
  { day: 2, start: 9, end: 10, title: "Entrega" },
  { day: 2, start: 11, end: 12.5, title: "Instalação" },
  { day: 2, start: 15, end: 16, title: "Inspeção" },
  { day: 2, start: 16.5, end: 17.5, title: "Retirada" },
];

function CalendarScreen() {
  const hourH = 44;
  const hours = Array.from({ length: CAL_END - CAL_START }, (_, i) => CAL_START + i);
  return (
    <main className="flex h-full flex-col overflow-hidden rounded-[12px] border border-slate-200 bg-white">
      <div className="flex items-center gap-2.5 border-b border-slate-200 px-4 py-2.5">
        <span className="flex h-7 w-7 flex-col overflow-hidden rounded-[6px] border border-slate-200 text-center">
          <span className="h-2 bg-[#1a73e8]" />
          <span className="text-[11px] font-bold leading-[18px] text-[#1a73e8]">12</span>
        </span>
        <span className="text-[15px] text-slate-700">Google Agenda</span>
        <span className="ml-auto text-[12px] font-medium text-slate-600">novembro</span>
      </div>
      <div className="flex border-b border-slate-200 pl-[44px]">
        {CAL_DAYS.map((d, i) => (
          <div key={d} className={`flex-1 py-1.5 text-center text-[12px] ${i === CAL_EVENT_DAY ? "font-semibold text-[#1a73e8]" : "text-slate-500"}`}>
            {d}
          </div>
        ))}
      </div>
      <div className="relative flex-1">
        {hours.map((h, i) => (
          <div key={h} className="absolute left-0 right-0 border-t border-slate-100" style={{ top: i * hourH }}>
            <span className="absolute left-2 -translate-y-1/2 bg-white px-0.5 text-[10px] text-slate-400">{h}:00</span>
          </div>
        ))}
        <div className="absolute bottom-0 left-[44px] right-0 top-0 flex">
          {CAL_DAYS.map((d, day) => (
            <div key={d} className="relative flex-1 border-l border-slate-100">
              {CAL_EVENTS.filter((e) => e.day === day).map((e) => (
                <div
                  key={e.title + e.start}
                  className={[
                    "absolute left-1 right-1 overflow-hidden rounded-[6px] px-1.5 py-1 text-[10.5px] leading-tight",
                    e.isNew
                      ? "z-10 bg-brand-600 font-semibold text-white ring-2 ring-brand-300 ring-offset-1"
                      : "bg-[#e8f0fe] text-[#1967d2]",
                  ].join(" ")}
                  style={{ top: (e.start - CAL_START) * hourH + 1, height: (e.end - e.start) * hourH - 3 }}
                >
                  {e.title}
                  <span className={`block text-[9.5px] font-normal ${e.isNew ? "text-white/85" : "text-[#1967d2]/70"}`}>
                    {fmtHour(e.start)} às {fmtHour(e.end)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function fmtHour(h: number) {
  const m = Math.round((h % 1) * 60);
  return `${Math.floor(h)}:${m.toString().padStart(2, "0")}`;
}

function SlideAgenda() {
  return (
    <Slide glow="72% 50%">
      <TextColumn width={560}>
        <Title size={48}>A assistente marca a visita técnica sozinha</Title>
        <Bullets
          items={[
            "Oferece só os horários livres",
            "Agenda direto no Google Agenda da empresa",
            "Pode agendar sozinha ou só sugerir horários para a equipe confirmar",
            "Nunca marca duas visitas no mesmo horário",
          ]}
          compact
        />
      </TextColumn>
      <Screen
        designW={420}
        designH={560}
        width={350}
        className={`absolute left-[650px] z-10 rounded-[12px] ${SCREEN_SHADOW}`}
        style={{ top: vCenter(560 * (350 / 420)) }}
      >
        <ChatPanel contact="Valéria Souza" items={AGENDA_CHAT} ai className="h-full" />
      </Screen>
      <Screen
        designW={400}
        designH={500}
        width={350}
        className={`absolute right-[36px] rounded-[12px] ${SCREEN_SHADOW}`}
        style={{ top: vCenter(500 * (350 / 400)) + 18 }}
      >
        <CalendarScreen />
      </Screen>
    </Slide>
  );
}

/* ------------------------------------------------------------------------ */
/* Página 5: a equipe toda numa bandeja                                      */
/* ------------------------------------------------------------------------ */

const UNREAD_ROWS: Row[] = [
  { name: "Ana Vieira", channel: "whatsapp", preview: "Sim, por favor", time: "18:44", unread: 1, active: true, temperature: "hot", assignee: "Marina", tag: { text: "Orçamento", color: "#c4b5fd" } },
  { name: "Carlos Mendes", channel: "whatsapp", preview: "Vocês atendem aos sábados?", time: "18:31", unread: 1, temperature: "cold" },
  { name: "Rosa Queiroz", channel: "whatsapp", preview: "Dá para parcelar?", time: "18:20", unread: 2, temperature: "warm", assignee: "Paulo" },
  { name: "Diego Pereira", channel: "whatsapp", preview: "Quero a manutenção anual", time: "17:55", unread: 3, temperature: "warm" },
  { name: "Mariana Dias", channel: "whatsapp", preview: "Me manda o endereço de novo?", time: "17:12", unread: 1, temperature: "cold", assignee: "Carla" },
  { name: "Jorge Torres", channel: "whatsapp", preview: "Preciso remarcar a inspeção", time: "16:40", unread: 1, temperature: "warm", assignee: "Paulo" },
  { name: "Gabriela Rios", channel: "whatsapp", preview: "Vocês emitem nota fiscal?", time: "15:08", unread: 2, temperature: "cold" },
];

const TEAM_CHAT: ChatItem[] = [
  { kind: "msg", dir: "in", text: "Oi, vocês fazem orçamento de extintores para a minha loja?", time: "18:38" },
  { kind: "msg", dir: "out", by: "Marina", text: "Oi, Ana, aqui é a Marina. Fazemos sim! Posso passar aí sexta às 11:00?", time: "18:41" },
  { kind: "msg", dir: "in", text: "Sim, por favor", time: "18:44" },
];

function SlideTeam() {
  return (
    <Slide glow="72% 50%">
      <TextColumn width={540}>
        <Title size={48}>Todas as conversas num só lugar</Title>
        <Bullets
          compact
          items={[
            "Todos os números de WhatsApp da empresa chegam na mesma tela",
            "Várias pessoas atendem ao mesmo tempo, cada uma com o seu usuário",
            "Cada conversa fica com uma pessoa da equipe",
            "Filtro de não lidas: dá para ver na hora quem ficou sem resposta",
            "Backup de tudo: mesmo se o celular for perdido, roubado ou apagado, a empresa não perde nenhuma conversa",
          ]}
        />
      </TextColumn>
      <Screen
        designW={720}
        designH={640}
        width={720}
        className={`absolute right-[36px] rounded-[12px] ${SCREEN_SHADOW}`}
        style={{ top: vCenter(640) }}
      >
        <main className="flex h-full gap-3 rounded-[12px] bg-slate-50 p-3">
          <ConversationList rows={UNREAD_ROWS} filter="Não lidas" width={225} />
          <ChatPanel
            contact="Ana Vieira"
            channel="whatsapp"
            items={TEAM_CHAT}
            ai={false}
            assignee="Marina"
            assigneeMenu={["Ninguém", "Você", "Marina", "Paulo", "Carla"]}
            className="min-w-0 flex-1"
          />
        </main>
      </Screen>
    </Slide>
  );
}


/* ------------------------------------------------------------------------ */
/* Página 4: cada conversa tem um responsável (times, nota interna)         */
/* ------------------------------------------------------------------------ */

const TEAMS = [
  { name: "Vendas", queue: 4, people: ["Marina", "Paulo"] },
  { name: "Financeiro", queue: 2, people: ["Carla"] },
  { name: "Suporte", queue: 0, people: ["Jorge", "Ana"] },
];

const OWN_CHAT: ChatItem[] = [
  { kind: "msg", dir: "in", text: "Oi, consigo pagar a recarga no cartão?", time: "10:12" },
  { kind: "internal", by: "Marina", text: "Carla, essa é com o financeiro. Ele é cliente desde março.", time: "10:13" },
  { kind: "note", title: "Passou para:", body: "Carla, time Financeiro" },
  {
    kind: "msg",
    dir: "out",
    by: "Carla",
    text: "Oi, Diego, aqui é a Carla, do financeiro. Consegue sim! Te mando o link agora.",
    time: "10:15",
  },
];

const QUICK_REPLIES = [
  { title: "Link de pagamento", text: "Segue o link para pagar no cartão..." },
  { title: "Prazo da recarga", text: "A recarga fica pronta em até 3 dias úteis..." },
  { title: "Chave Pix", text: "A nossa chave Pix é o CNPJ..." },
];

function TeamsCard() {
  return (
    <div className="flex w-[205px] shrink-0 flex-col overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-sm">
      <p className="border-b border-slate-200 px-3 py-2.5 text-[14px] font-semibold">Times</p>
      <ul className="divide-y divide-slate-100">
        {TEAMS.map((t) => (
          <li key={t.name} className={["px-3 py-2.5", t.name === "Financeiro" ? "bg-brand-50" : ""].join(" ")}>
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-medium">{t.name}</span>
              <span
                className={[
                  "rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                  t.queue ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-500",
                ].join(" ")}
              >
                {t.queue ? `${t.queue} na fila` : "Fila vazia"}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-1">
              {t.people.map((p) => (
                <span key={p} className="scale-[0.82]">
                  <ContactAvatar name={p} tone="brand" />
                </span>
              ))}
              <span className="ml-0.5 text-[11px] text-slate-500">{t.people.join(", ")}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-auto border-t border-slate-200 p-3">
        <p className="text-[10px] font-semibold uppercase text-slate-400">Permissão</p>
        <p className="mt-1 text-[11.5px] leading-snug text-slate-600">Cada pessoa vê só as conversas do time dela</p>
      </div>
    </div>
  );
}

function SlideOwnership() {
  return (
    <Slide glow="72% 50%">
      <TextColumn width={540}>
        <Title size={48}>Cada conversa tem um responsável</Title>
        <Bullets
          compact
          items={[
            "Times como Vendas, Financeiro e Suporte: a conversa cai na fila do time e quem estiver livre pega",
            "Passe a conversa para um colega ou outro time, com o histórico junto",
            "Nota interna: combine com o colega dentro da conversa, sem o cliente ver",
            "Respostas rápidas para as perguntas de sempre",
            "Filtros: Minhas, Não lidas, por time e por etiqueta",
          ]}
        />
      </TextColumn>
      <Screen
        designW={720}
        designH={640}
        width={720}
        className={`absolute right-[36px] rounded-[12px] ${SCREEN_SHADOW}`}
        style={{ top: vCenter(640) }}
      >
        <main className="relative flex h-full gap-3 rounded-[12px] bg-slate-50 p-3">
          <TeamsCard />
          <ChatPanel contact="Diego Pereira" items={OWN_CHAT} ai={false} assignee="Carla" className="min-w-0 flex-1" />
          <div className="absolute bottom-[70px] left-[236px] z-10 w-[300px] overflow-hidden rounded-[10px] border border-slate-200 bg-white py-1 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.35)]">
            <p className="px-3 pb-1 pt-1.5 text-[10px] font-semibold uppercase text-slate-400">Respostas rápidas</p>
            {QUICK_REPLIES.map((q, i) => (
              <div key={q.title} className={["px-3 py-1.5", i === 0 ? "bg-brand-50" : ""].join(" ")}>
                <p className={["text-[13px] font-medium", i === 0 ? "text-brand-800" : "text-slate-800"].join(" ")}>{q.title}</p>
                <p className="truncate text-[11.5px] text-slate-500">{q.text}</p>
              </div>
            ))}
          </div>
        </main>
      </Screen>
    </Slide>
  );
}

/* ------------------------------------------------------------------------ */
/* Página 7: integração nativa com a CAD Sistemas                            */
/* ------------------------------------------------------------------------ */

// A CAD Sistemas faz software para empresas de extintores (oficina, inspeção,
// gestão). Com a integração, um botão dentro do CAD manda mensagem, nota e
// boleto ao cliente pelo WhatsApp da empresa, e a conversa aparece na caixa da
// equipe. A tela do CAD é um print que o usuário mandou (02/12),
// public/apresentacao/cad-sistemas.png; a conversa é fictícia.

const CAD_CHAT: ChatItem[] = [
  { kind: "note", title: "Enviado pelo CAD:", body: "orçamento 2.418" },
  {
    kind: "msg",
    dir: "out",
    by: "CAD Sistemas",
    text: "Olá, Roberto! Segue o orçamento da recarga dos 12 extintores do condomínio (nº 2.418), válido por 15 dias.",
    time: "09:02",
  },
  { kind: "doc", dir: "out", by: "CAD Sistemas", file: "Orcamento_2418.pdf", detail: "1 página · 72 KB", time: "09:02" },
  { kind: "msg", dir: "in", text: "Recebido, obrigado! Pode fazer. Consigo pagar em 2x?", time: "09:40" },
  { kind: "msg", dir: "out", by: "Carla", text: "Consegue sim, Roberto. Já agendo a retirada dos extintores.", time: "09:43" },
];

function SlideCad() {
  return (
    <Slide glow="72% 50%">
      <TextColumn width={470}>
        <span className="mb-4 self-start rounded-full bg-brand-600 px-3 py-1 text-[14px] font-semibold text-white">Novo</span>
        <Title size={44}>Integração nativa com a CAD Sistemas</Title>
        <Bullets
          compact
          items={[
            "Envie mensagem, orçamento e nota fiscal para o cliente sem sair do CAD",
            "Sai direto pelo WhatsApp da empresa, simples assim",
            "A resposta do cliente cai na caixa da equipe",
            "Fica tudo no histórico do cliente, sem baixar PDF e mandar na mão",
          ]}
        />
      </TextColumn>
      {/* eslint-disable-next-line @next/next/no-img-element -- arquivo estático em public/ */}
      <img
        src="/apresentacao/cad-sistemas.png"
        alt="Tela do CAD"
        className={`absolute left-[560px] w-[620px] rounded-[10px] ${SCREEN_SHADOW}`}
        style={{ top: AREA_TOP + 34 }}
      />
      <Screen
        designW={450}
        designH={600}
        width={330}
        className={`absolute right-[36px] z-10 rounded-[12px] ${SCREEN_SHADOW}`}
        style={{ top: H - 28 - 600 * (330 / 450) }}
      >
        <ChatPanel contact="Roberto Lima" items={CAD_CHAT} ai={false} assignee="Carla" className="h-full" />
      </Screen>
    </Slide>
  );
}

/* ------------------------------------------------------------------------ */
/* Página 8: como conecta o WhatsApp                                         */
/* ------------------------------------------------------------------------ */

function SlideConnect() {
  return (
    <Slide glow="50% 40%">
      <div
        className="absolute left-[56px] right-[56px] flex flex-col justify-center"
        style={{ top: AREA_TOP, bottom: H - AREA_BOTTOM }}
      >
        <Title size={46}>Como o WhatsApp é conectado</Title>
        <div className="mt-6 grid grid-cols-2 gap-5">
          <ConnectCard
            title="Número comum"
            visual={<QrPhone />}
            items={[
              "Conecta em minutos lendo um QR code, igual ao WhatsApp Web",
              "Sem custo e sem verificação",
              "Não serve para disparos em massa: a Meta pode bloquear o número",
            ]}
          />
          <ConnectCard
            title="Número oficial do WhatsApp"
            highlight
            visual={<VerifiedProfile />}
            items={[
              "A gente faz tudo, da verificação da página até deixar o número funcionando",
              "Normalmente em 1 dia. Se a página tem histórico com a Meta (uma troca de nome, por exemplo), pode demorar mais",
            ]}
          />
        </div>
        <Screen designW={W - 112} designH={176} width={W - 112} className={`mt-5 rounded-[12px] ${SCREEN_SHADOW}`}>
          <ChannelsScreen />
        </Screen>
      </div>
    </Slide>
  );
}

function ConnectCard({
  title,
  items,
  visual,
  highlight,
}: {
  title: string;
  items: string[];
  visual: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={[
        "flex gap-5 rounded-[20px] border px-6 py-5",
        highlight ? "border-brand-500/50 bg-brand-500/[0.08]" : "border-white/10 bg-white/[0.04]",
      ].join(" ")}
    >
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2.5 text-[23px] font-semibold leading-tight">
          <ChannelIcon channel="whatsapp" size={26} />
          {title}
        </p>
        <ul className="mt-4 space-y-3 text-[18px] leading-snug text-gray-300">
          {items.map((t) => (
            <li key={t} className="flex gap-3">
              <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-brand-500" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex w-[140px] shrink-0 items-center justify-center">{visual}</div>
    </div>
  );
}

// QR decorativo (não aponta para lugar nenhum): três quadrados de canto e
// módulos pseudoaleatórios fixos, para não variar entre renderizações.
function DecorativeQr({ size }: { size: number }) {
  const n = 21;
  const cells: React.ReactNode[] = [];
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!inFinder(x, y) && rand() > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />);
    }
  }
  const finder = (x: number, y: number) => (
    <g key={`f${x}${y}`}>
      <rect x={x} y={y} width={7} height={7} />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="#fff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${n} ${n}`} width={size} height={size} shapeRendering="crispEdges" fill="#0f172a" aria-hidden>
      {cells}
      {finder(0, 0)}
      {finder(n - 7, 0)}
      {finder(0, n - 7)}
    </svg>
  );
}

/** Celular com o QR de "Conectar um aparelho" (número comum). */
function QrPhone() {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#1b1e23] p-[6px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
      <div className="flex h-[200px] w-[112px] flex-col items-center overflow-hidden rounded-[21px] bg-white px-2 pt-4">
        <p className="text-center text-[9px] font-semibold leading-tight text-slate-800">Conectar um aparelho</p>
        <div className="mt-3 rounded-[6px] border border-slate-200 p-1.5">
          <DecorativeQr size={74} />
        </div>
        <p className="mt-2.5 text-center text-[7.5px] leading-snug text-slate-500">
          Aponte a câmera para este QR code
        </p>
        <span className="mt-auto mb-3 h-1 w-10 rounded-full bg-slate-300" />
      </div>
    </div>
  );
}

/** Perfil de empresa verificado (número oficial). */
function VerifiedProfile() {
  return (
    <div className="w-[140px] rounded-[16px] bg-white p-3 text-center shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
      {/* Marca fictícia ("Norte Extintores"): folha em tons de rosé. */}
      <span
        className="mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-full ring-1 ring-[#e3c3b6]"
        style={{ background: "linear-gradient(145deg, #f8ece7 0%, #ecd3c8 100%)" }}
      >
        <svg viewBox="0 0 40 40" width={50} height={50} aria-hidden>
          <path d="M20 7c6.5 4.2 9 9.6 7.4 15.4-1.2 4.4-4.4 7.5-7.4 9.6-3-2.1-6.2-5.2-7.4-9.6C11 16.6 13.5 11.2 20 7Z" fill="#9a5b4c" />
          <path d="M20 12v19" stroke="#f6e7e1" strokeWidth={1.4} strokeLinecap="round" />
          <path d="M20 19c2-1.6 3.6-2.3 5.2-2.6M20 24c-2-1.6-3.6-2.3-5.2-2.6" stroke="#f6e7e1" strokeWidth={1.2} fill="none" strokeLinecap="round" />
        </svg>
      </span>
      <p className="mt-2 flex items-center justify-center gap-1 text-[12px] font-semibold text-slate-900">
        Norte Extintores
        <svg viewBox="0 0 24 24" width={13} height={13} aria-hidden>
          <path
            fill="#25D366"
            d="M12 1.5l2.4 1.8 3-.2 1 2.8 2.5 1.7-.8 2.9.8 2.9-2.5 1.7-1 2.8-3-.2L12 20.5l-2.4-1.8-3 .2-1-2.8-2.5-1.7.8-2.9-.8-2.9 2.5-1.7 1-2.8 3 .2Z"
          />
          <path d="m8 11.5 2.7 2.7L16 9" fill="none" stroke="#fff" strokeWidth={2.2} />
        </svg>
      </p>
      <p className="text-[10px] text-slate-500">Conta comercial</p>
      <p className="mt-2 rounded-full bg-emerald-50 px-2 py-1 text-[9.5px] font-medium text-emerald-700">Número verificado</p>
    </div>
  );
}

/** Configuración > Canales, com os canais conectados. */
const CHANNEL_ROWS: { channel: Channel; title: string; detail: string }[] = [
  { channel: "whatsapp", title: "WhatsApp oficial", detail: "+55 11 9•••• ••12 · Recepção" },
  { channel: "whatsapp", title: "WhatsApp comum", detail: "+55 11 9•••• ••47 · Vendas" },
];

function ChannelsScreen() {
  return (
    <main className="h-full overflow-hidden rounded-[12px] border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-baseline gap-3">
        <h1 className="text-[17px] font-semibold">Canais</h1>
        <p className="text-[12px] text-slate-500">Configurações</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {CHANNEL_ROWS.map((c) => (
          <div key={c.title} className="rounded-[10px] border border-slate-200 bg-white p-3">
            <div className="flex items-center gap-2">
              <ChannelIcon channel={c.channel} size={22} />
              <span className="truncate text-[13.5px] font-semibold">{c.title}</span>
            </div>
            <p className="mt-1.5 truncate text-[12px] text-slate-500">{c.detail}</p>
            <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Conectado
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
