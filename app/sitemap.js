import { domain } from "../lib/catalog";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "/",
    "/technician-toolbox/",
    "/technician-diagnostics/",
    "/ipos/",
    "/support/",
    "/guides/repair-intake-checklist/",
  ].map((path) => ({
    url: domain + path,
  }));
}
