/* Case-study modal texts. The facts, decisions and results are the
   approved row 27 texts («Завдання», 2026-12-05); chart row 34
   (2026-12-06) restructured them into scannable bullets — Challenge /
   Decision / Result — because users do not read paragraph blocks.
   Every bullet traces to the original approved text or the homepage
   captions: no invented numbers, quotes or claims.
   The draft proof layer was removed 2026-12-05 (chart row 30):
   no placeholder text ships in the reader.
   The Isabelle client quote was removed from the modal 2026-12-05
   (chart row 31): it already lives on the main page in the testimonial. */

export interface CaseStudySection {
  label: string;
  bullets: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  ariaLabel: string;
  builtWith?: string;
  lead: string;
  sections: CaseStudySection[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'isabelle',
    title: 'Isabelle Guertin',
    ariaLabel: 'Read the Isabelle Guertin case study',
    builtWith:
      'Built with: React + Vite (prerendered static site) · Tailwind CSS · Cloudflare Pages · Resend for the contact form.',
    lead: 'The hardest decision was not how to modernize the site. It was what had to carry over.',
    sections: [
      {
        label: 'Challenge',
        bullets: [
          'A practice she had led with her father, now on her own — and a WordPress site that looked and felt dated.',
          'The legacy domain had to carry its weight into the new site on the new platform, even though its SEO results were unknown.',
          'A regulated profession: no louder brand, no marketing fluff, and no promises it cannot make.',
        ],
      },
      {
        label: 'Decision',
        bullets: [
          'One call, total: I came prepared with a live sketch she could react to — then kept building.',
          'Her corrections went into a comment feature built into the preview: point at the exact place, no design tool, no string of calls.',
          'Do not cut proof just to make the page shorter — make it scannable: the long review’s highlight on top, the full comment scrollable underneath.',
        ],
      },
      {
        label: 'Result',
        bullets: [
          'Within weeks of launch, calls from potential clients every day — sometimes as many as three a day.',
          'On launch day, she was found through ChatGPT by someone describing the problem, not typing her name.',
          'A search snapshot on 17 November 2026: first for her name, and first for the generic service query.',
        ],
      },
    ],
  },
  {
    id: 'terry',
    title: 'Terry Fox Foundation',
    ariaLabel: 'Read the Terry Fox Foundation case study',
    lead: 'The hardest decision was not how to design the poster. It was who gets to make it.',
    sections: [
      {
        label: 'Challenge',
        bullets: [
          'Volunteers across the country needed posters for their local events — every version waited on a team designer whose hands were already full.',
          'A charity cannot hire freelancers for every small change.',
          'Handing volunteers the design itself risked the one thing the Foundation cannot afford to lose: a consistent, recognizable brand.',
        ],
      },
      {
        label: 'Decision',
        bullets: [
          'Split the work: the design is locked into the system — font, layout, colours, logo placement. Volunteers only fill in fields: their event, their line, QR code on or off, the size they need.',
          'The wrong result is impossible by construction — they can generate, edit, save and export, and they cannot break the brand.',
          'Real use shaped the tool: an advanced volunteer’s need became a “Figma lite” edit mode, with two rules still locked — the font and the poster image cannot change.',
        ],
      },
      {
        label: 'Result',
        bullets: [
          'Volunteers create on-brand posters themselves.',
          'Hours of repetitive work became custom posters in seconds.',
          'No more email chains, no more wasted back-and-forth, no designer time spent on work a tool can do.',
        ],
      },
    ],
  },
];
