import type { Metadata } from "next";
import ProyectoBlackhost from "@/components/ProyectoBlackhost";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  ruta: "/proyectos/blackhost",
  titulo: "Blackhost – Web Design | Dasein Studio",
  descripcion:
    "Caso de estudio de Blackhost: marca, tipografía, paletas de color y sitio web en modo oscuro y claro.",
  imagen: {
    url: "/og/blackhost.jpg",
    width: 1200,
    height: 630,
    alt: "Tablet sobre fondo naranja con la página de BlackHost",
  },
});

export default function BlackhostPage() {
  return <ProyectoBlackhost />;
}
