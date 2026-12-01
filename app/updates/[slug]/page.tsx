import Link from "next/link";
import MediaVisual from "@/components/feed/MediaVisual";
import ExplainerSections from "@/components/launch/ExplainerSections";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import NewsletterForm from "@/components/NewsletterForm";
import { siteConfig } from "@/config/site";
import { casesForLaunch } from "@/lib/cases";
import { guides } from "@/lib/learn";
import { marketsLine } from "@/lib/markets";
import { getPlatform } from "@/lib/platforms";
import { channelLabel, regionLabel } from "@/lib/taxonomy";
import { formatLaunchDate, getUpdate, relatedLaunches, updates } from "@/lib/updates";
import { absoluteUrl, buildMetadata, schemaDateTime } from "@/lib/seo";

export function generateStaticParams() {
  return updates.map((update) => ({ slug: update.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const update = getUpdate(slug);
  if (!update) return {};
  return buildMetadata({
    title: update.headline,
    description: update.explainer.oneLine,
    path: `/updates/${update.slug}`,
    kicker: `${update.platform} · ${regionLabel(update.region)}`,
    ogType: "article",
  });
}

export default async function UpdatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const update = getUpdate(slug);
  if (!update) notFound();

  const platform = update.platformSlug ? getPlatform(update.platformSlug) : undefined;
  const hub = platform
    ? { href: `/platforms/${platform.slug}`, name: platform.name }
    : { href: `/?platform=${encodeURIComponent(update.platform)}`, name: update.platform };
  const related = relatedLaunches(update.slug);
  const relatedGuides = guides.filter((guide) => guide.relatedUpdateSlugs.includes(update.slug));
  const relatedCases = casesForLaunch(update.slug);
  const url = absoluteUrl(`/updates/${update.slug}`);
  const published = schemaDateTime(update.date);
  const org = {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.contactEmail,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: update.headline,
        description: update.explainer.oneLine,
        datePublished: published,
        dateModified: published,
        mainEntityOfPage: url,
        url,
        image: update.image.type === "logo" ? absoluteUrl(update.image.src) : update.image.src,
        author: org,
        publisher: org,
        citation: update.sourceUrl,
        isBasedOn: update.sourceUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: hub.name, item: absoluteUrl(hub.href) },
          { "@type": "ListItem", position: 3, name: update.headline, item: url },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="text-sm font-bold">
        <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <li>
            <Link href="/" className="underline">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={hub.href} className="underline">{hub.name}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-ink/70">{update.headline}</li>
        </ol>
      </nav>
      <div className="relative mt-4 aspect-[8/5] overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
        <MediaVisual media={update.image} platform={update.platform} className="absolute inset-0" />
      </div>
      <p className="mt-2 text-xs text-ink/60">
        {update.image.credit}. {update.image.licence}{" "}
        <a className="underline" href={update.image.sourceUrl}>Image source</a>
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs font-extrabold uppercase">
        <span className="rounded-full bg-coral px-2 py-1 text-white">{channelLabel(update.channel)}</span>
        <span className="rounded-full bg-sun px-2 py-1">{regionLabel(update.region)}</span>
        <span className="rounded-full bg-mint px-2 py-1">Verified</span>
      </div>
      <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">{update.headline}</h1>
      <p className="mt-3 text-sm font-semibold text-ink/70">
        <time dateTime={update.date}>{formatLaunchDate(update)}</time>
        {" · "}
        {update.platform}
        {" · "}
        {channelLabel(update.channel)}
      </p>
      <p className="mt-3 text-sm font-semibold leading-6">Live in {marketsLine(update.markets)}</p>
      <div className="mt-6 rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
        <ExplainerSections explainer={update.explainer} />
      </div>
      <a href={update.sourceUrl} target="_blank" rel="noopener noreferrer" className="sticker mt-6 inline-flex rounded-full bg-ink px-5 py-2 font-extrabold text-white">
        {update.sourceName}
      </a>
      <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold">
        <Link href={hub.href} className="chip rounded-full bg-white px-3 py-1">{hub.name} hub</Link>
        <Link href={`/?channel=${update.channel}`} className="chip rounded-full bg-white px-3 py-1">More {channelLabel(update.channel)}</Link>
        <Link href={`/?region=${update.region}`} className="chip rounded-full bg-white px-3 py-1">More in {regionLabel(update.region)}</Link>
      </div>
      {related.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">Related launches</h2>
          <ul className="mt-3 space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/updates/${item.slug}`} className="font-bold text-violet underline">{item.headline}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {relatedCases.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">Brand examples</h2>
          <ul className="mt-3 space-y-2">
            {relatedCases.map((item) => (
              <li key={item.slug}>
                <Link href={`/cases/${item.slug}`} className="font-bold text-violet underline">{item.brand}: {item.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {relatedGuides.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">Guides that use this</h2>
          <ul className="mt-3 space-y-2">
            {relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/learn/${guide.slug}`} className="font-bold text-violet underline">{guide.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="sticker mt-10 rounded-3xl bg-white p-5">
        <h2 className="font-display text-2xl font-bold">Know about the next one first</h2>
        <div className="mt-3">
          <NewsletterForm variant="compact" />
        </div>
      </section>
    </main>
  );
}
