"use client";

import { useEffect } from "react";

// Rastreio nunca se perde na navegação interna (25/11/2026, pedido do
// usuário: "não queremos perder os rastreios"). Se a pessoa chegou com
// parâmetros de anúncio (UTMs, gclid, fbclid, msclkid, ids da Meta...) e
// clica num link para OUTRA página do site, os mesmos parâmetros vão junto.
// Assim o formulário, o WhatsApp e o checkout da página seguinte continuam
// sabendo de onde a pessoa veio, mesmo sem consentimento de cookies (com
// consentimento, lib/lead.ts também guarda a última visita com campanha).
// Âncoras na mesma página (#precos), links externos, wa.me e /p/ ficam como estão.

const SKIP = new Set(["teste", "lang", "currency"]);

export function KeepTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const current = new URLSearchParams(window.location.search);
      const tracking = [...current].filter(([key]) => !SKIP.has(key));
      if (!tracking.length) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.origin !== window.location.origin) return;
      if (a.pathname === window.location.pathname) return; // âncora na mesma página
      if (a.pathname.startsWith("/p/") || a.pathname.startsWith("/api/")) return;
      const url = new URL(a.href);
      let changed = false;
      for (const [key, value] of tracking) {
        if (!url.searchParams.has(key)) {
          url.searchParams.set(key, value);
          changed = true;
        }
      }
      if (!changed) return;
      a.href = url.toString(); // nova aba / botão do meio: o navegador usa este href
      const plainClick = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
      if (plainClick && a.target !== "_blank") {
        // O <Link> do Next navega pelo href do código, não pelo do DOM:
        // segura o clique e vai direto para o endereço com os parâmetros.
        e.preventDefault();
        e.stopPropagation();
        window.location.assign(url.toString());
      }
    };
    // Captura: roda antes do Next.js tratar o clique do <Link>.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
