import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND } from "@/lib/brands";
import { SiteChrome } from "@/components/SiteChrome";
import { GUIDES } from "@/lib/guides";
import { buildMetadata, breadcrumbJsonLd, faqPageJsonLd, graphSchema } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};
  return buildMetadata({ title: `${guide.title} — ${BRAND.name}`, description: guide.description, path: `/guides/${guide.slug}` });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide || BRAND.kind !== "haircolor") notFound();
  const schema = graphSchema(
    faqPageJsonLd(guide.faqs),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Guides", path: `/guides/${guide.slug}` },
      { name: guide.h1, path: `/guides/${guide.slug}` },
    ])
  );
  return (
    <SiteChrome brand={BRAND}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <p className="sans text-xs font-semibold uppercase tracking-[0.2em] opacity-60" style={{ color: "var(--ink)" }}>
          Guide
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: "var(--ink)" }}>
          {guide.h1}
        </h1>
        {guide.intro.map((p) => (
          <p key={p} className="sans mt-5 leading-relaxed opacity-80" style={{ color: "var(--ink)" }}>
            {p}
          </p>
        ))}
        {guide.sections.map((s) => (
          <section key={s.heading} className="mt-9">
            <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--ink)" }}>
              {s.heading}
            </h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="sans mt-3 leading-relaxed opacity-80" style={{ color: "var(--ink)" }}>
                {p}
              </p>
            ))}
            {s.bullets ? (
              <ul className="sans mt-3 space-y-2 leading-relaxed opacity-80" style={{ color: "var(--ink)" }}>
                {s.bullets.map((b) => (
                  <li key={b}>· {b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <section className="mt-9">
          <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--ink)" }}>
            Questions
          </h2>
          <div className="mt-4 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white/60">
            {guide.faqs.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="sans cursor-pointer list-none text-sm font-semibold">{f.q}</summary>
                <p className="sans mt-2 text-sm leading-relaxed opacity-75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
        <p className="sans mt-10 text-sm leading-relaxed opacity-70">
          Ready to compare a shade on your own photo? <Link className="underline underline-offset-2" href="/pricing">See the $4.90 pack</Link>
          , or browse <Link className="underline underline-offset-2" href="/styles/copper">copper</Link> and{" "}
          <Link className="underline underline-offset-2" href="/styles/black">black</Link> style pages. Read the other guide:{" "}
          <Link className="underline underline-offset-2" href={guide.slug === "hair-color-simulator" ? "/guides/try-hair-color-online" : "/guides/hair-color-simulator"}>
            {guide.slug === "hair-color-simulator" ? "how to try hair colour online" : "hair colour simulator guide"}
          </Link>
          .
        </p>
        <p className="sans mt-4 text-xs leading-relaxed opacity-60">
          AI previews are visual references, not guarantees of a salon result. See our <Link className="underline" href="/terms">terms</Link>.
        </p>
      </main>
    </SiteChrome>
  );
}
