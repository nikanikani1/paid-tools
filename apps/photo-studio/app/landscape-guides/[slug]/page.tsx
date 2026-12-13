import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND } from "@/lib/brands";
import { SiteChrome } from "@/components/SiteChrome";
import { LANDSCAPE_GUIDES, getLandscapeGuide } from "@/lib/landscape-guides";
import { buildMetadata, breadcrumbJsonLd, faqPageJsonLd, graphSchema } from "@/lib/seo";

export function generateStaticParams() {
  return LANDSCAPE_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getLandscapeGuide(slug);
  if (!guide) return {};
  return buildMetadata({
    title: `${guide.title} — ${BRAND.name}`,
    description: guide.description,
    path: `/landscape-guides/${guide.slug}`,
  });
}

const STYLE_LINKS = [
  { href: "/styles/japanese", label: "Japanese garden design from a photo" },
  { href: "/styles/cottage", label: "Cottage garden design from a photo" },
  { href: "/styles/lowwater", label: "Low-water / native landscape design" },
];

export default async function LandscapeGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getLandscapeGuide(slug);
  // The hair-colour build ships the same code: everything below 404s there.
  if (!guide || BRAND.kind !== "landscape") notFound();

  const others = LANDSCAPE_GUIDES.filter((entry) => entry.slug !== guide.slug);
  const schema = graphSchema(
    faqPageJsonLd(guide.faqs),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: guide.navLabel, path: `/landscape-guides/${guide.slug}` },
    ])
  );

  return (
    <SiteChrome brand={BRAND}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <main className="mx-auto max-w-3xl px-5 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="sans text-xs opacity-60" style={{ color: "var(--ink)" }}>
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="underline-offset-2 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{guide.navLabel}</li>
          </ol>
        </nav>

        <p className="sans mt-8 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--brand)" }}>
          {guide.eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: "var(--ink)" }}>
          {guide.h1}
        </h1>
        {guide.intro.map((paragraph) => (
          <p key={paragraph} className="sans mt-5 leading-relaxed opacity-80" style={{ color: "var(--ink)" }}>
            {paragraph}
          </p>
        ))}

        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-9">
            <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--ink)" }}>
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="sans mt-3 leading-relaxed opacity-80" style={{ color: "var(--ink)" }}>
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="sans mt-3 space-y-2 leading-relaxed opacity-80" style={{ color: "var(--ink)" }}>
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <span aria-hidden="true" style={{ color: "var(--brand)" }}>
                      ·
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.links ? (
              <p className="sans mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm" style={{ color: "var(--ink)" }}>
                {section.links.map((link) => (
                  <Link key={link.href} href={link.href} className="font-semibold underline underline-offset-4" style={{ color: "var(--brand)" }}>
                    {link.label}
                  </Link>
                ))}
              </p>
            ) : null}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--ink)" }}>
            Questions
          </h2>
          <div className="mt-4 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white/60">
            {guide.faqs.map((faq) => (
              <details key={faq.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <span className="sans text-sm font-semibold" style={{ color: "var(--ink)" }}>
                    {faq.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="sans mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full border border-black/15 text-sm transition-transform group-open:rotate-45"
                    style={{ color: "var(--ink)" }}
                  >
                    +
                  </span>
                </summary>
                <p className="sans mt-3 text-sm leading-relaxed opacity-75" style={{ color: "var(--ink)" }}>
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-black/10 p-6" style={{ backgroundColor: "var(--brand-soft)" }}>
          <h2 className="font-serif text-xl font-bold" style={{ color: "var(--ink)" }}>
            Keep reading
          </h2>
          <ul className="sans mt-3 space-y-2 text-sm" style={{ color: "var(--ink)" }}>
            {others.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/landscape-guides/${entry.slug}`} className="underline underline-offset-4">
                  {entry.linkLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/pricing" className="underline underline-offset-4">
                What the {BRAND.price} pack includes
              </Link>
            </li>
            {STYLE_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="underline underline-offset-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-3xl border border-black/10 bg-white/60 p-6 text-center sm:p-8">
          <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--ink)" }}>
            See your own yard in this direction
          </h2>
          <p className="sans mx-auto mt-3 max-w-xl text-sm leading-relaxed opacity-75" style={{ color: "var(--ink)" }}>
            {BRAND.unitLabel} for {BRAND.price}, one-time. Upload one photo, pick a style and download the concepts. No
            subscription, no free trial.
          </p>
          <Link
            href="/#studio"
            className="sans mt-5 inline-block rounded-full px-6 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ backgroundColor: "var(--brand)", outlineColor: "var(--brand)" }}
          >
            Upload a photo — {BRAND.price}
          </Link>
          <p className="sans mt-4 text-xs leading-relaxed opacity-60" style={{ color: "var(--ink)" }}>
            AI concepts are visual references, not construction drawings or planting plans. Read the{" "}
            <Link href="/refund" className="underline underline-offset-2">
              refund policy
            </Link>{" "}
            or the{" "}
            <Link href="/terms" className="underline underline-offset-2">
              terms
            </Link>
            .
          </p>
        </section>
      </main>
    </SiteChrome>
  );
}
