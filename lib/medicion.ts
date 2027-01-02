/**
 * Google Analytics con consentimiento previo. Sin NEXT_PUBLIC_GA_ID no se
 * carga nada ni aparece el aviso; con ID, Google solo se carga si aceptan.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

export type Consentimiento = "aceptado" | "rechazado";

const CLAVE = "dasein-cookies";
const EVENTO = "dasein-cookies-cambio";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function leerConsentimiento(): Consentimiento | null {
  try {
    const valor = window.localStorage.getItem(CLAVE);
    return valor === "aceptado" || valor === "rechazado" ? valor : null;
  } catch {
    return null;
  }
}

export function guardarConsentimiento(valor: Consentimiento | null): void {
  try {
    if (valor) window.localStorage.setItem(CLAVE, valor);
    else window.localStorage.removeItem(CLAVE);
  } catch {
    /* localStorage no disponible */
  }
  window.dispatchEvent(new Event(EVENTO));
}

export function suscribirConsentimiento(alCambiar: () => void): () => void {
  window.addEventListener(EVENTO, alCambiar);
  window.addEventListener("storage", alCambiar);
  return () => {
    window.removeEventListener(EVENTO, alCambiar);
    window.removeEventListener("storage", alCambiar);
  };
}

/** Retira el permiso: borra las cookies de Analytics y vuelve a preguntar. */
export function retirarConsentimiento(): void {
  for (const cookie of document.cookie.split(";")) {
    const nombre = cookie.split("=")[0].trim();
    if (!nombre.startsWith("_ga")) continue;
    const base = `${nombre}=; Max-Age=0; path=/`;
    document.cookie = base;
    document.cookie = `${base}; domain=.${window.location.hostname}`;
  }
  guardarConsentimiento(null);
  // Recarga para descargar el script de Google que ya estuviera activo.
  window.location.reload();
}

/** Nunca envía datos personales: solo el nombre del evento y su contexto. */
export function medirEvento(nombre: string, parametros: Record<string, string> = {}): void {
  window.gtag?.("event", nombre, parametros);
}
