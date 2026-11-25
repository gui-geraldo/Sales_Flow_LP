"use client";

import { useEffect, useRef, useState } from "react";
import { useLead } from "@/components/lead/LeadProvider";
import {
  META_ATENDIMENTO_GRATIS,
  META_EXEMPLOS,
  META_PRECO_ATENDIMENTO,
  META_PRECO_MARKETING,
  brlTotal,
  brlUnit,
  int,
  metaCusto,
} from "@/lib/metaPrices";
import { trackCalculatorUse } from "@/lib/track";
import { PRIMARY_BTN } from "./buttons";

// Calculadora da conta da Meta por mês, topo da /custo-api-oficial-whatsapp
// (versão 2, 25/11/2026). Só disparo de marketing e atendimento; preços em
// lib/metaPrices.ts. Umami "calculadora_uso" com a FAIXA do total (nunca o
// valor), quando a pessoa para de mexer e só se a faixa mudou. O botão abre
// o WhatsApp direto com o valor calculado e o código.

type Field = "disparos" | "atendimento";

function totalBucket(total: number) {
  if (total <= 0) return "0";
  if (total < 100) return "ate-100";
  if (total < 500) return "100-500";
  if (total < 2000) return "500-2mil";
  if (total < 10000) return "2mil-10mil";
  return "10mil+";
}

const START = META_EXEMPLOS[1];

export function MetaCostCalculator() {
  const lead = useLead();
  const [counts, setCounts] = useState<Record<Field, number>>({
    disparos: START.disparos,
    atendimento: START.atendimento,
  });
  const touched = useRef(false);
  const lastBucket = useRef("");
  const conta = metaCusto(counts.disparos, counts.atendimento);
  const activeExample = META_EXEMPLOS.find(
    (e) => e.disparos === counts.disparos && e.atendimento === counts.atendimento,
  )?.nome;

  useEffect(() => {
    if (!touched.current) return;
    const timer = window.setTimeout(() => {
      const bucket = totalBucket(conta.total);
      if (bucket === lastBucket.current) return;
      lastBucket.current = bucket;
      trackCalculatorUse(bucket);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [conta.total]);

  const update = (key: Field, raw: string) => {
    touched.current = true;
    const n = Number(raw.replace(/\D/g, "").slice(0, 8)) || 0;
    setCounts((c) => ({ ...c, [key]: n }));
  };

  const fields: { key: Field; label: string; hint: string }[] = [
    { key: "disparos", label: "Disparos por mês", hint: `Promoções e ofertas: ${brlUnit(META_PRECO_MARKETING)} cada` },
    {
      key: "atendimento",
      label: "Atendimento por mês",
      hint: `Quando o cliente chama: ${int(META_ATENDIMENTO_GRATIS)} grátis, depois ${brlUnit(META_PRECO_ATENDIMENTO)} cada`,
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-gray-900 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] md:p-7">
      <p className="text-[15px] font-semibold text-white">Calcule a sua conta</p>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Exemplos prontos">
        <span className="text-xs text-gray-500">Exemplo:</span>
        {META_EXEMPLOS.map((e) => {
          const on = activeExample === e.nome;
          return (
            <button
              key={e.nome}
              type="button"
              aria-pressed={on}
              onClick={() => {
                touched.current = true;
                setCounts({ disparos: e.disparos, atendimento: e.atendimento });
              }}
              className={[
                "h-8 rounded-full border px-3.5 text-[13px] font-medium transition-colors",
                on
                  ? "border-brand-500 bg-brand-500/15 text-brand-300"
                  : "border-white/15 text-gray-300 hover:border-white/30 hover:text-white",
              ].join(" ")}
            >
              {e.nome}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`calc-${f.key}`} className="text-sm font-medium text-gray-200">
              {f.label}
            </label>
            <input
              id={`calc-${f.key}`}
              inputMode="numeric"
              autoComplete="off"
              value={int(counts[f.key])}
              onChange={(e) => update(f.key, e.target.value)}
              onFocus={(e) => e.currentTarget.select()}
              aria-describedby={`calc-${f.key}-hint`}
              // 16px: abaixo disso o iPhone dá zoom ao tocar no campo.
              className="mt-1.5 block h-12 w-full rounded-lg border border-white/15 bg-gray-950 px-3.5 text-lg font-semibold tabular-nums text-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
            />
            <p id={`calc-${f.key}-hint`} className="mt-1.5 text-xs leading-snug text-gray-500">
              {f.hint}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-gray-950/70 p-5" aria-live="polite">
        <p className="text-sm text-gray-400">Sua conta na Meta</p>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="text-4xl font-bold tracking-[-0.02em] text-white tabular-nums md:text-[2.75rem]">
            {brlTotal(conta.total)}
          </span>
          <span className="text-gray-400">por mês</span>
        </p>
        <dl className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-[13px] text-gray-400">
          <div className="flex justify-between gap-3">
            <dt>
              {int(counts.disparos)} disparos × {brlUnit(META_PRECO_MARKETING)}
            </dt>
            <dd className="tabular-nums text-gray-200">{brlTotal(conta.marketing)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>
              {conta.atendimentoPago > 0
                ? `${int(conta.atendimentoPago)} atendimentos acima das ${int(META_ATENDIMENTO_GRATIS)} grátis × ${brlUnit(META_PRECO_ATENDIMENTO)}`
                : `Atendimento dentro das ${int(META_ATENDIMENTO_GRATIS)} grátis`}
            </dt>
            <dd className="tabular-nums text-gray-200">{brlTotal(conta.service)}</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onClick={() =>
          lead.openWhatsapp("apicusto_calculadora", {
            text: (code) =>
              conta.total > 0
                ? `Calculei ${brlTotal(conta.total)}/mês na API oficial e quero a implantação (${code})`
                : `Quero a implantação grátis da API oficial do WhatsApp (${code})`,
          })
        }
        className={`${PRIMARY_BTN} mt-5 w-full`}
      >
        Quero a implantação grátis
      </button>
    </div>
  );
}
