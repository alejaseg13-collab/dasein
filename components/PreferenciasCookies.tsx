"use client";

import { retirarConsentimiento } from "@/lib/medicion";

export default function PreferenciasCookies() {
  return (
    <button
      type="button"
      onClick={retirarConsentimiento}
      className="font-semibold text-white underline underline-offset-2 transition-colors duration-300 hover:text-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
    >
      Cambiar mi elección de cookies
    </button>
  );
}
