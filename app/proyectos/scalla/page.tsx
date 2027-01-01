import type { Metadata } from "next";
import ProyectoScalla from "@/components/ProyectoScalla";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  ruta: "/proyectos/scalla",
  titulo: "Scalla UI – Software | Dasein Studio",
  descripcion:
    "Caso de estudio de Scalla: plataforma de agentes inteligentes para automatizar y escalar las interacciones con clientes en tiempo real.",
  imagen: {
    url: "/og/scalla.jpg",
    width: 1200,
    height: 630,
    alt: "Portátil mostrando la interfaz de SCALLA UI",
  },
});

export default function ScallaPage() {
  return <ProyectoScalla />;
}
