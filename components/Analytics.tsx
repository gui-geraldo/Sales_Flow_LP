"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { CONSENT_DEFAULT_SNIPPET, CONSENT_EVENT, hasConsent } from "@/lib/consent";
import { isTestMode, syncTestMode } from "@/lib/testMode";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
// Microsoft Advertising (UET, bat.bing.com) e Microsoft Clarity (gravação de
// visitas e mapa de calor), 25/11/2026. Mesma regra do Pixel da Meta: só
// carregam depois do "Aceitar" (no Brasil a medição já começa aceita).
const MS_UET_ID = process.env.NEXT_PUBLIC_MS_UET_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
// Umami Cloud (cloud.umami.is), site "www.talkerflow.me". Público (vai no
// HTML de toda página), então fica no código, não em variável da Vercel.
const UMAMI_WEBSITE_ID = "0772d7f3-4be0-4ebb-817f-677ee73898eb";

// Google carrega sempre, mas em Consent Mode v2: sem consentimento não grava
// cookies (lib/consent.ts). O Pixel da Meta só carrega depois do "Aceitar".
// O Umami (sem cookies) carrega sempre. UET e Clarity seguem a regra do Pixel.
export function Analytics() {
  const [metaAllowed, setMetaAllowed] = useState(false);
  // O Umami lê "umami.disabled" ao carregar: grava o modo teste antes.
  const [umamiReady, setUmamiReady] = useState(false);
  const [testMode, setTestMode] = useState(false);
  // Clarity não grava as apresentações privadas em /p/.
  const [clarityPath, setClarityPath] = useState(false);

  useEffect(() => {
    syncTestMode();
    setTestMode(isTestMode());
    setUmamiReady(true);
    setClarityPath(!window.location.pathname.startsWith("/p/"));
  }, []);

  useEffect(() => {
    setMetaAllowed(hasConsent());
    const onChange = () => setMetaAllowed(hasConsent());
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  return (
    <>
      {(GA_ID || GOOGLE_ADS_ID) && (
        <>
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              ${CONSENT_DEFAULT_SNIPPET}
              gtag('js', new Date());
              ${GA_ID ? `gtag('config', '${GA_ID}');` : ""}
              ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}
            `}
          </Script>
          <Script
            // Carrega pelo Ads quando há: se o ID do GA estiver com problema
            // (o Google devolve 404), as conversões do Ads seguem funcionando.
            src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID ?? GA_ID}`}
            strategy="afterInteractive"
          />
        </>
      )}

      {/* Umami Cloud: sem cookies e sem dado pessoal, então mede desde a
          primeira visita (não depende do banner). data-domains: só conta no
          domínio de produção; localhost e prévias da Vercel ficam de fora. */}
      {UMAMI_WEBSITE_ID && umamiReady && (
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id={UMAMI_WEBSITE_ID}
          data-domains="talkerflow.me,www.talkerflow.me"
          strategy="afterInteractive"
        />
      )}

      {META_PIXEL_ID && metaAllowed && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {/* Microsoft Advertising: page_view automático no carregamento; os
          eventos de conversão saem de lib/track.ts. Consent Mode do
          Microsoft: carrega já como "granted" (só chega aqui depois do
          aceite) e lib/consent.ts manda "denied" se a pessoa recusar depois. */}
      {MS_UET_ID && metaAllowed && (
        <Script id="ms-uet" strategy="afterInteractive">
          {`
            window.uetq = window.uetq || [];
            window.uetq.push('consent', 'default', { ad_storage: 'granted' });
            (function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],f=function(){var o={ti:"${MS_UET_ID}",enableAutoSpaTracking:true};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")},n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)},i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})(window,document,"script","//bat.bing.com/bat.js","uetq");
          `}
        </Script>
      )}

      {/* Microsoft Clarity: o Clarity já mascara o que se digita nos campos;
          o formulário ainda leva data-clarity-mask (LeadProvider). No modo
          teste grava com a etiqueta "teste" para filtrar. */}
      {CLARITY_ID && metaAllowed && clarityPath && (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");
            window.clarity('consentv2', { ad_Storage: 'granted', analytics_Storage: 'granted' });
            ${testMode ? "window.clarity('set', 'teste', '1');" : ""}
          `}
        </Script>
      )}

      {testMode && (
        <div className="fixed left-0 top-0 z-[60] w-full bg-yellow-400 py-1 text-center text-xs font-bold text-black">
          MODO TESTE: este aparelho não conta no Umami nem como lead real (?teste=0 desliga)
        </div>
      )}
    </>
  );
}
