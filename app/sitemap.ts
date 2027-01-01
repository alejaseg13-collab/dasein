import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const proyectos = projects.flatMap(({ href }) => (href ? [href] : []));
  return ["", ...proyectos, "/politica-de-privacidad"].map((ruta) => ({ url: `${SITE_URL}${ruta}` }));
}
