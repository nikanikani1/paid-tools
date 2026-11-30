import type { FaqItem } from "@/lib/seo";

export type Guide = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
  faqs: FaqItem[];
};

export const GUIDES: Guide[] = [
  {
    slug: "hair-color-simulator",
    title: "Hair Color Simulator — See a Shade on Your Selfie Before You Dye",
    description:
      "Use a hair colour simulator to preview copper, black or pastel shades on your own selfie. See what the AI edit can and cannot tell you before booking a salon visit.",
    h1: "Hair Color Simulator: See the Shade Before You Dye",
    intro: [
      "A hair colour simulator lets you preview a shade on your own face instead of guessing from a swatch or a stranger's photo. HueMirror turns one clear selfie into four face-preserving looks in the shade family you pick, so you can compare warm copper against cool black before committing to a salon appointment.",
      "This guide explains what a simulator is useful for, where it stops, and how to get a preview that is actually helpful to your stylist.",
    ],
    sections: [
      {
        heading: "What a hair colour simulator can tell you",
        bullets: [
          "Whether a shade family flatters your skin tone and contrast level in a photo.",
          "How a colour reads in different lighting: warm salon light versus daylight.",
          "Which reference image is clearer to show your stylist than a colour swatch.",
          "Whether a bigger change, such as copper or pastel, is worth a consultation.",
        ],
      },
      {
        heading: "What it cannot tell you",
        paragraphs: [
          "A photo edit is not a dye test. Your hair's history — previous colour, bleach, porosity and grey coverage — changes how a formula processes. A simulator cannot predict the exact salon result, processing time or aftercare, and it should never replace a strand test or a professional consultation.",
          "HueMirror's product copy is explicit about this: the images are a visual reference, not a guarantee of a specific dye result. Use them to start a better conversation, not to skip one.",
        ],
      },
      {
        heading: "How to get a useful preview",
        bullets: [
          "Use a recent front-facing selfie with even light and your whole head visible.",
          "Avoid heavy filters, hats and sunglasses; they give the model less hair to work with.",
          "Pick the closest shade family first, then compare the four returned looks.",
          "Show your stylist the image plus your hair history, not the image alone.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a hair colour simulator accurate?",
        a: "It is a visual approximation, not a formula. It helps you compare shade families and lighting, but the final result depends on your hair history and the stylist's dye.",
      },
      {
        q: "Can I use a simulator for bleach or a big transformation?",
        a: "Use it as a conversation starter. Bleach, correction and grey coverage need an in-person assessment, a strand test and a realistic plan from a professional.",
      },
    ],
  },
  {
    slug: "try-hair-color-online",
    title: "How to Try Hair Color Online Without a Salon Visit",
    description:
      "A practical way to try hair colour online: what photo to use, how AI previews work, how to compare shades, and when to stop guessing and see a stylist.",
    h1: "How to Try Hair Color Online (Without Guessing)",
    intro: [
      "Trying a hair colour online is mostly about reducing uncertainty before you spend money at a salon. The workflow is simple: upload one clear selfie, choose a shade family, and compare four generated looks. The hard part is knowing which preview is useful and which one is just a convincing picture.",
      "This guide walks through the practical steps and the limits of an AI preview.",
    ],
    sections: [
      {
        heading: "1. Start with a photo that shows your hair",
        paragraphs: [
          "A front-facing photo with even light, your whole head visible and no hat or heavy filter gives the model the most to work with. If part of your hair is cropped out or the photo is very low-light, the edit has less information and the result is less useful.",
        ],
      },
      {
        heading: "2. Compare shade families, not single swatches",
        paragraphs: [
          "A swatch shows a colour in isolation. A preview shows the colour next to your skin, eyes and contrast level, which is what actually matters. Compare copper against black, or a warm brown against a cool brown, rather than comparing two nearly identical hex codes.",
        ],
      },
      {
        heading: "3. Treat the result as a reference, not a promise",
        paragraphs: [
          "AI image models are probabilistic: two runs on the same photo can differ, and a small number of outputs contain artifacts. The preview is useful for direction and lighting; it cannot account for your hair's porosity, previous colour or how a specific dye will process.",
          "That is why the sensible next step is a consultation or strand test, especially for bleach, correction or a major change.",
        ],
      },
      {
        heading: "4. Bring the image to your stylist",
        bullets: [
          "Show the shade family you liked and the one you rejected; both are useful.",
          "Explain your hair history: previous colour, bleach, treatments and grey coverage.",
          "Ask for a strand test before a full application if the change is significant.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I try hair colour online for free?",
        a: "HueMirror does not offer a free trial because image generation costs AI credits. The entry point is a one-time $4.90 pack for four looks; the refund policy covers a failed or unusable delivery.",
      },
      {
        q: "Will the online preview match the salon result?",
        a: "No. It is a visual reference generated from one photo. Your stylist's dye, your hair history and aftercare determine the final result.",
      },
    ],
  },
];
