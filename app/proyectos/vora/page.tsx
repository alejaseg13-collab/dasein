import type { Metadata } from "next";
import ProyectoVora from "@/components/ProyectoVora";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  ruta: "/proyectos/vora",
  titulo: "VORA – App Comunidad deportiva | Dasein Studio",
  descripcion:
    "Caso de estudio de VORA: identidad de marca, diseño de interfaz y app móvil para una comunidad deportiva global.",
  imagen: {
    url: "/og/vora.jpg",
    width: 1200,
    height: 630,
    alt: "Bolso deportivo azul con el logotipo de VORA BRAND",
  },
});

export default function VoraPage() {
  return <ProyectoVora />;
}
