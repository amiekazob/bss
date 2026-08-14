import { SiteHeaderClient } from "@/components/site/site-header-client";
import { getNavigation } from "@/lib/content";

export async function SiteHeader() {
  const sections = await getNavigation();

  return <SiteHeaderClient sections={sections} />;
}
