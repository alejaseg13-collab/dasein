import type { Metadata } from "next";
import ProyectoCasaFacil from "@/components/ProyectoCasaFacil";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  ruta: "/proyectos/casa-facil",
  titulo: "Casa Fácil – Manual de identidad | Dasein Studio",
  descripcion:
    "Caso de estudio de Casa Fácil: logotipo, área de seguridad, tipografía, paleta de color, texturas y aplicaciones del manual de identidad.",
  imagen: {
    url: "/og/casa-facil.jpg",
    width: 1200,
    height: 630,
    alt: "Escenario iluminado con el logotipo de Casa Fácil",
  },
});

export default function CasaFacilPage() {
  return <ProyectoCasaFacil />;
}
