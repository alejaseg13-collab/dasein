import type { Metadata } from "next";
import { EMAIL, FACEBOOK_URL, INSTAGRAM_URL, LINKEDIN_URL, PHONE } from "@/lib/contact";
import { serviceCatalog } from "@/data/services";

export const SITE_URL = "https://daseinstudioco.com";
export const SITE_NAME = "Dasein Studio";
export const SITE_TITLE = "Dasein Studio | Branding, UI/UX y desarrollo web en Colombia";
export const SITE_DESCRIPTION =
  "Estudio independiente de Colombia. Diseñamos identidades de marca, sitios web, experiencias UI/UX, software a medida y comunicación digital.";

type Pagina = {
  ruta: string;
  titulo: string;
  descripcion: string;
  /** Imagen al compartir. Por defecto, el póster del hero. */
  imagen?: { url: string; width: number; height: number; alt: string };
};

const IMAGEN_BASE = { url: "/videos/poster-astronauta.jpg", width: 1920, height: 1080, alt: SITE_NAME };

/**
 * Metadatos de una página: título, descripción, URL canónica y vista previa
 * propia. Next no mezcla `openGraph` entre layout y página, así que cada
 * página tiene que declararlo completo (si no, al compartir sale la portada).
 */
export function metadatos({ ruta, titulo, descripcion, imagen = IMAGEN_BASE }: Pagina): Metadata {
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      title: titulo,
      description: descripcion,
      url: ruta,
      siteName: SITE_NAME,
      locale: "es_CO",
      type: "website",
      images: [imagen],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: [imagen.url],
    },
  };
}

/** Datos estructurados del estudio. Solo repite lo que la web ya muestra. */
export const datosEstructurados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organizacion`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo/logo-dasein-horizontal-studio.svg`,
      description: SITE_DESCRIPTION,
      email: EMAIL,
      telephone: PHONE,
      address: { "@type": "PostalAddress", addressCountry: "CO" },
      sameAs: [INSTAGRAM_URL, FACEBOOK_URL, LINKEDIN_URL],
      makesOffer: serviceCatalog.map(({ nombre, detalle }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: nombre, description: detalle.join(", ") },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#sitio`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "es",
      publisher: { "@id": `${SITE_URL}/#organizacion` },
    },
  ],
};
