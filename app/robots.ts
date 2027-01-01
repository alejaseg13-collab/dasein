import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Una sola regla para todos: también deja entrar a los buscadores con IA.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
