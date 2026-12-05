/* Case-study modal texts — verbatim from Iryna's chart row 27
   («Завдання», 2026-12-05). Do not edit the wording here; the
   [TO CONFIRM] proof-layer placeholders are hers to replace. */

export interface CaseStudy {
  id: string;
  title: string;
  ariaLabel: string;
  paragraphs: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'isabelle',
    title: 'Isabelle Guertin',
    ariaLabel: 'Read the Isabelle Guertin case study',
    paragraphs: [
      "Built with: React + Vite (prerendered static site) · Tailwind CSS · Cloudflare Pages · Resend for the contact form.",
      "The hardest decision was not how to modernize the site. It was what had to carry over.",
      "Isabelle was continuing a practice she had led with her father, now on her own. The old WordPress site looked and felt dated. We did not know its SEO results, and she never claimed they were strong. Still, we wanted the legacy domain to carry its weight into the new site on the new platform. She needed a new foundation to grow from — not a louder brand, not marketing fluff, and not promises a regulated profession cannot make.",
      "We had one call. Total. I came prepared from a brief description of her needs and showed her a live sketch she could react to — not polished, not finished, just clear enough for her to say “that's it, keep going” or “no, totally no.” Going through the prototype, she felt I understood her tone of voice, her positioning, and what the site had to do. Then I kept building.",
      "She worked on copy that was truly hers. I built a simple comment feature into the preview so she could point at the exact place, say what to add, remove, or change, and be sure I received it in context. No design tool, no technical account, no string of calls to explain where a correction belonged.",
      "My job was to anticipate what her first independent site needed, suggest what was possible, and implement only what she wanted: her expertise, her services, her promise. Honest and professional. Clear information architecture, a modern converting flow, nothing extra — and yes, a lot of text, because in her market the text is the trust.",
      "Underneath, the build had to let the legacy domain carry its weight into the new platform: old URLs redirected to the new pages, while the new site became fast, responsive, and modern in every way.",
      "I also made the site readable to AI search, not only to Google: structured data for the practice, the person, and her services; bilingual pages with clear language signals; AI crawlers explicitly allowed; and an llms.txt so assistants can understand who she is, what she does, and when to recommend her. On launch day, she was found through ChatGPT by someone describing the problem, not typing her name.",
      "The same rule shaped the details: do not cut proof just to make the page shorter. Make it scannable.",
      "One client review was very long. Cutting it would have removed the proof of how Isabelle works and the problems she solved. So the main highlight sits on top, with the full comment scrollable underneath. Fast to scan; complete for anyone who needs the evidence.",
      "Her old About page had the same problem: a lot of important text, impossible to scan. The new layout uses two columns — her image, the main bio, and a timeline for scanners. Enough to trust her, without being bored.",
      "Privacy and legal content are separate pages, not modals. Each has its own URL, can be found and linked directly, and is easy to return to. Better for SEO, better for UX, and better for trust in a regulated market.",
      "And the contact flow follows how Isabelle actually works. She loves calls, so the call button is always there and easy to tap. For people who would rather write, the form solves the problem for now. No booking system she did not ask for.",
      "What changed: within weeks of launch, Isabelle was receiving calls from potential clients every day, sometimes as many as three a day. A search snapshot on 17 November 2026 had the site first for her name and first for the generic service query.",
      "In her words: “Your website is so effective that I'm now receiving calls every day from potential clients looking for assistance with their claims — sometimes as many as three a day! I guess I'll have to learn to say no… at least once in a while!”",
      "Proof layer — draft, replace placeholders before publishing**\n- Role: [TO CONFIRM — strategy, design, build, launch]\n- Timeline: [TO CONFIRM]\n- Artifacts to show: first live sketch · comment feature in context · highlighted + scrollable full review · two-column About with timeline · separate legal pages · always-visible call button + form\n- AI workflow: [TO CONFIRM — where AI helped build/test; AI-search layer shipped on the site]\n- Result: calls every day, sometimes three a day; first in the 17 November 2026 search snapshot"
],
  },
  {
    id: 'terry',
    title: 'Terry Fox Foundation',
    ariaLabel: 'Read the Terry Fox case study',
    paragraphs: [
      "The hardest decision was not how to design the poster. It was who gets to make it.",
      "Volunteers across the country needed posters for their local events — a QR code added, then removed, one extra line, a different size, one more fix. Every version waited on a team designer whose hands were already full, and a charity cannot hire freelancers for every small change. But handing volunteers the design itself risked the one thing the Foundation cannot afford to lose: a consistent, recognizable brand.",
      "So I split the work. The design is locked — font, layout, colours, logo placement live in the system, not in a guideline. The volunteer only fills in fields: their event, their line, QR code on or off, the size they need. They can generate, edit, save, come back later, and export — and they cannot break the brand, because the wrong result is impossible by construction.",
      "Then real use changed the tool.",
      "The first version had fields, not an edit mode. A more advanced volunteer needed to add small text the fields did not allow and scale it so the poster would still look right. So I built “Figma lite”: a sidebar with only the essential controls, named in natural language for a non-designer. Add a line. Change text size, letter spacing, line spacing, position, and alignment. Two rules stay locked: the font cannot change, and the poster image cannot change.",
      "Sign-in came the same way. At first, anyone could use, edit, and download. Then a manager needed to save changes and come back later, so Firebase was added: save as a new draft or replace the current version.",
      "The more the tool is used, the more feedback improves it. The result stays the same: no more email chains, no more wasted back-and-forth, no designer time spent on work a tool can do.",
      "Proof layer — draft, replace placeholders before publishing**\n- Role: [TO CONFIRM — product design, build, iteration with the team]\n- Timeline: [TO CONFIRM]\n- Artifacts to show: fields-only first version · Figma-lite sidebar · saved drafts\n- AI workflow: [TO CONFIRM — where AI helped build/test, what stays deterministic in the tool]\n- Result: hours and days of back-and-forth became a poster finished in seconds; [TO CONFIRM — posters/events/team usage]"
],
  },
];
