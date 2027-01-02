"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import {
  GA_ID,
  guardarConsentimiento,
  leerConsentimiento,
  medirEvento,
  suscribirConsentimiento,
} from "@/lib/medicion";

const BOTON =
  "h-[40px] flex-1 rounded-[6px] px-5 text-[14px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 md:flex-none";

/** Google Analytics y su aviso de cookies. No pinta nada si falta el ID. */
export default function Medicion() {
  const consentimiento = useSyncExternalStore(
    suscribirConsentimiento,
    leerConsentimiento,
    () => undefined,
  );

  // Un solo oyente para todos los enlaces de WhatsApp, actuales y futuros.
  useEffect(() => {
    if (!GA_ID || consentimiento !== "aceptado") return;
    const alHacerClic = (e: MouseEvent) => {
      const enlace = e.target instanceof Element ? e.target.closest("a[href*='wa.me/']") : null;
      if (enlace) medirEvento("clic_whatsapp", { pagina: window.location.pathname });
    };
    document.addEventListener("click", alHacerClic);
    return () => document.removeEventListener("click", alHacerClic);
  }, [consentimiento]);

  // undefined = prerender: todavía no se sabe qué eligió la persona.
  if (!GA_ID || consentimiento === undefined || consentimiento === "rechazado") return null;

  if (consentimiento === "aceptado") {
    return (
      <>
        <Script id="ga-inicio" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
          strategy="afterInteractive"
        />
      </>
    );
  }

  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-50 rounded-[16px] border border-white/20 bg-[#08090b] p-5 md:inset-x-auto md:left-6 md:bottom-6 md:max-w-[440px]"
    >
      <p className="text-[14px] font-normal leading-[1.55] text-white/90">
        Usamos cookies de Google Analytics para saber cómo se usa la web. Solo se activan si las
        aceptas.{" "}
        <a href="/politica-de-privacidad#cookies" className="underline underline-offset-2 hover:text-white">
          Más información
        </a>
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => guardarConsentimiento("rechazado")}
          className={`${BOTON} border border-white text-white hover:bg-white/10`}
        >
          Rechazar
        </button>
        <button
          type="button"
          onClick={() => guardarConsentimiento("aceptado")}
          className={`${BOTON} border border-white bg-white text-[#08090b] hover:bg-white/90`}
        >
          Aceptar
        </button>
      </div>
    </section>
  );
}
