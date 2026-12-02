import { getPublicBusinessSettings } from "@/lib/public-settings";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import {
  JsonLd,
  buildLocalBusinessSchema,
  buildWebsiteSchema,
} from "@/lib/seo/structured-data";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getPublicBusinessSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={buildLocalBusinessSchema(settings)} />
      <JsonLd data={buildWebsiteSchema(settings)} />
      <PublicHeader settings={settings} />
      <main className="flex-1">{children}</main>
      <PublicFooter settings={settings} />
    </div>
  );
}
