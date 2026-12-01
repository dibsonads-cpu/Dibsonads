import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description: "Who runs Dibs On Ads, how each launch is checked, and how to get in touch.",
  path: "/about",
  kicker: "About",
});

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">About Dibs On Ads</h1>
      <p className="mt-4 text-lg leading-7">{siteConfig.tagline}</p>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">Who runs this site</h2>
        <p className="mt-3 leading-7">
          Dibs On Ads is an advertising-industry site run by Paul’s wife. It tracks paid media launches for people who plan and buy ads.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">How a launch gets on the site</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          <li>Every launch is checked against an official platform source or a reputable trade-press report.</li>
          <li>That source is linked on the launch page.</li>
          <li>Case studies use only figures the source published.</li>
          <li>A line that is not in the source is labeled Suggestion.</li>
          <li>Markets, numbers, and product details are left out when the source does not give them.</li>
        </ul>
      </section>

      <section className="sticker mt-8 rounded-3xl bg-white p-6">
        <h2 className="font-display text-2xl font-bold">Contact</h2>
        <p className="mt-3 leading-7">
          <a className="font-semibold underline" href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>
        </p>
      </section>
    </main>
  );
}
