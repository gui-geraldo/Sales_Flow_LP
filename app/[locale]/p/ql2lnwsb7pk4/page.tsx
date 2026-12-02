import type { Metadata } from "next";
import { Presenter } from "@/components/apresentacao/Presenter";
import { MULTI_H, MULTI_W, MultiSlidesPtBr } from "@/components/apresentacao/MultiSlidesPtBr";

// Versão pt-BR de MULTIATENDIMENTO (equipe toda no mesmo WhatsApp, IA e
// integração nativa com a CAD Sistemas), derivada da genérica (/p/ywdm8tc61uah).
// Sem webhook, rastreamento, disparos nem planos (pedido do usuário, 02/12);
// anúncios e formulário só como origem das conversas na capa.
// Privada: só abre por esta URL aleatória, sem link no site, fora do sitemap,
// bloqueada no robots.txt pelo prefixo /p/ e com noindex aqui e no header
// X-Robots-Tag (next.config.js). Sem aviso de cookies (NO_BANNER_PATHS no
// CookieBanner). Diferente das outras, os slides são 16:9 (1411 x 794) e não A4;
// para virar PDF, imprimir a página (o @media print põe um slide por página).
//
// Onde abrir (só comentário, não aparece no site):
//   Localhost:      http://localhost:3000/p/ql2lnwsb7pk4?lang=pt&currency=BRL
//   Depois do push: https://sales-flow-lp-2026.vercel.app/p/ql2lnwsb7pk4
export const metadata: Metadata = {
  title: "Sales Flow",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function MultiSlidesPtBrPage() {
  return (
    <main className="deck min-h-screen bg-black">
      {/* Só o fundo da página (.deck) fica escuro na impressão: as telas da
          plataforma dentro dos slides também usam <main> e têm de ficar claras. */}
      <style>{`
        @media print {
          @page { size: ${MULTI_W}px ${MULTI_H}px; margin: 0; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          html, body, .deck { background: #0A0C0E !important; }
          nextjs-portal { display: none !important; }
          .slides { padding: 0 !important; gap: 0 !important; }
          .slide { break-after: page; page-break-after: always; }
          .slide:last-child { break-after: auto; page-break-after: auto; }
        }
      `}</style>
      <Presenter width={MULTI_W} height={MULTI_H}>
        <MultiSlidesPtBr />
      </Presenter>
    </main>
  );
}
