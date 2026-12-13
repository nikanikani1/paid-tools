import type { FaqItem } from "./site";

export type NicheLink = { href: string; label: string; body: string };

export type NicheProseBlock = { heading: string; paragraphs: string[] };

export type NichePhotoBullet = { lead: string; text: string };

export type NicheContent = {
  slug: string;
  label: string;
  badge: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  defaultStyle: string;
  intro: string[];
  keyFacts: { label: string; value: string }[];
  whereTitle: string;
  whereIntro: string;
  whereBlocks: NicheProseBlock[];
  sampleTitle: string;
  guideTitle: string;
  guideIntro: string;
  guideBullets: NichePhotoBullet[];
  guideClosing: string;
  faqTitle: string;
  faq: FaqItem[];
  ctaTitle: string;
  ctaBody: string;
  crossLinks: NicheLink[];
};

/**
 * Shared internal links every niche page must carry. Keeping them in one place
 * means the four pages always point at the same product, pricing and role pages
 * instead of drifting apart as the pages get edited.
 */
export const CORE_LINKS: NicheLink[] = [
  {
    href: "/pricing",
    label: "Pricing",
    body: "The $9 Sample Pack on sale today; larger packages are coming soon.",
  },
  {
    href: "/doctor-headshots",
    label: "Doctor & clinic headshots",
    body: "The medical preset, explained for physicians and clinic staff.",
  },
  {
    href: "/ai-headshot-generator",
    label: "AI headshot generator",
    body: "How the pipeline preserves likeness and what it costs.",
  },
  {
    href: "/real-estate-agent-headshots",
    label: "Real estate agent headshots",
    body: "Portraits that hold up on MLS cards and yard signs.",
  },
];

export const NICHES: NicheContent[] = [
  {
    slug: "nurse-headshots",
    label: "Nurse headshots",
    badge: "For nurses, NPs & nursing staff",
    title: "Nurse Headshots — AI Portraits for Nursing Staff",
    h1: "Nurse Headshots — Professional Portraits for Nurses & Nursing Staff",
    description:
      "AI headshots for nurses and nurse practitioners: clean scrubs or business attire, bright clinical light and badge-sized crops. Paid from the $9 Sample Pack.",
    keywords: ["nurse headshots", "nurse practitioner headshot", "nursing headshot", "RN headshot", "healthcare headshot"],
    defaultStyle: "Medical / Clinic",
    intro: [
      "Nursing tops the list of most-trusted professions in survey after survey, and patients form that impression long before they read the credential next to your name. The photo on the unit page, the telehealth tile or the conference bio is doing a job most of us never think about.",
      "Most nurses do not have a professional headshot. The one on file is a crop from nursing school, or a group shot from a hospital event. The medical preset gives you the version you would actually choose: bright, low-shadow light, clean clinical attire, a calm expression and a plain background that still reads clearly at the size of a badge tile.",
    ],
    keyFacts: [
      { label: "Best preset", value: "Medical / Clinic" },
      { label: "Wardrobe", value: "Scrubs or business" },
      { label: "Export", value: "1024px square" },
      { label: "Turnaround", value: "~2 minutes" },
    ],
    whereTitle: "Where a nurse's portrait ends up",
    whereIntro:
      "The same photo gets reused across very different surfaces, and each one crops it a little differently.",
    whereBlocks: [
      {
        heading: "Hospital and unit team pages",
        paragraphs: [
          "Public “find a provider” pages and intranet directories display staff photos at roughly the size of a postage stamp. Detail disappears; what survives is the silhouette, the light on the face and the overall tone. A plain, bright background is the safest choice because it survives whatever crop the page applies.",
        ],
      },
      {
        heading: "LinkedIn, travel contracts and graduate applications",
        paragraphs: [
          "Recruiters scanning for travel assignments and nurse practitioner candidates look at a small circular avatar next to your headline. A calm, well-lit portrait reads as experienced and easy to place, which is exactly the signal a shortlist needs. The same image works on a graduate-school application or a scholarship form.",
        ],
      },
      {
        heading: "Conference posters, teaching and writing",
        paragraphs: [
          "Nursing conferences, journal author bios and continuing-education pages often print the photo an inch or two wide. A 1024px export covers that comfortably. For a full poster or a keynote banner, a studio session or a larger export remains the better tool.",
        ],
      },
    ],
    sampleTitle: "Clinical preset previews — white coat, clean clinic light and neutral studio backgrounds.",
    guideTitle: "Shooting source selfies in scrubs",
    guideIntro: "You do not need a studio. A window, a blank wall and five minutes are enough.",
    guideBullets: [
      {
        lead: "Wear the scrubs or clean business attire",
        text: "you want in the result. The preset adjusts tone, light and background; it cannot add clothing that is not in the source photo.",
      },
      {
        lead: "Decide about the stethoscope",
        text: "before you shoot. A stethoscope around the neck is authentic in a clinical shot but can read as costume in a formal portrait; if you want a plain professional look, leave it off.",
      },
      {
        lead: "Remove lanyards with legible names, badges and hospital logos",
        text: "before you start. A visible name tag becomes a privacy problem on a public page, and the preset does not reproduce trademarked marks or logos.",
      },
      {
        lead: "Face a window, not the ceiling light",
        text: "Overhead fluorescents put shadows under the eyes and nose, which is the most common reason a clinical portrait looks tired.",
      },
      {
        lead: "Take five frames",
        text: "straight on, two slight turns, one soft smile and one with the light coming from the other side. More angles give the identity pass more to work with.",
      },
    ],
    guideClosing:
      "Shoot against a plain wall or a blurred corridor. The background gets replaced, but a simpler original gives a cleaner result. Nobody else should be in the frame, and no patient-facing paperwork should be visible.",
    faqTitle: "Nursing headshot questions",
    faq: [
      {
        q: "Can I use this portrait for a hospital directory?",
        a: "Yes. Directory and intranet tiles are small — often well under 200 pixels — which is comfortably inside what a 1024px square handles. A plain, bright background is exactly what those surfaces need. Check whether your employer has its own rules for public-facing staff photos; this is a portrait for profiles and bios, not an official credential.",
      },
      {
        q: "Will the preset put me in scrubs?",
        a: "It renders clinical attire when the source photos show it. Wear the scrubs, or the business attire, you want in the result before you shoot. If you upload a photo in a plain t-shirt, the preset cannot invent a collar, a scrub top or a badge that is not there.",
      },
      {
        q: "Is this the same thing as my hospital ID badge photo?",
        a: "No. Badge photos are issued and controlled by your employer, and this service cannot replace them. This is a portrait for LinkedIn, unit pages, conference bios and applications — the surfaces you control yourself.",
      },
      {
        q: "What if I need it for a poster or a large print?",
        a: "The $9 Sample Pack delivers 1024px squares, which is enough for web profiles and small print. For a large conference poster or a printed banner you need a bigger source: photograph at the highest resolution your phone allows, or use a studio for that specific shoot.",
      },
    ],
    ctaTitle: "A portrait that looks like the professional you are",
    ctaBody:
      "The $9 Sample Pack (5 headshots) is the only package on sale today. Larger packages are coming soon, and there is no ward-wide or team order flow yet.",
    crossLinks: [
      {
        href: "/niches/dentist-headshots",
        label: "Dentist headshots",
        body: "Clinical portraits for dentists and dental practice teams.",
      },
      {
        href: "/niches/therapist-headshots",
        label: "Therapist headshots",
        body: "Warm, plain-background portraits for counselors and psychologists.",
      },
    ],
  },
  {
    slug: "dentist-headshots",
    label: "Dentist headshots",
    badge: "For dentists & dental practice teams",
    title: "Dentist Headshots — AI Portraits for Dental Teams",
    h1: "Dentist Headshots — Portraits for Dentists & Dental Practice Teams",
    description:
      "AI headshots for dentists and dental teams: clean clinical attire, bright low-shadow light and smile-forward portraits for practice sites and booking profiles.",
    keywords: [
      "dentist headshots",
      "dental practice headshots",
      "dental team photos",
      "dentist portrait",
      "orthodontist headshot",
    ],
    defaultStyle: "Medical / Clinic",
    intro: [
      "Choosing a dentist is partly a decision about fear. New patients open a practice website or a maps listing and scan the faces on the team page before they read anything about equipment, insurance or opening hours. A calm, well-lit portrait does quiet work that a paragraph of credentials cannot.",
      "The medical preset gives you the setting — bright, low-shadow light, clean clinical attire and a plain background — but the expression is what decides whether the practice looks welcoming. At thumbnail size, a forced grin reads as a grimace and a neutral stare reads as cold. A relaxed, genuine smile is the one that survives the crop.",
    ],
    keyFacts: [
      { label: "Best preset", value: "Medical / Clinic" },
      { label: "Wardrobe", value: "Coat or scrubs" },
      { label: "Export", value: "1024px square" },
      { label: "Turnaround", value: "~2 minutes" },
    ],
    whereTitle: "Where a dental headshot does its work",
    whereIntro:
      "A practice portrait is reused by the website, the maps listing, insurance directories and the referrals you send out.",
    whereBlocks: [
      {
        heading: "The practice website team page",
        paragraphs: [
          "This is the page a nervous new patient opens first. Team photos displayed at 200–400 pixels reward consistency: one backdrop, one crop and one lighting direction across the whole row. There is no shared team order flow yet, so each dentist or hygienist orders individually — agreeing on the same preset before anyone shoots is the cheapest way to keep the row consistent.",
        ],
      },
      {
        heading: "Google Business Profile and booking profiles",
        paragraphs: [
          "The maps listing and booking widgets show a small circular crop next to reviews and opening hours. A plain, bright background keeps the face readable at that size, and a warm expression is what makes a new patient tap to call rather than back out.",
        ],
      },
      {
        heading: "Insurance directories and referral material",
        paragraphs: [
          "Insurer finders and specialist referral sheets print the portrait about an inch wide, often in one colour. A high-contrast, low-shadow original survives both the crop and the loss of colour better than a photo shot in a dark operatory.",
        ],
      },
    ],
    sampleTitle: "Clinical presets — white coat, clean clinic and neutral studio variants.",
    guideTitle: "Shooting a dental source photo that smiles naturally",
    guideIntro: "The hard part is not the light. It is producing a smile that does not look posed.",
    guideBullets: [
      {
        lead: "Shoot standing near the operatory doorway",
        text: "rather than sitting in the chair. Window light on an upright face gives the posture patients read as confidence; a seated, head-on shot tends to look like a passport photo.",
      },
      {
        lead: "Wear the coat or scrubs you actually wear",
        text: "The preset cannot add a white coat, a collar or a logo. Skip visible brand marks from aligner or implant companies — the preset does not reproduce trademarks.",
      },
      {
        lead: "Smile by thinking of something, not by holding a shape",
        text: "Take ten frames and laugh between them. A held smile goes stiff after a few seconds, and the difference is obvious at thumbnail size.",
      },
      {
        lead: "Clear the frame",
        text: "No patients, no chairs and no monitors showing patient information. Shoot against a blank wall or a blurred corridor.",
      },
      {
        lead: "Vary the angle, not just the expression",
        text: "straight on, left, right, one soft smile, one bigger smile. The identity pass needs variety to keep the result looking like you.",
      },
    ],
    guideClosing:
      "If you work in a group practice, agree on one preset and one background with the rest of the clinical team before anyone shoots. The team page will then look like one practice instead of a collage.",
    faqTitle: "Dentist headshot questions",
    faq: [
      {
        q: "Should I smile in a dentist headshot?",
        a: "Yes, for almost every patient-facing surface. A relaxed smile reads as approachable, which is exactly what a nervous new patient is scanning for. The exception is a portrait for a lecture or a journal bio, where a calmer expression can suit the context better.",
      },
      {
        q: "Can the preset give me a white coat?",
        a: "It renders clinical attire when the source photos show it. Wear the coat, or the scrubs, you want in the final image before you shoot; the preset cannot invent a collar or a coat that is not in the photo.",
      },
      {
        q: "Does this work for hygienists and practice managers too?",
        a: "Yes. The same preset suits anyone on the practice team, and a consistent look is the point. Each person orders their own pack with their own photos; there is no practice-wide order flow yet.",
      },
      {
        q: "Can I use the image on insurance listings and referral material?",
        a: "The export is a 1024px square, which is more than enough for directory tiles and about an inch of printed referral material. For a large-format poster, use a studio-quality original or wait for the enhanced-resolution packages, which are not on sale yet.",
      },
    ],
    ctaTitle: "Make the practice look as careful as it is",
    ctaBody:
      "The $9 Sample Pack (5 headshots) is the only package on sale today. Larger packages are coming soon, and there is no practice-wide order flow yet.",
    crossLinks: [
      {
        href: "/niches/nurse-headshots",
        label: "Nurse headshots",
        body: "Clean clinical portraits for nurses and nursing staff.",
      },
      {
        href: "/niches/lawyer-headshots",
        label: "Lawyer headshots",
        body: "Restrained, credible portraits for attorneys and firms.",
      },
    ],
  },
  {
    slug: "lawyer-headshots",
    label: "Lawyer headshots",
    badge: "For attorneys, associates & firms",
    title: "Lawyer Headshots — AI Portraits for Attorneys",
    h1: "Lawyer Headshots — Attorney Portraits for Firms & Professional Profiles",
    description:
      "AI headshots for lawyers and attorneys: dark blazer, plain studio background and a composed expression that reads as credible online and in print.",
    keywords: [
      "lawyer headshots",
      "attorney headshot",
      "law firm headshots",
      "lawyer portrait",
      "professional headshot for lawyers",
    ],
    defaultStyle: "LinkedIn / Corporate",
    intro: [
      "Legal clients compare attorneys on a page before they ever speak to one. A firm bio is scanned for signals of experience and steadiness, and the headshot is the first: a photo cropped from a wedding or a conference badge, or one that has been on the site for a decade, reads as a practice that has not been looked after.",
      "The corporate preset is deliberately restrained. Dark blazer, plain or soft-grey backdrop, shoulders square to camera and a composed expression. The portrait should not compete with the credentials, practice areas and representative matters printed next to it — it only has to say that the person behind them is credible and available.",
    ],
    keyFacts: [
      { label: "Best preset", value: "LinkedIn / Corporate" },
      { label: "Wardrobe", value: "Dark suit or blazer" },
      { label: "Export", value: "1024px square" },
      { label: "Print use", value: "Cards & bios" },
    ],
    whereTitle: "Where a lawyer's portrait is judged",
    whereIntro:
      "Firm bios, legal directories, print brochures and LinkedIn each crop the same photo differently.",
    whereBlocks: [
      {
        heading: "Firm website biographies",
        paragraphs: [
          "Bio pages usually display the portrait at 300–400 pixels next to admissions, jurisdictions and representative matters. Consistency across a practice group matters more here than any single photo: a row of portraits shot in different decades and backgrounds makes a firm look smaller than it is.",
        ],
      },
      {
        heading: "Legal directories and referral profiles",
        paragraphs: [
          "Directory and referral profiles accept photos, but many have their own size and content rules and some review submissions. Check the platform's current guidance before uploading. What works almost everywhere is a plain background, a head-and-shoulders crop and business attire.",
        ],
      },
      {
        heading: "Print: brochures, cards and seminar material",
        paragraphs: [
          "CLE brochures, speaker panels and business cards print the portrait small, often in one colour. A dark blazer against a light background keeps the silhouette readable in greyscale, which a busy office or courtroom background does not.",
        ],
      },
      {
        heading: "LinkedIn and business development",
        paragraphs: [
          "LinkedIn is where a lawyer's photo is seen most often, usually in a feed at 48 pixels. The same restrained crop that works on the firm bio works there; switching to a candid shot for social is usually a downgrade.",
        ],
      },
    ],
    sampleTitle: "Corporate preset previews — studio grey, graphite and soft office backgrounds.",
    guideTitle: "Shooting an attorney source photo",
    guideIntro: "A courtroom is not a studio. The better source photo is usually taken against a blank wall with window light.",
    guideBullets: [
      {
        lead: "Wear the jacket you would wear to court",
        text: "A dark solid suit or blazer against a light wall gives the cleanest silhouette. Skip loud ties, noticeable patterns and firm-branded lapel pins.",
      },
      {
        lead: "Use window light, not overhead office light",
        text: "Overhead light deepens shadows around the eyes, which reads as tired at small sizes. Standing at an angle to a window gives definition without harshness.",
      },
      {
        lead: "Keep the expression composed, not stern",
        text: "A relaxed closed-mouth expression or a very slight smile works for most practice areas. A full grin can read as salesy; a scowl can read as hostile.",
      },
      {
        lead: "Take five frames with small variations",
        text: "straight on, a slight left turn, a slight right turn, one neutral and one with a hint of a smile. The identity pass does better with more than one angle.",
      },
      {
        lead: "Remove courtroom clutter from the frame",
        text: "No files with client names, no opposing counsel in the background and no venue signage. The preset replaces the background, but a clean original produces a cleaner result.",
      },
    ],
    guideClosing:
      "If the whole practice group is updating at once, agree on one preset, one backdrop tone and one crop before anyone shoots. There is no shared team order flow, so that agreement has to be made manually — but it is what makes a firm page look like one firm.",
    faqTitle: "Lawyer headshot questions",
    faq: [
      {
        q: "Should a lawyer smile in a headshot?",
        a: "For most practice areas, a composed expression with at most a hint of a smile is the safer choice: it reads as steady and serious. Client-facing mediation and family law practices can carry a warmer smile. Avoid extremes — a full grin reads as salesy and a scowl reads as hostile.",
      },
      {
        q: "Can I wear my robe or judicial attire?",
        a: "The preset renders the clothing in your source photos, so a robe only appears if you wear one when you shoot. Judicial and court dress rules vary by jurisdiction, so check your court's policy before publishing a portrait in robes.",
      },
      {
        q: "Will the portrait match my colleagues' photos?",
        a: "Only if you coordinate. There is no team or firm-wide order flow and no shared style guide: each person orders their own pack. Agree on the same preset, background tone and crop first, and the results will sit together far better.",
      },
      {
        q: "Is 1024px enough for a firm bio and printed material?",
        a: "For web bios, directories and LinkedIn it is more than enough. At 300dpi a 1024px square prints at about 3.4 inches, which covers a business card or a brochure headshot. For a large display print, a studio original is still the right tool.",
      },
    ],
    ctaTitle: "A portrait that reads as credible before the first meeting",
    ctaBody:
      "The $9 Sample Pack (5 headshots) is the only package on sale today. Larger packages are coming soon, and there is no firm-wide order flow yet.",
    crossLinks: [
      {
        href: "/niches/therapist-headshots",
        label: "Therapist headshots",
        body: "Warm, approachable portraits for counselors and psychologists.",
      },
      {
        href: "/niches/nurse-headshots",
        label: "Nurse headshots",
        body: "Clinical portraits for nurses and nurse practitioners.",
      },
    ],
  },
  {
    slug: "therapist-headshots",
    label: "Therapist headshots",
    badge: "For therapists, counselors & psychologists",
    title: "Therapist Headshots — AI Portraits for Counselors",
    h1: "Therapist Headshots — Warm, Trustworthy Portraits for Counselors & Psychologists",
    description:
      "AI headshots for therapists, counselors and psychologists: warm window light, a calm expression and plain backgrounds for directory and teletherapy profiles.",
    keywords: [
      "therapist headshots",
      "therapist headshot",
      "counselor headshot",
      "psychologist headshot",
      "therapy directory photo",
    ],
    defaultStyle: "Creative",
    intro: [
      "Someone looking for a therapist scrolls a directory of hundreds of faces. They are not evaluating credentials in that moment — they are trying to imagine whether they could sit in a room with you. That is a different brief from a corporate headshot: competence still matters, but the photo has to look human first.",
      "The creative preset is built for that: warmer light, a softer background and a knit or soft blazer rather than a formal suit. If a directory requires a plain, neutral background, the corporate preset with the same warm expression is the safer fallback — the expression, not the backdrop, is what makes the portrait feel approachable.",
    ],
    keyFacts: [
      { label: "Best preset", value: "Creative" },
      { label: "Alt preset", value: "LinkedIn / Corporate" },
      { label: "Export", value: "1024px square" },
      { label: "Best crop", value: "Head & shoulders" },
    ],
    whereTitle: "Where a therapist's photo is seen",
    whereIntro:
      "The same portrait appears in directories, on a teletherapy platform, on a practice website and in referral material.",
    whereBlocks: [
      {
        heading: "Therapy directories",
        paragraphs: [
          "Directory listings are a wall of small portraits and short bios. At that size, a busy background turns into noise and the expression carries almost all of the signal. Check each directory's current photo rules — many prefer or require a plain background, a clear face and no props.",
        ],
      },
      {
        heading: "Teletherapy platforms and video-call profiles",
        paragraphs: [
          "Platforms show the portrait as a small circle before a session and next to your name in search results. A warm, direct expression reads well at that size; a formal corporate photo can look clinical in a context where the client is already anxious.",
        ],
      },
      {
        heading: "The practice website and About page",
        paragraphs: [
          "On your own site the portrait sits next to your approach, modalities, fees and location. This is the one place a slightly softer, warmer image can work without a plain backdrop, as long as the text next to it stays readable.",
        ],
      },
      {
        heading: "Professional bios and referral material",
        paragraphs: [
          "Conference bios, supervision listings and referral sheets print small and often in one colour. Keep the original simple: a face-lit, low-shadow frame survives greyscale and a one-inch crop.",
        ],
      },
    ],
    sampleTitle: "Creative and corporate preset previews — warm window light and plain backgrounds.",
    guideTitle: "Shooting a therapist source photo that looks like you",
    guideIntro:
      "The goal is a photo that looks like the version of you that clients meet in session — not a corporate persona.",
    guideBullets: [
      {
        lead: "Wear what you actually wear in session",
        text: "A knit, a soft blazer or a simple shirt. A formal suit can make a therapist look like an insurance executive; a hoodie can look under-prepared for a professional listing.",
      },
      {
        lead: "Choose the light before the outfit",
        text: "Sit facing a window with a neutral wall behind you. Soft side light gives the face depth and keeps the eyes bright; overhead light either flattens them or throws shadows.",
      },
      {
        lead: "Aim for calm warmth, not a big smile",
        text: "A gentle closed-mouth smile or a soft neutral expression usually reads as grounded. A broad grin can look like a sales photo in this context.",
      },
      {
        lead: "Remove anything that identifies a client",
        text: "No files, no session notes and no second person in the frame. Even blurred paperwork is a risk you do not need on a public page.",
      },
      {
        lead: "Shoot five frames so the identity pass has range",
        text: "straight on, two small turns, one soft smile and one calmer. Small differences are enough; you do not need a dramatic pose.",
      },
    ],
    guideClosing:
      "There is no team or group-practice order flow, so if colleagues want a consistent row of photos, agree on the same preset and background before anyone shoots. For most solo practices the only rule that matters is choosing the image that feels like the person clients will actually meet.",
    faqTitle: "Therapist headshot questions",
    faq: [
      {
        q: "Which preset should a therapist choose?",
        a: "The creative preset gives the warmest, most human result and suits most private practices. If your directory requires a plain background, use the corporate preset instead; the expression you shot — calm and warm — carries over, and the backdrop stays neutral.",
      },
      {
        q: "Should I smile in a therapist headshot?",
        a: "A gentle, closed-mouth smile or a soft neutral expression generally reads as grounded and approachable. A wide grin can look like advertising in a context where clients are looking for calm. Take both and compare at thumbnail size before deciding.",
      },
      {
        q: "Will directories accept this kind of portrait?",
        a: "Directories set their own rules on photo content, size and cropping, and those rules change. This portrait is generated from your own photos and preserves your likeness, but check each platform's current guidance on professional photos before uploading, and use a plain background if the rules ask for one.",
      },
      {
        q: "Can I use the same photo on my website and in print?",
        a: "Yes. A 1024px square covers directory tiles, video-call avatars, website bios and small print at about 3.4 inches on a 300dpi page. For a large conference poster, a studio original or the enhanced-resolution packages (coming soon) will serve you better.",
      },
    ],
    ctaTitle: "A portrait that feels like the room you offer",
    ctaBody:
      "The $9 Sample Pack (5 headshots) is the only package on sale today. Larger packages are coming soon, and there is no practice-wide order flow yet.",
    crossLinks: [
      {
        href: "/niches/lawyer-headshots",
        label: "Lawyer headshots",
        body: "Restrained, credible portraits for attorneys and firms.",
      },
      {
        href: "/niches/dentist-headshots",
        label: "Dentist headshots",
        body: "Smile-forward clinical portraits for dental practices.",
      },
    ],
  },
];

export function getNiche(slug: string): NicheContent | undefined {
  return NICHES.find((niche) => niche.slug === slug);
}

export function nichePath(slug: string): string {
  return `/niches/${slug}`;
}
