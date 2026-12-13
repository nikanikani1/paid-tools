import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import GeneratorForm from "../../components/generator-form";
import {
  Breadcrumbs,
  CtaBand,
  FaqList,
  JsonLd,
  KeyFacts,
  Prose,
  RelatedLinks,
  SampleGrid,
  Section,
} from "../../components/ui";
import { EditorialByline, StudioComparisonSection } from "../../components/editorial";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd, webApplicationJsonLd } from "../../lib/seo";
import { CORE_LINKS, NICHES, getNiche, nichePath } from "../../lib/niches";

export const dynamicParams = false;

export function generateStaticParams() {
  return NICHES.map((niche) => ({ slug: niche.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const niche = getNiche(slug);
  if (!niche) return {};
  return buildMetadata({
    title: niche.title,
    description: niche.description,
    path: nichePath(niche.slug),
    keywords: niche.keywords,
  });
}

export default async function NicheHeadshotsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const niche = getNiche(slug);
  if (!niche) notFound();

  const path = nichePath(niche.slug);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: niche.label, path },
  ];

  return (
    <main>
      <JsonLd
        data={webApplicationJsonLd({
          name: `PortraitLab ${niche.label} Generator`,
          description: niche.description,
          path,
        })}
      />
      <JsonLd data={faqPageJsonLd(niche.faq)} />
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 pb-10 pt-8 md:grid-cols-2">
        <div>
          <p className="sans mb-4 inline-flex rounded-full border border-orange-300 bg-orange-50 px-3 py-1 text-xs uppercase tracking-wide text-orange-800">
            {niche.badge}
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">{niche.h1}</h1>
          <div className="sans mt-5 space-y-4 text-base leading-relaxed text-stone-700">
            {niche.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <div className="sans mt-6">
            <KeyFacts facts={niche.keyFacts} />
          </div>
        </div>
        <GeneratorForm defaultStyle={niche.defaultStyle} heading={`Generate ${niche.label.toLowerCase()}`} />
      </div>

      <Section
        eyebrow="Where it appears"
        title={niche.whereTitle}
        intro={<p>{niche.whereIntro}</p>}
      >
        <Prose>
          {niche.whereBlocks.map((block) => (
            <Fragment key={block.heading}>
              <h3>{block.heading}</h3>
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </Fragment>
          ))}
        </Prose>
      </Section>

      <Section eyebrow="Examples" title="Preset previews">
        <SampleGrid title={niche.sampleTitle} />
      </Section>

      <Section
        eyebrow="Photo guide"
        title={niche.guideTitle}
        intro={<p>{niche.guideIntro}</p>}
      >
        <Prose>
          <ul>
            {niche.guideBullets.map((bullet) => (
              <li key={bullet.lead}>
                <strong>{bullet.lead}</strong> {bullet.text}
              </li>
            ))}
          </ul>
          <p>{niche.guideClosing}</p>
          <p>
            Every set is generated after payment: the{" "}
            <Link href="/pricing" className="text-orange-700 underline underline-offset-2">
              $9 Sample Pack (5 headshots)
            </Link>{" "}
            is the only package on sale today, and larger packages are coming soon. For how the pipeline preserves
            likeness, read the{" "}
            <Link href="/ai-headshot-generator" className="text-orange-700 underline underline-offset-2">
              AI headshot generator
            </Link>{" "}
            page.
          </p>
        </Prose>
      </Section>

      <Section eyebrow="FAQ" title={niche.faqTitle}>
        <FaqList items={niche.faq} />
      </Section>

      <RelatedLinks links={[...niche.crossLinks, ...CORE_LINKS]} />

      <CtaBand title={niche.ctaTitle} body={niche.ctaBody} cta="Generate my headshots" />
      <StudioComparisonSection />
      <EditorialByline />
    </main>
  );
}
