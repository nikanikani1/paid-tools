import type { FaqItem } from "@/lib/seo";

/**
 * Bottom-funnel guide pages for the landscape brand only (YardCanvas).
 *
 * These are deliberately separate from `lib/guides.ts`, which serves the
 * hair-colour brand's /guides route. The /landscape-guides route only renders
 * when BRAND.kind === "landscape"; the hair build generates 404s for these
 * paths, mirroring how /guides behaves on the landscape deployment.
 *
 * Copy rules: describe what the AI edit does and where it stops. No invented
 * reviews, ratings, customer counts, guaranteed results or design services.
 */
export type LandscapeGuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { href: string; label: string }[];
};

export type LandscapeGuide = {
  slug: string;
  /** Short label for the visible breadcrumb and eyebrow. */
  navLabel: string;
  /** Anchor text used when this guide is linked from the other two guides. */
  linkLabel: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  sections: LandscapeGuideSection[];
  faqs: FaqItem[];
};

export const LANDSCAPE_GUIDES: LandscapeGuide[] = [
  {
    slug: "ai-landscape-design",
    navLabel: "AI landscape design",
    linkLabel: "AI landscape design: what AI can and cannot do",
    title: "AI Landscape Design: See Your Yard Before You Dig",
    description:
      "What AI landscape design can really do: turn one yard photo into four planting and hardscape concepts you can brief a contractor with. $9 one-time, no free trial.",
    h1: "AI Landscape Design: See Your Yard Before You Dig",
    eyebrow: "Landscape guide · AI design",
    intro: [
      "AI landscape design takes a photo you already have and returns a visual version of your yard in a style you choose. That is a narrower job than it sounds, and a useful one: most homeowners do not need a full construction set to decide whether they want more gravel, less lawn or a quieter planting palette. They need to see the direction on their own house before paying anyone.",
      "This guide covers what an AI landscape design can tell you, where it stops, and how to use the images as a briefing tool rather than decoration.",
    ],
    sections: [
      {
        heading: "What an AI landscape design actually produces",
        paragraphs: [
          "You upload one daylight photo, pick a direction, and the model re-renders the planting, paving, lawn and lighting while trying to hold the house, roof, fence and camera angle in place. The output is four concept images, not a plan: no measurements, no plant schedule, no drawing set.",
          "The four variants matter. The first render usually leans on the most obvious cues of a style; comparing four shows the range inside one direction and gives you something specific to react to.",
        ],
      },
      {
        heading: "What to read from a concept image",
        paragraphs: [
          "Read each image as a mood board, not a specification:",
        ],
        bullets: [
          "Planting density and height: does the yard feel open, layered or enclosed?",
          "Hardscape: how much gravel, paving or stone appears, and where it runs.",
          "Mood: a restrained green-and-grey palette or a flower-heavy border.",
          "Whether the house still looks like your house after the edit.",
          "Focal points: a tree, a boulder, a seating area or a path that pulls the eye.",
        ],
      },
      {
        heading: "Where AI landscape design stops",
        paragraphs: [
          "A render does not know your soil, slope, drainage, hardiness zone or budget. It cannot measure anything, so it cannot produce a planting plan, an irrigation design, a retaining-wall section, a permit drawing or a quote. It also cannot promise that a shrub will survive your winters or a dry season.",
          "Image models can invent details too: a path that runs into a fence, a planter with no access, a window shifted two feet. Treat every concept as an image to discuss, not proof that the layout is buildable.",
        ],
      },
      {
        heading: "A workflow that gets value from one photo",
        paragraphs: [
          "The steps are short, and the order matters:",
        ],
        bullets: [
          "Photograph the yard in flat daylight, wide enough to show the house and the area you want to change.",
          "Pick the direction closest to what you want before you run it; comparing directions inside one render muddies the answer.",
          "Keep the two strongest concepts and write down the concrete changes you want: less lawn here, gravel there, taller screening on the boundary.",
          "Take the images and your notes to a local landscaper, and ask what is realistic for the site.",
        ],
        links: [
          { href: "/styles/japanese", label: "Japanese garden direction" },
          { href: "/styles/cottage", label: "Cottage garden direction" },
          { href: "/styles/lowwater", label: "Low-water / native direction" },
        ],
      },
      {
        heading: "What it costs and when to pay for a real plan",
        paragraphs: [
          "One AI landscape design run is $9 for four concepts from one photo and one style, paid once. There is no subscription, no auto-renewal and no free trial. If the run fails or the images are unusable, the refund policy covers a refund or a re-run.",
          "That price buys exploration, not documentation. The moment the project needs drawings, levels or quantities, the next step is a local professional or proper design software, and the AI concepts become page one of the brief.",
        ],
        links: [
          { href: "/pricing", label: "What the $9 pack includes" },
          { href: "/landscape-guides/backyard-design-app", label: "Planning a backyard from a photo" },
          { href: "/landscape-guides/landscape-design-software", label: "Landscape design software compared" },
        ],
      },
    ],
    faqs: [
      {
        q: "Is AI landscape design accurate?",
        a: "It is a visual approximation, not a survey. The model re-renders a plausible version of the style from your photo; it cannot measure your yard or promise that a path, plant or wall will work on your site. Use it to choose a direction, not to specify work.",
      },
      {
        q: "Can I build from an AI landscape design?",
        a: "No. A build needs measurements, drainage, grading, plant selection and permits from someone who has seen the site. The concepts are a briefing tool for that professional, not construction documents.",
      },
      {
        q: "How much does an AI landscape design cost?",
        a: "One run is $9 for four concept images from one photo and one style, paid once. There is no subscription or free trial; if the delivery fails or the images are unusable, the refund policy covers a refund or re-run.",
      },
      {
        q: "What photo should I use?",
        a: "A sharp, wide, daylight photo that shows the house and the area you want to change. Avoid night shots, heavy shade, listing screenshots and cars or bins in the foreground; the cleaner the frame, the less the model has to guess.",
      },
    ],
  },
  {
    slug: "backyard-design-app",
    navLabel: "Backyard design app",
    linkLabel: "Backyard design app: what to look for",
    title: "Backyard Design App: One Photo, Four Concepts",
    description:
      "How a backyard design app works from one photo: four backyard concepts, then a clear brief for a landscaper. $9 one-time, no subscription and no free trial.",
    h1: "Backyard Design App: One Photo, Four Backyard Concepts",
    eyebrow: "Landscape guide · Backyard planning",
    intro: [
      "A backyard design app is usually asked to do one of two very different jobs: show you what a style would look like in your own yard, or produce a plan you can build from. Most apps are good at the first and honest about not doing the second.",
      "This guide focuses on the first job: what to look for when you compare backyard design apps, how to photograph a small yard so the concept is useful, and the decisions a picture cannot make for you.",
    ],
    sections: [
      {
        heading: "What a backyard design app should do",
        paragraphs: ["The bar is not high, but it is specific. A useful app should:"],
        bullets: [
          "Start from your own photo, not a generic template or a stock garden.",
          "Keep the house, fence and camera angle recognisable while changing planting, paving and lighting.",
          "Offer distinct directions such as Japanese, cottage and low-water instead of one filtered look.",
          "Return several variants so you can compare, not a single take-it-or-leave-it image.",
          "State the price once, without a subscription or a credit system.",
        ],
      },
      {
        heading: "Photographing a backyard so the concept works",
        paragraphs: [
          "Stand at the door or the corner that gives the widest view, shoot in flat daylight, and keep the whole area in frame, including the fence line and the house wall. A phone at chest height is fine; a tilted, close-up or night photo gives the model too little to work with.",
          "If the yard has two zones, such as a small lawn and a side path, pick the one you are trying to change. One run handles one photo and one style, so choose the view that matches your question.",
          "Clear cars, bins, hoses and washing from the foreground where you can. The model may copy or reshape them, and a concept cluttered with temporary objects is harder to read.",
        ],
      },
      {
        heading: "Backyard constraints a render will miss",
        paragraphs: [
          "A backyard has constraints a front garden often does not: privacy from neighbours, shade for a seating area, drainage away from the house, access for tools and a place to store them. An edit can suggest a screen or a raised bed, but it cannot check whether the fence is yours, where the water runs or whether a wall needs permission.",
          "Small yards amplify mistakes. A tree that looks right in a render can shade out the whole lawn or crowd a path in reality. Ask a local professional about mature size, roots and clearance before buying anything.",
        ],
      },
      {
        heading: "From concept to a landscaper brief",
        paragraphs: [
          "The four images only earn their price if they change the conversation with a professional. A workable handover looks like this:",
        ],
        bullets: [
          "Pick the direction that feels right and note the two or three changes you care about most.",
          "Say what the yard is for: privacy, low maintenance, children, a dog, outdoor dining.",
          "Name a budget range; it decides planting size and hardscape more than any picture does.",
          "Expect the professional to redraw the idea with real measurements and local species.",
        ],
      },
      {
        heading: "Choose a direction before you choose a pack",
        paragraphs: [
          "The three landscape direction pages use the same demo yard, so you can compare the planting language before spending anything:",
          "When you are ready, one $9 pack covers one backyard photo and one style and returns four concepts as PNG downloads. There is no free trial and no subscription, so treat the pack as a single comparison, not a workspace to build a plan in. Failed or unusable deliveries are covered by the refund or re-run policy.",
        ],
        links: [
          { href: "/styles/japanese", label: "Japanese garden direction" },
          { href: "/styles/cottage", label: "Cottage garden direction" },
          { href: "/styles/lowwater", label: "Low-water / native direction" },
          { href: "/pricing", label: "What the $9 pack includes" },
          { href: "/landscape-guides/ai-landscape-design", label: "AI landscape design: what AI can and cannot do" },
          { href: "/landscape-guides/landscape-design-software", label: "Landscape design software compared" },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need measurements to use a backyard design app?",
        a: "For the concept, no: it works from a photo. For the build, yes: a landscaper needs measurements, levels and access details. The app's output is a visual brief, not a dimensioned layout.",
      },
      {
        q: "Can a backyard design app plan a small backyard?",
        a: "It can show planting density, paving and screens in a small space, often the most useful thing to see. It cannot confirm sightlines, mature plant size or drainage, so have a local professional check the idea.",
      },
      {
        q: "Do I need design experience?",
        a: "No. Pick a direction you like and compare the four concepts. The judgement that matters is yours: privacy, how much maintenance you want, how the yard is used.",
      },
      {
        q: "How much does it cost, and is there a free trial?",
        a: "$9 once for four concepts from one backyard photo and one style. No free trial, no subscription; failed or unusable deliveries are covered by the refund or re-run policy.",
      },
    ],
  },
  {
    slug: "landscape-design-software",
    navLabel: "Landscape design software",
    linkLabel: "Landscape design software vs. an AI photo tool",
    title: "Landscape Design Software vs. AI Photo Tools",
    description:
      "Landscape design software draws plans to scale; AI photo tools show your own yard in a style. Where each fits, and how to brief a designer. $9 AI concepts, one-time.",
    h1: "Landscape Design Software: Where AI Photo Tools Fit",
    eyebrow: "Landscape guide · Tools compared",
    intro: [
      "Landscape design software is built to draw: measured plans, planting schedules, irrigation layouts, elevations and sometimes 3D models. AI photo tools are built to show: they take one photo and return a plausible version of your yard in a direction you pick.",
      "They are not competitors. This guide explains what each is good for, how much skill each demands, and how to combine a quick AI concept with proper software or a designer so a project does not stall at the picture stage.",
    ],
    sections: [
      {
        heading: "What landscape design software does well",
        paragraphs: [
          "Drafting tools earn their place when the project moves from taste to construction:",
        ],
        bullets: [
          "Draws beds, paths and structures to scale with real measurements.",
          "Produces planting schedules, quantities and sometimes cost estimates.",
          "Handles grading, levels, irrigation and construction details.",
          "Keeps a versioned plan a contractor can build from.",
        ],
      },
      {
        heading: "What an AI photo tool does well",
        paragraphs: [
          "AI tools skip the drawing and go straight to the impression. Upload a photo, choose a style, and you get four concepts in that direction with the house and camera angle held as steady as the model can manage. It is fast, cheap and visual, which is what most first decisions actually need.",
          "The output is a reference, not a plan: no measurements, no plant list, no irrigation design, no permit detail and no cost estimate. That is fine when the question is whether you want a direction, and not fine when the question is how to build it.",
        ],
      },
      {
        heading: "Which one to reach for first",
        paragraphs: [
          "If you are still deciding between directions, start with the photo tool. It costs less than a designer's first meeting and gives you something concrete to react to. The three landscape direction pages below show the same demo yard in different planting languages:",
          "If you already know the direction and need to build, start with the software or a designer. A picture cannot resolve levels, drainage or quantities, and those are the questions that stop a project.",
          "The useful sequence is often the reverse of the expensive one: narrow the direction with AI concepts, then pay a professional to draw it properly. That keeps the paid work focused on engineering and plant selection instead of exploration.",
        ],
        links: [
          { href: "/styles/japanese", label: "Japanese garden direction" },
          { href: "/styles/cottage", label: "Cottage garden direction" },
          { href: "/styles/lowwater", label: "Low-water / native direction" },
        ],
      },
      {
        heading: "Skills, cost and the honest trade-off",
        paragraphs: [
          "Software rewards patience. Layers, symbols, dimensions and plant libraries are learnable but not instant, and a wrong setting can hide a mistake until the contractor finds it. AI tools reward a good photo and a clear question, but they cannot check themselves either: invented paths and shifted windows happen.",
          "A one-time $9 AI pack is a low-risk way to test whether a direction suits the house before spending more. The trade-off is scope: four images and one style per pack, no subscription, no free trial, and refunds only when a delivery fails or is unusable.",
        ],
        links: [
          { href: "/pricing", label: "What the $9 pack includes" },
          { href: "/landscape-guides/ai-landscape-design", label: "AI landscape design: what AI can and cannot do" },
          { href: "/landscape-guides/backyard-design-app", label: "Backyard design app: what to look for" },
        ],
      },
    ],
    faqs: [
      {
        q: "Is landscape design software the same as an AI photo tool?",
        a: "No. Software draws measured plans and schedules; AI photo tools re-render your yard photo in a style. One is for building and costing, the other for choosing a direction quickly.",
      },
      {
        q: "Do I need CAD skills to design a landscape?",
        a: "For measured plans, some training is unavoidable. For a visual direction, no: an AI concept needs a photo and a choice of style. If the project needs permits or structural work, a professional should draw and sign it.",
      },
      {
        q: "Can AI replace landscape design software?",
        a: "No. AI can suggest a look, but it does not measure, schedule plants, calculate drainage or produce buildable drawings. Use it before the software, not instead of it.",
      },
      {
        q: "How much do the AI concepts cost?",
        a: "$9 one-time for four concept images from one photo and one style, with no subscription and no free trial. Failed or unusable deliveries are covered by the refund or re-run policy; the pricing page lists exactly what is included.",
      },
    ],
  },
];

export function getLandscapeGuide(slug: string): LandscapeGuide | undefined {
  return LANDSCAPE_GUIDES.find((guide) => guide.slug === slug);
}
