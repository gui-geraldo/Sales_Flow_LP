"use client";

import { useLead } from "@/components/lead/LeadProvider";

// Botões das páginas do plano de captação (25/11/2026). Tudo passa pelo
// LeadProvider: código de origem, webhook do n8n e eventos.

export const PRIMARY_BTN =
  "inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded bg-brand-500 px-6 text-[15px] font-semibold text-gray-950 transition-[background-color,transform] duration-200 ease-out hover:bg-brand-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950";

export const SECONDARY_BTN =
  "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded border border-white/15 px-6 text-[15px] font-semibold text-gray-200 transition-[background-color,border-color,transform] duration-200 ease-out hover:border-white/30 hover:bg-white/5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950";

// "Começar por R$ 9,90": checkout da Greenn (lib/checkout.ts).
export function CheckoutButton({
  source,
  className = PRIMARY_BTN,
  children,
}: {
  source: string;
  className?: string;
  children: React.ReactNode;
}) {
  const lead = useLead();
  return (
    <button type="button" onClick={() => lead.goToCheckout(source)} className={className}>
      {children}
    </button>
  );
}

// WhatsApp direto com o código. `text` é a mensagem, com {code} onde entra
// o código (string, porque vem de componente do servidor).
export function WhatsappButton({
  source,
  text,
  to,
  className = SECONDARY_BTN,
  children,
}: {
  source: string;
  text?: string;
  to?: "sales" | "ia_demo";
  className?: string;
  children: React.ReactNode;
}) {
  const lead = useLead();
  return (
    <button
      type="button"
      onClick={() =>
        lead.openWhatsapp(source, {
          to,
          text: text ? (code) => text.replace("{code}", code) : undefined,
        })
      }
      className={className}
    >
      {children}
    </button>
  );
}
