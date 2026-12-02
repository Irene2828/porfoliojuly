'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '@/app/components/Projects.css';
import SectionDivider from '@/app/components/SectionDivider';
import GuertinProject from './GuertinProject';
import GenericWhiteCard from './GenericWhiteCard';
import PosterGallery from './PosterGallery';

const textVariant = {
  hidden: { y: 25, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }
  }
};

interface ProjectsV2Props {
  initialProjects?: any[];
  showWorkflowAutomations?: boolean;
  recentProjects?: boolean;
  excludeProjectIds?: string[];
}

function DeviceVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={alt}
      onMouseEnter={(event) => {
        if (!window.matchMedia('(hover: hover)').matches) return;
        event.currentTarget.play().catch(() => {});
      }}
      onMouseLeave={(event) => {
        event.currentTarget.pause();
        event.currentTarget.currentTime = 0;
      }}
    />
  );
}

function DevicePair({ desktopSrc, desktopVideoSrc, phoneImgSrc, phoneVideoSrc, alt, modal = false, className }: { desktopSrc: string; desktopVideoSrc?: string; phoneImgSrc?: string; phoneVideoSrc?: string; alt: string; modal?: boolean; className?: string }) {
  return (
    <div className={`case-pair${modal ? ' modal-pair' : ''}${className ? ` ${className}` : ''}`}>
      <div className="pair-desktop">
        {desktopVideoSrc ? (
          <DeviceVideo src={desktopVideoSrc} poster={desktopSrc} alt="" />
        ) : (
          <img src={desktopSrc} alt={alt} />
        )}
      </div>
      <div className="pair-phone">
        {phoneVideoSrc ? (
          <DeviceVideo src={phoneVideoSrc} poster={phoneImgSrc} alt="" />
        ) : (
          <img src={phoneImgSrc} alt="" />
        )}
      </div>
    </div>
  );
}

export default function ProjectsV2({ initialProjects = [], showWorkflowAutomations = true, recentProjects = false, excludeProjectIds = [] }: ProjectsV2Props) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const HOVER_MEDIA: Record<string, { staticSrc: string; hoverSrc: string }> = {};
  const TAB_CASE_IDS: Record<'internal-tools' | 'websites' | 'workflow-automations', string[]> = {
    'internal-tools': ['v2-1'],
    websites: ['v2-2', 'v2-3', 'v2-4'],
    'workflow-automations': ['v2-6'],
  };
  const scrollTrackRef = useRef<HTMLDivElement>(null);

  const initialProjectsData = [
    {
      id: 'v2-1',
      title: 'Terry Fox Foundation / Internal Poster tool',
      slug: 'terry-fox-run',
      subline: 'Every city runs its own event. Every poster has to stay on brand.',
      stack: 'Codex · Antigravity · Google Stitch',
      hoverLabel: 'Tap to Zoom',
      teaser: 'On-brand posters in minutes for teams in every city — no designer bottleneck, no waiting days.',
      annotations: [
        { markerNumber: 1, title: 'Locked Template', text: 'Anyone can make an on-brand poster in minutes.' },
        { markerNumber: 2, title: 'Simple by default, deep on demand', text: 'The 3-step flow covers most posters; the full editor with placement controls is one click away, not in the way.' },
        { markerNumber: 3, title: 'Approval before it ships', text: 'Nothing goes out until the event’s owner has seen it.' }
      ],
      statsTitle: 'Impact',
      stats: [
        { 
          chip: 'Before', 
          text: 'Designers were the bottleneck.', 
          sub: 'Every poster was made by hand in Figma, one at a time. Volunteers waited days for a single poster, and designers were pulled away from bigger work. Asking AI instead wasn’t an answer either: a new layout every time, colours that drift, text that wanders. A national run needs the same poster in every city.'
        },
        { 
          chip: 'After', 
          text: 'Minutes instead of days', 
          sub: "One set of details fills all five formats at once, and the clean structure lets an AI agent fill the fields directly. Volunteers and managers run the whole flow themselves — and a person still previews and approves every poster before it goes out." 
        }
      ],
      image: '/assets/poster-tool/01-details-and-download.png'
    },
    {
      id: 'v2-2',
      title: 'Isabelle Guertin // rguertin.ca',
      slug: 'guertin-isabelle',
      subline: 'A 20-year claims expert, hidden behind an outdated WordPress site.',
      hoverLabel: 'Tap to Zoom',
      teaser: 'A solo expert’s whole practice online — credibility up front, booking one step away.',
      statsTitle: 'Impact',
      annotations: [
        { 
          markerNumber: 1, 
          title: 'Credibility Up Front', 
          text: '20 years of experience, stated in the first line — not buried in an About page.' 
        },
        { 
          markerNumber: 2, 
          title: 'Plain Words', 
          text: 'Claims expertise rewritten so a stressed homeowner understands it in one read.' 
        },
        { 
          markerNumber: 3, 
          title: 'One Step In', 
          text: 'A short form and a phone number. The person you hire is the person who handles your file.' 
        }
      ],
      stats: [
        { 
          chip: 'Before', 
          text: 'Outdated WordPress', 
          sub: 'It didn’t carry her credibility: a 20-year expert behind a generic site, services in insider language, and no clear way for a client in trouble to reach her.'
        },
        { 
          chip: 'After', 
          text: 'Live at rguertin.ca', 
          sub: "The site now presents her at the level she works at. A client in trouble can understand what she does, see proof that it works, and reach her in one step — and a municipality sees a specialist, not a generalist." 
        }
      ],
      image: '/assets/guertin-desktop.png',     },     { id: 'v2-3', title: 'BuyUkrainian', slug: 'buyukrainian', subline: 'Case 03 · BuyUkrainian', stack: 'Codex · Antigravity · Figma', hoverLabel: 'Tap to Zoom', teaser: 'Ukrainian-made products on one map — 28 stores across Canada, and anyone can add a missing one.', annotations: [ { markerNumber: 1, title: 'Buy Ukrainian in Canada', text: 'BuyUkrainian.ca makes it easier to find products from Ukraine in Canadian stores.' }, { markerNumber: 2, title: 'A map and a directory', text: 'Products listed, stores on the map — and a way to add a store that is missing.' }, { markerNumber: 3, title: '105 products listed', text: 'The recording shows the directory as it stood when it was filmed.' }, ], statsTitle: 'At a glance', stats: [ { chip: '01', text: 'A map of Ukrainian products in Canada.', sub: 'Search by city or product, and find the Canadian stores that carry them.' }, { chip: '02', text: 'One rule for every listing.', sub: 'Only products made in Ukraine. Every store is checked before it appears on the map.' }, ], image: '/buyukrainian-mobile-case4.mp4', }, { id: 'v2-4', title: 'Dorion Driving Academy', slug: 'dorion-driving-academy', subline: 'Case 04 · Dorion', hoverLabel: 'Tap to Zoom', annotations: [ { markerNumber: 1, title: 'Your progress at a glance', text: 'The dashboard shows 16 of 25 required lessons done, with an estimated completion date of August 26.' }, { markerNumber: 2, title: 'Cancel, with the policy up front', text: 'Swipe a session, tap Cancel: the policy shows first — free with 24+ hours notice — then the lesson is cleared, the refund processed and a receipt emailed.' }, { markerNumber: 3, title: 'Reschedule in one pass', text: 'Scroll the dates to Jun 02, pick 14:00, choose the instructor and confirm. Session 20 is locked in — no calls, no emails back-and-forth.' } ], statsTitle: 'At a glance', stats: [ { chip: '01', text: 'Booked from the phone, not the office.', sub: 'A prototype to change the regular spreadsheets and phone ping-pong experience of a local school on a competitive market, with a custom scheduling app.' }, { chip: '02', text: 'Progress, visible.', sub: 'The dashboard tracks the lessons done and the estimated finish date, so students always know where they stand.' } ], image: '/dorion-driving-flow.mp4', teaser: 'Making driving school cancellations and rescheduling as fast as a drive-through. Open, swipe, confirm the change with the school. No calls or emails back-and-forth.' },
    {
      id: 'v2-5',
      title: 'North & Co. / Knowledge agent',
      slug: 'north-co-knowledge-agent',
      subline: 'Employees in 40 stores need answers they can trust.\nSearching takes minutes — and the answer depends on who you ask.',
      hoverLabel: 'Tap to Zoom',
      teaser: 'Answers from company documents, with a citation on every claim — and a human for the hard ones.',
      demoUrl: 'https://north-co-knowledge-agent.vercel.app/',
      annotations: [
        { markerNumber: 1, title: 'Cited answers', text: 'Every claim carries a citation to the document it came from. No citation, no answer.' },
        { markerNumber: 2, title: 'A judge checks every draft', text: 'The judge grades each draft — grounded, correct, clear. A bad draft loops back for a fix, up to two retries.' },
        { markerNumber: 3, title: 'A human decides the hard ones', text: 'When the agent isn’t sure, the case goes to a person instead of guessing.' }
      ],
      statsTitle: 'Impact',
      stats: [
        {
          chip: 'Before',
          text: 'Answers depended on who you asked.',
            sub: 'A simple question — “what’s the employee discount?” — meant minutes of searching through scattered documents, and the answer changed with the person you asked. Wrong answers cost real money: a wrong discount, a wrong return, a wrong procedure.'
        },
        {
          chip: 'After',
          text: 'A checked answer in seconds',
            sub: 'Ask a question, get a cited answer in seconds, with every step visible — retrieve, draft, judge, approve, log.\n\nThe judge catches bad answers before they reach anyone: the demo shows a clean pass, an honest unknown, and a bad draft caught and fixed. When the documents don’t cover the question, the agent says “I don’t know” instead of inventing one.'
        }
      ],
      image: '/assets/north-co/01-ask.png'
    },
    {
      id: 'v2-6',
      title: 'Workflow Setup — Demo case',
      slug: 'workflow-setup-demo',
      subline: 'A one-person bookkeeping practice was answering client inquiries at night — and losing the ones she missed.',
      hoverLabel: 'Tap to Zoom',
      teaser: 'First reply in minutes, not next day — every draft waits for the owner’s tap.',
      annotations: [
        { markerNumber: 1, title: 'Rules, written down', text: 'Prices, checklists and limits are set once, in her words. The agent drafts inside them — it never invents a price or promises a deadline.' },
        { markerNumber: 2, title: 'Drafts, not sends', text: 'Every reply lands in Drafts. She confirms or edits — two taps, from anywhere. Nothing goes out without her.' },
        { markerNumber: 3, title: 'The file builds itself', text: 'Arriving documents are checked against the checklist, reminders are drafted, and a one-page case summary is ready when the file is complete.' }
      ],
      statsTitle: 'Impact',
      stats: [
        {
          chip: 'Before',
          text: 'Replies waited until evening',
          sub: "Each new client took about 30 minutes of fragmented time spread over days — finding the price, listing the documents, chasing what was missing. Some inquiries were answered the next day. Some, never."
        },
        {
          chip: 'After',
          text: 'First reply in minutes',
            sub: 'The draft is ready in about two minutes; approving takes about three. Across ten new clients a month, that returns roughly 4.5 hours — and no inquiry is left unanswered. Figures from the practice’s first two months; name and details changed for privacy.'
        }
      ],
      image: '/workflow-setup-demo.mp4'
    },
  ];

  const [projectsList, setProjectsList] = useState(initialProjectsData);
  const visibleProjects = projectsList.filter((project) => !excludeProjectIds.includes(project.id));
  const caseGroups = [
    { id: 'internal-tools', label: 'Internal apps' },
    { id: 'websites', label: 'Websites' },
    { id: 'workflow-automations', label: 'Workflow automations' },
  ].filter((group) => showWorkflowAutomations || group.id !== 'workflow-automations')
    .map((group) => ({ ...group, projects: visibleProjects.filter((p) => TAB_CASE_IDS[group.id as keyof typeof TAB_CASE_IDS].includes(p.id)) }));
  const visibleGroups = recentProjects
    ? [{ id: 'recent', label: '', projects: ['v2-2', 'v2-3'].map((id) => visibleProjects.find((p) => p.id === id)).filter((p): p is (typeof projectsList)[number] => Boolean(p)) }]
    : caseGroups;
  const homepageProjectCopy: Record<string, { title?: string; teaser: string }> = {
    'v2-3': {
      teaser: 'Ukrainian-made products on one map. 28 stores across Canada, and anyone can add a missing one.',
    },
    'v2-2': {
      teaser: 'A solo expert’s whole practice online. Credibility up front, a call one tap away. New clients now phone her most days.',
    },
    'v2-1': {
      title: 'Terry Fox Foundation / Internal poster tool',
      teaser: 'On-brand posters in minutes for teams in every city. No waiting on a designer.',
    },
  };
  const getProjectCopy = (project: any) => recentProjects
    ? { ...project, ...homepageProjectCopy[project.id] }
    : project;
  // On the client homepage (recentProjects), use Iryna's own recordings — the same
  // optimized loops the recruiter page uses. Freelance keeps the original flow files.
  const buDesktopVideo = '/assets/case-recordings/optimized/buyukrainian-desktop-2026-11-21.mp4';
  const buMobileVideo = '/assets/case-recordings/optimized/buyukrainian-mobile-2026-11-21.mp4';
  const isabelleDesktopVideo = recentProjects ? '/assets/case-recordings/optimized/isabelle-desktop.mp4' : '/isabelle-desktop-flow.mp4';
  const isabelleMobileVideo = recentProjects ? '/assets/case-recordings/optimized/isabelle-mobile.mp4' : '/isabelle-mobile-flow.mp4';
  const tfVideo = recentProjects ? '/assets/case-recordings/optimized/terry-fox-loop.mp4' : '/terry-fox-flow.mp4';
    const selectedProject = projectsList.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    if (selectedProjectId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProjectId]);

  useEffect(() => {
    const track = scrollTrackRef.current;
    if (track && projectsList.length >= 2) {
      // A slightly longer timeout to ensure layout and browser scroll restoration have finished
      const timer = setTimeout(() => {
        if (track.children.length > 1) {
          const secondItem = track.children[1] as HTMLElement;
          const targetScroll = secondItem.offsetLeft - track.clientWidth / 2 + secondItem.clientWidth / 2;
          track.scrollTo({ left: targetScroll, behavior: 'instant' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [projectsList.length]);

  const TerryFoxModalStory = () => (
    <div className="terry-fox-modal-story" style={{ width: '100%', maxWidth: '900px', margin: '0 auto 3rem', color: 'var(--color-text, #20232a)' }}>
      <p className="terry-fox-modal-kicker">Case study · Terry Fox Foundation · Internal tool</p>
      <h2>One good solution, turned into a tool the whole team runs</h2>
      <p className="terry-fox-modal-lead">The Foundation’s run shirts change every season — a city list comes off, a line in another language goes on. Every change used to wait in a designer’s queue. Now the team makes the change themselves, in about a minute, and the original artwork cannot be damaged doing it.</p>

      <h3>The old way</h3>
      <p>A designer opens Illustrator. A ten-minute change takes days, because it waits behind everything else a designer has to do.</p>

      <h3>The agent way</h3>
      <p>First, my AI assistant did one shirt under my direction — the Mumbai edition: city list removed, “Finish It” added in Marathi, the original artwork proven untouched, path by path. Fast and right — but it needed me in the loop.</p>

      <h3>The tool way</h3>
      <p>That one correct solution, frozen into a web tool. Pick the design, choose the changes, run. No agent, no AI account, no design software — and the same result every time.</p>

      <div className="terry-fox-modal-principles">
        <p><strong>Text only goes where it fits.</strong> New text lands in a free gap, or exactly where an element was removed in the same run. An occupied place is refused — with the reason in plain words, not a broken layout.</p>
        <p><strong>Fitted by the real letter shapes.</strong> Type is measured by its actual ink, set in the Foundation’s own font, and adjusted under the finished preview — bigger, smaller, higher, lower — inside limits it cannot cross.</p>
        <p><strong>The original is copied, never edited.</strong> Every run states what was removed, what was added, and that the kept artwork is unchanged — print-ready PDF out.</p>
        <p><strong>Change has a door, too.</strong> A new design, a new field, something the tool can’t do yet — a link at the bottom of the page emails me the request, with the run attached. The tool does repetition; the agent does change.</p>
      </div>

      <p className="terry-fox-modal-emphasis">AI generates. <em>This tool reproduces.</em></p>
      <p>AI built it — nobody needs AI to run it. The same pattern fits any document a team remakes every week: listing sheets, menus, offer letters, product cards. The expertise stays in the tool; the repetition goes away.</p>
    </div>
  );

  const renderProjectContent = (project: any, isModal = false) => (
    <div 
      className={`page-section-divider page-section-divider-work cinematic-section ${isModal ? 'modal-view' : 'preview-view'} ${project.id === 'v2-2' && !isModal ? 'guertin-theme' : ''}`}
      style={{ marginTop: 0, marginBottom: isModal ? '4rem' : 0 }}
    >
      <SectionDivider 
        label={project.title} 
        subline={project.subline}
        stack={project.stack}
        statsTitle={project.statsTitle}
        annotations={project.stats}
      >
        {isModal && project.id === 'v2-1' && <TerryFoxModalStory />}
        {project.demoUrl && (
          <div style={{ textAlign: 'center', margin: '0.5rem 0 0' }}>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontFamily: 'var(--font-body), "Plus Jakarta Sans", sans-serif', fontSize: 'var(--text-small)', fontWeight: 300, lineHeight: 'var(--lh-small)', color: 'var(--color-heading-peach, #f2908f)', textDecoration: 'none' }}
            >
              See the live demo →
            </a>
          </div>
        )}
        <div 
          className={`project-section-block ${project.slug}-section`}
          style={{ width: '100%', margin: 0 }}
        >
          <motion.div
            initial={isModal ? { y: 120, opacity: 0.95 } : undefined}
            whileInView={isModal ? { y: 0, opacity: 1 } : undefined}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%' }}
          >
            <div className="container project-row">
              <div className="project-body-grid">
                {/* Left Column: 1st Annotation */}
                <div className="project-sidebar-details project-sidebar-left">
                  <motion.div 
                    variants={isModal ? textVariant : undefined}
                    initial={isModal ? "hidden" : undefined}
                    whileInView={isModal ? "visible" : undefined}
                    viewport={{ once: true, amount: 0.2 }}
                    className="sidebar-col"
                  >
                    <div className="sidebar-bullet-content">
                      <span className="project-arrow"></span>
                      <div>
                        <div className="annotation-title">
                          {project.annotations[0].markerNumber} &mdash; {project.annotations[0].title}
                        </div>
                        <div className="annotation-desc">{project.annotations[0].text}</div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Center Column: Visual */}
                <div className="project-visual">
                  <div className="visual-frame">
                    {project.id === 'v2-1' ? (
                      <PosterGallery 
                        images={[
                          {
                            src: '/assets/poster-tool/01-details-and-download.png',
                            stepLabel: 'Step 2–3 — One form drives the poster',
                            caption: 'City, date, location, schedule and the QR link go into one form. The preview updates live; download is one click.'
                          },
                          {
                            src: '/assets/poster-tool/02-full-editor.png',
                            stepLabel: 'Advanced editor',
                            caption: 'Move any block, tune the text. It stays behind one click, so the default flow stays simple.'
                          },
                          {
                            src: '/assets/poster-tool/03-templates.png',
                            stepLabel: 'Step 1 — Five locked templates',
                            caption: 'Print sizes 11×17, 8.5×11, A3, A4 and a Facebook format. Same design for every city.'
                          }
                        ]}
                      />
                    ) : project.id === 'v2-5' ? (
                      <PosterGallery
                        images={[
                          {
                            src: '/assets/north-co/01-ask.png',
                            stepLabel: 'Ask — One question, every step visible',
                            caption: 'The question goes in; the harness shows retrieve, draft, judge, loop, approve and log. Connect a key to try it live.'
                          },
                          {
                            src: '/assets/north-co/02-clean-pass.png',
                            stepLabel: 'A clean pass — Cited answer, judge approved',
                            caption: 'The employee discount is 30%, cited to the discount document. Judge verdict: PASS — grounded 1, clarity 1, confidence 1.'
                          },
                          {
                            src: '/assets/north-co/03-how-it-works.png',
                            stepLabel: 'How it works — The harness, step by step',
                            caption: 'Retrieve the right documents, draft from facts only, judge every claim, loop on a fail, escalate the uncertain to a human.'
                          }
                        ]}
                      />
                    ) : project.id === 'v2-2' || project.id === 'v2-3' ? (
                      <DevicePair
                        modal={isModal}
                        alt={project.title}
                        desktopSrc={project.id === 'v2-2' ? '/assets/guertin-desktop.png' : '/assets/case-recordings/posters/buyukrainian-desktop-2026-11-21.jpg'}
                        desktopVideoSrc={project.id === 'v2-2' ? isabelleDesktopVideo : buDesktopVideo}
                        phoneImgSrc={project.id === 'v2-2' ? '/assets/guertin-mobile.png' : '/assets/case-recordings/posters/buyukrainian-mobile-2026-11-21.jpg'}
                        phoneVideoSrc={project.id === 'v2-2' ? isabelleMobileVideo : buMobileVideo}
                        className={project.id === 'v2-3' ? `buyukrainian-pair${recentProjects ? ' optimized-pair' : ''}` : recentProjects ? 'optimized-isabelle-pair' : undefined}
                      />
                    ) : project.id === 'v2-6' ? (
                      <div className="case-desktop-frame" style={{ width: '100%', maxWidth: '880px', margin: '0 auto', aspectRatio: '16 / 9' }}>
                        <video src="/workflow-setup-demo.mp4" autoPlay loop muted playsInline className="case-recording-video" />
                      </div>
                    ) : isModal && project.id === 'v2-2' ? (
                      <PosterGallery 
                        images={[
                          {
                            src: '/assets/guertin-desktop.png',
                            stepLabel: 'Desktop homepage — Credibility first & clear booking',
                            caption: '20 years of expertise stated up front, with clear claims services and direct consultation booking.'
                          },
                          {
                            src: '/assets/guertin-mobile.png',
                            stepLabel: 'Mobile homepage — Responsive access for clients in trouble',
                            caption: 'Plain-language expertise and one-tap calling, built for stressed homeowners on any phone.'
                          }
                        ]}
                      />
                    ) : (
                      <div className="guertin-preview-mockup-wrapper">
                        {/* Desktop Browser Window */}
                        <div className="guertin-preview-browser" style={(project.id === 'v2-3' || project.id === 'v2-4') ? { display: 'none' } : undefined}>
                          <div className="guertin-browser-header">
                            <div className="guertin-browser-dots">
                              <div className="guertin-browser-dot" />
                              <div className="guertin-browser-dot" />
                              <div className="guertin-browser-dot" />
                            </div>
                            <div className="guertin-browser-title">rguertin.ca</div>
                            <div style={{ width: '36px' }} />
                          </div>
                          <div className="guertin-browser-img-wrapper">
                            <img src="/assets/guertin-desktop.png" alt="Desktop Homepage" className="guertin-img" />
                          </div>
                        </div>

                        {/* Overlapping Phone Mockup */}
                        <div className="guertin-preview-phone" style={(project.id === 'v2-3' || project.id === 'v2-4') ? { position: 'static', width: '100%', maxWidth: '324px', margin: '0 auto 0 0' } : undefined}>
                          <div className="guertin-phone-inner" style={project.id === 'v2-4' ? { borderRadius: 0, backgroundColor: '#000000' } : undefined}>
                            <video 
                              src={project.id === 'v2-4' ? '/dorion-driving-flow.mp4' : project.id === 'v2-3' ? '/buyukrainian-mobile-case4.mp4' : '/assets/guertin-mobile-preview.mp4'}
                              autoPlay
                              loop
                              muted
                              playsInline
                              onTimeUpdate={(e) => {
                                if (e.currentTarget.currentTime >= (9999)) {
                                  e.currentTarget.currentTime = 0;
                                  e.currentTarget.play().catch(() => {});
                                }
                              }}
                              className="guertin-img"
                              style={project.id === 'v2-4' ? { width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', display: 'block' } : { width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: 2nd & 3rd Annotations */}
                <div className="project-sidebar-details project-sidebar-right">
                  {project.annotations.slice(1, 3).map((ann: any) => (
                    <motion.div 
                      key={ann.markerNumber}
                      variants={isModal ? textVariant : undefined}
                      initial={isModal ? "hidden" : undefined}
                      whileInView={isModal ? "visible" : undefined}
                      viewport={{ once: true, amount: 0.2 }}
                      className="sidebar-col"
                    >
                      <div className="sidebar-bullet-content">
                        <span className="project-arrow"></span>
                        <div>
                          <div className="annotation-title">
                            {ann.markerNumber} &mdash; {ann.title}
                          </div>
                          <div className="annotation-desc">{ann.text}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </SectionDivider>
    </div>
  );

  const [activeCardIndex, setActiveCardIndex] = useState(0);

  useEffect(() => {
    const track = scrollTrackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (!children.length) return;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let minDistance = Infinity;

      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.clientWidth / 2;
        const distance = Math.abs(trackCenter - childCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });
      setActiveCardIndex(closestIdx);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, [projectsList.length]);

  return (
    <section className={`projects-section${recentProjects ? ' recent-projects-layout' : ''}${excludeProjectIds.length ? ' freelance-cases-layout' : ''}`} id="cases" style={{ position: 'relative', width: '100%', margin: '0 auto', padding: '1rem 0 2rem 0' }}>
      <style>{`
        .cases-grid-container {
          display: flex !important;
          flex-direction: row !important;
          justify-content: space-between !important;
          align-items: center !important;
          gap: 5rem !important;
          width: 100% !important;
          margin: 0 auto !important;
          padding: 0 var(--space-md, 2rem) !important;
          box-sizing: border-box !important;
        }
        @media (min-width: 1200px) {
          .cases-grid-container {
            /* Match .header-inner-wrapper (1440 * 0.88 = 1267.2px, padding 1.76rem) so left & right edges align with Header */
            max-width: 1267.2px !important;
            padding: 0 1.76rem !important;
          }
          .cases-tabs {
            max-width: 1267.2px !important;
            margin-left: auto !important;
            margin-right: auto !important;
            padding-left: 1.76rem !important;
            padding-right: 1.76rem !important;
            justify-content: flex-end !important;
            box-sizing: border-box !important;
          }
        }
        @media (max-width: 900px) {
          .cases-grid-wrapper > .case-group:nth-child(2) > h3 {
            margin-bottom: 1rem !important;
          }
          .cases-grid-container {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 5rem !important;
            padding: 0 1.5rem !important;
          }
        }
        @media (min-width: 901px) { .cases-grid-container { display: grid !important; grid-template-columns: 1fr !important; } } .cases-grid-item {
          width: fit-content !important;
          flex: 0 0 auto !important;
          min-width: 0 !important;
          max-width: 100% !important;
          overflow: visible !important;
          box-sizing: border-box !important;
          justify-self: center !important;
        }
        .case-group + .case-group {
          margin-top: 3.64rem !important;
        }
        .cases-grid-wrapper > .case-group:first-child > h3 {
          margin-bottom: 0.5rem !important;
        }
        .cases-grid-wrapper > .case-group:nth-child(2) > h3 {
          margin-bottom: 2rem !important;
        }
        .cases-grid-wrapper > .case-group:nth-child(3) > h3 {
          margin-bottom: 0.5rem !important;
        }
        @media (max-width: 900px) {
          .cases-grid-wrapper > .case-group:nth-child(2) > h3 {
            margin-bottom: 0.5rem !important;
          }
          .recent-projects-layout .cases-grid-wrapper {
            padding-bottom: 3.375rem !important;
          }
        }
        .cases-grid-wrapper {
          padding-bottom: 6.75rem !important;
        }
        @media (min-width: 901px) {
          .cases-grid-wrapper {
            padding-bottom: 4.725rem !important;
          }
          .cases-grid-wrapper .case-group:last-child {
            margin-bottom: 4.725rem !important;
          }
        }
        @media (max-width: 900px) {
                 @media (min-width: 901px) { .cases-grid-container { display: grid !important; grid-template-columns: auto auto !important; } } .cases-grid-item {
            width: 100% !important;
          }
        }

        @media (min-width: 901px) {
          .recent-projects-layout .cases-grid-container {
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 10rem !important;
          }
          .recent-projects-layout .cases-grid-item {
            display: flex !important;
            width: 100% !important;
            justify-self: stretch !important;
            justify-content: flex-start !important;
          }
          .recent-projects-layout .cases-grid-item:nth-child(even) {
            justify-content: flex-end !important;
          }
          .recent-projects-layout .preview-item-container {
            width: fit-content !important;
            max-width: 100% !important;
            margin: 0 !important;
          }

          /* Homepage recent projects: keep the explanation beside the case visual. */
          .recent-projects-layout .preview-item-container {
            display: grid !important;
            grid-template-columns: minmax(0, 1fr) 300px;
            align-items: center;
            column-gap: 4rem !important;
            width: min(100%, 1200px) !important;
            max-width: 1200px !important;
          }
          .recent-projects-layout .cases-grid-item:nth-child(1) .preview-item-container {
            column-gap: 6rem !important;
          }
          .recent-projects-layout .cases-grid-item:nth-child(2) .preview-item-container,
          .recent-projects-layout .cases-grid-item:nth-child(3) .preview-item-container {
            column-gap: 8rem !important;
          }
          .recent-projects-layout .preview-card-wrapper.recording-card-wrapper {
            grid-column: 1;
            grid-row: 1;
            justify-self: start;
          }
          .recent-projects-layout .case-pair {
            width: 100% !important;
            max-width: 100% !important;
          }
          .recent-projects-layout .preview-card-caption {
            grid-column: 2;
            grid-row: 1;
            align-self: center;
            margin-top: 0 !important;
            text-align: left !important;
          }
          .recent-projects-layout .preview-card-teaser {
            max-width: 30ch;
            margin: 0 0 1.25rem 0 !important;
            text-align: left !important;
          }
          /* Case captions: reduce the desktop teaser size by 10% while keeping the wider line width. */
          .recent-projects-layout .preview-card-teaser {
            font-size: 16.2px !important;
            max-width: 30ch !important;
            line-height: 1.125 !important;
          }
          .recent-projects-layout .preview-card-caption-btn {
            font-size: 14.45px !important;
          }
          .recent-projects-layout .preview-card-caption-btn {
            display: inline-flex;
            margin: 0 !important;
          }
          .recent-projects-layout .cases-grid-item:nth-child(even) .preview-item-container {
            grid-template-columns: 300px minmax(0, 1fr);
          }
          .recent-projects-layout .cases-grid-item:nth-child(even) .preview-card-wrapper.recording-card-wrapper {
            grid-column: 2;
            justify-self: end;
          }
          .recent-projects-layout .cases-grid-item:nth-child(even) .preview-card-caption {
            grid-column: 1;
          }
        }

        .preview-item-container {
          position: relative;
          z-index: 1;
        }
        .preview-item-container:hover,
        .preview-item-container:focus-within {
          z-index: 20;
        }

        /* --- Clean Recording Cards: Zero Shadow, Less Corner Radius, Silver-Grey Hairline Border, +30% Desktop Size --- */
        .preview-card-wrapper.recording-card-wrapper {
          background: transparent !important;
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          overflow: visible !important;
          height: auto !important;
          min-height: 0 !important;
          aspect-ratio: auto !important;
          padding: 0 !important;
          width: fit-content !important;
        }
        @media (min-width: 901px) {
          .terry-fox-preview {
            margin-inline: auto !important;
          }
        }
        @media (max-width: 900px) {
          .preview-card-wrapper.recording-card-wrapper {
            width: 100% !important;
          }
        }
        .preview-item-container:hover .preview-card-wrapper.recording-card-wrapper,
        .preview-item-container:focus-within .preview-card-wrapper.recording-card-wrapper {
          box-shadow: none !important;
          outline: none !important;
        }

        /* Desktop Case Frame - +30% larger, zero shadow, zero corner radius, Apple-style hairline thin light grey border */
        .case-desktop-frame {
          position: relative;
          width: min(70vw, 914px) !important; /* +25% from the previous 731px desktop frame */
          max-width: 100% !important;
          aspect-ratio: 16 / 10 !important;
          height: auto !important;
          background: #ffffff;
          border-radius: 0px !important;
          padding: 0 !important;
          border: 1px solid #dcdce0 !important;
          outline: none !important;
          box-shadow: none !important;
          box-sizing: border-box;
          display: flex;
          overflow: hidden;
          transform-origin: center center;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease;
        }
        .preview-item-container:hover .case-desktop-frame {
          transform: scale(1.248) translateY(-3px);
          border-color: #c8c8cd !important;
          box-shadow: none !important;
        }

        /* Phone Case Frame - +30% larger, zero shadow, zero corner radius, Apple-style hairline thin light grey border */
        .case-phone-frame {
          position: relative;
          height: min(40vw, 525px) !important; /* +25% from the previous 420px desktop frame */
          max-height: 100% !important;
          aspect-ratio: 430 / 932 !important;
          width: auto !important;
          background: #ffffff;
          border-radius: 0px !important;
          padding: 0 !important;
          border: 1px solid #dcdce0 !important;
          outline: none !important;
          box-shadow: none !important;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transform-origin: center center;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease;
        }
        .preview-item-container:hover .case-phone-frame {
          transform: scale(1.248) translateY(-3px);
          border-color: #c8c8cd !important;
          box-shadow: none !important;
        }

        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .case-desktop-frame,
          .case-phone-frame {
            border-width: 0.5px !important;
            border-color: #d2d2d7 !important;
          }
        }

        .case-recording-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          border-radius: 0px !important;
          border: none !important;
          outline: none !important;
        }

        /* --- Website cases: desktop + phone pair, phone lower right, overlapping --- */
        .case-pair {
          position: relative;
          width: min(66vw, 800px);
          margin: 0 auto 9%;
        }
        .case-pair .pair-desktop {
          width: 85%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          border: 1px solid #dcdce0;
          background: #ffffff;
          box-sizing: border-box;
        }
        .case-pair .pair-desktop img,
        .case-pair .pair-desktop video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }
        .case-pair .pair-phone {
          position: absolute;
          right: 0;
          bottom: -13%;
          width: 25%;
          aspect-ratio: 430 / 932;
          overflow: hidden;
          border: 1px solid #dcdce0;
          background: #ffffff;
          z-index: 2;
          box-sizing: border-box;
        }
        .case-pair .pair-phone img,
        .case-pair .pair-phone video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }
        .case-pair.modal-pair {
          width: 100%;
          max-width: 880px;
        }

        /* Terry Fox preview: same frame size as the website pairs' desktop (desktop widths) */
        @media (min-width: 901px) {
          .case-desktop-frame.tf-match {
            width: min(49.3vw, 561px) !important;
            aspect-ratio: 16 / 10.4 !important;
          }
        }

        /* Key-value line under each case preview */
        .preview-card-teaser {
          font-size: 15px;
          line-height: 1.5;
          color: #5b6068;
          text-align: center;
          max-width: 600px;
          margin: 0.3rem auto 0.8rem;
        }

        /* Case spacing (15.11): frame->caption halved, caption->button doubled */
        .cases-grid-item .preview-item-container {
          gap: 0.375rem !important;
        }
        .cases-grid-item .preview-card-caption {
          margin-top: 0.25rem !important;
        }
        .cases-grid-item .preview-card-caption-btn {
          color: #a7aeb8 !important;
        }
        .cases-grid-item .preview-card-caption-btn span {
          color: #a7aeb8 !important;
        }

        /* Homepage recordings: a quiet silver frame with source-matched proportions. */
        .recent-projects-layout .case-desktop-frame,
        .recent-projects-layout .case-phone-frame,
        .recent-projects-layout .case-pair .pair-desktop,
        .recent-projects-layout .case-pair .pair-phone {
          border: 1px solid rgba(220, 225, 230, 0.95) !important;
          background: #e4e8ec !important;
          box-shadow: 0 5px 12px rgba(18, 22, 28, 0.08) !important;
          padding: 4px !important;
          border-radius: 8px !important;
        }
        .recent-projects-layout .case-phone-frame,
        .recent-projects-layout .case-pair .pair-phone {
          border-radius: 16px !important;
        }
        .recent-projects-layout .case-recording-video,
        .recent-projects-layout .case-pair .pair-desktop video,
        .recent-projects-layout .case-pair .pair-phone video {
          object-fit: cover;
          object-position: center center;
        }
        .recent-projects-layout .case-desktop-frame.tf-match {
          aspect-ratio: 16 / 10 !important;
        }
        .recent-projects-layout .case-pair.optimized-pair .pair-desktop {
          aspect-ratio: 16 / 10 !important;
        }
        .recent-projects-layout .case-pair.optimized-pair .pair-phone {
          aspect-ratio: 430 / 932 !important;
        }
        .recent-projects-layout .case-pair.optimized-isabelle-pair .pair-desktop {
          aspect-ratio: 16 / 10 !important;
        }
        .recent-projects-layout .case-pair.optimized-isabelle-pair .pair-phone {
          aspect-ratio: 430 / 932 !important;
        }
        .recent-projects-layout .case-pair.buyukrainian-pair .pair-desktop,
        .case-pair.buyukrainian-pair .pair-desktop {
          aspect-ratio: 1440 / 736 !important;
        }
        .recent-projects-layout .case-pair.buyukrainian-pair .pair-phone,
        .case-pair.buyukrainian-pair .pair-phone {
          aspect-ratio: 724 / 1456 !important;
        }
        @media (min-width: 901px) {
          .preview-card-caption {
            opacity: 1 !important;
            transform: translateY(0) !important;
          }
          .recent-projects-layout .case-pair.buyukrainian-pair .pair-phone {
            right: 10% !important;
            bottom: -28% !important;
          }
          .preview-item-container .case-desktop-frame,
          .preview-item-container .case-phone-frame,
          .preview-item-container .case-pair {
            transform: scale(1.224);
            transform-origin: center center;
          }
          .recording-card-wrapper .case-pair {
            margin-bottom: 11%;
          }
        }
        @media (max-width: 900px) {
          .case-pair {
            width: 96vw;
          }
          .case-pair .pair-phone {
            width: 29%;
          }
          .recent-projects-layout .preview-item-container {
            display: block !important;
            width: fit-content !important;
            max-width: 100% !important;
          }
          .recent-projects-layout .preview-card-caption {
            margin-top: 0.25rem !important;
            text-align: center !important;
          }
          .recent-projects-layout .preview-card-teaser {
            margin: 0.3rem auto 0.8rem !important;
            text-align: center !important;
            font-size: 13.5px !important;
          }
          .recent-projects-layout .preview-card-caption-btn {
            margin: 0 auto !important;
          }
        }

        @media (max-width: 900px) {
          @media (min-width: 901px) { .cases-grid-container { display: grid !important; grid-template-columns: auto auto !important; } } .cases-grid-item {
            overflow: visible !important;
          }
          .preview-card-wrapper.recording-card-wrapper {
            aspect-ratio: auto !important;
            height: auto !important;
            padding: 0.5rem 0 !important;
          }
          .case-desktop-frame {
            width: min(70vw, 252px) !important;
            aspect-ratio: 16 / 10 !important;
            height: auto !important;
            border-radius: 8px !important;
            box-shadow: none !important;
            border: 1px solid #dcdce0 !important;
            transform-origin: center center;
          }
          .case-desktop-frame.tf-match {
            width: min(79.9vw, 561px) !important;
            aspect-ratio: 16 / 10 !important;
          }
          .case-phone-frame {
            width: min(46vw, 173px) !important;
            height: auto !important;
            aspect-ratio: 430 / 932 !important;
            border-radius: 16px !important;
            box-shadow: none !important;
            border: 1px solid #dcdce0 !important;
            transform-origin: center center;
          }
          @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
            .case-desktop-frame,
            .case-phone-frame {
              border-width: 0.5px !important;
              border-color: #d2d2d7 !important;
            }
          }
        }
        .recent-projects-tool-link-wrap {
          display: flex;
          justify-content: center;
          margin: 2.5rem 1.5rem 5.1rem;
          text-align: center;
        }
        .recent-projects-tool-link {
          display: inline-flex;
          align-items: center;
          font-family: var(--font-label), sans-serif;
          font-size: var(--text-label);
          font-weight: 600;
          letter-spacing: 0.105em;
          color: rgba(0, 0, 0, 0.72);
          text-decoration: none;
        }
        .recent-projects-tool-link span {
          margin-left: 4px;
          font-size: 1rem;
          line-height: 1;
        }
        .recent-projects-tool-link:hover {
          color: #000000;
        }
        .terry-fox-modal-story {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: var(--text-body);
          line-height: 1.65;
        }
        .terry-fox-modal-story .terry-fox-modal-kicker {
          margin: 0 0 1rem;
          font-size: var(--text-label);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(0, 0, 0, 0.58);
        }
        .terry-fox-modal-story h2 {
          margin: 0 0 1.5rem;
          font-family: var(--font-heading), Georgia, serif;
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -0.025em;
          color: #20232a;
        }
        .terry-fox-modal-story h3 {
          margin: 2.5rem 0 0.5rem;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: var(--text-lead);
          font-weight: 600;
          line-height: 1.25;
          color: #20232a;
        }
        .terry-fox-modal-story p {
          margin: 0 0 1.25rem;
        }
        .terry-fox-modal-story .terry-fox-modal-lead {
          font-size: var(--text-lead);
          line-height: 1.55;
        }
        .terry-fox-modal-story .terry-fox-modal-principles {
          margin: 2.5rem 0;
        }
        .terry-fox-modal-story .terry-fox-modal-principles p {
          margin-bottom: 1.15rem;
        }
        .terry-fox-modal-story .terry-fox-modal-emphasis {
          margin-top: 2.5rem;
          font-size: var(--text-lead);
          font-weight: 600;
        }
        @media (min-width: 901px) {
          .freelance-cases-layout .cases-grid-container {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            column-gap: 5rem !important;
            row-gap: 10rem !important;
            align-items: start !important;
          }
          .freelance-cases-layout .cases-grid-item {
            width: 100% !important;
            justify-self: stretch !important;
          }
          .freelance-cases-layout .case-group + .case-group {
            margin-top: 7.28rem !important;
          }
          .freelance-cases-layout .terry-fox-case-item {
            margin-top: -3.64rem !important;
          }
          .freelance-cases-layout .preview-item-container {
            width: 100% !important;
            max-width: 100% !important;
            transform: scale(0.8) !important;
            transform-origin: top center !important;
            margin-bottom: -20% !important;
          }
          .freelance-cases-layout .preview-item-container .case-pair,
          .freelance-cases-layout .preview-item-container .case-desktop-frame {
            width: 100% !important;
            max-width: 100% !important;
            transform: none !important;
          }
        }
      `}</style>
      
      
      {/* Section Heading: Examples of My Work — Narrative Scroll-Arrival Choreography */}
      <div className="cases-header-block" style={{ marginBottom: '0.875rem', textAlign: 'center', padding: '0 1.5rem' }}>
        {/* 1. Architectural hairline draws outward from center */}
        <motion.div
          className="cases-decor-line"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 0.9 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '60px',
            height: '1px',
            backgroundColor: '#2d3139',
            margin: '0 auto 2.5rem auto',
            transformOrigin: 'center'
          }}
        />

        {/* 2. Section title rises with editorial authority */}
        <motion.h2
          className={recentProjects ? 'homepage-light-heading' : undefined}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: 'var(--text-section-title)',
            color: 'var(--color-heading-silver)',
            fontWeight: 400,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            textAlign: 'center',
            width: '100%',
            margin: '0 auto 28px auto',
            WebkitTextStroke: '0',
            textWrap: 'balance'
          }}
        >
          {recentProjects ? (
            <span style={{ fontWeight: 400, color: 'var(--color-heading-silver, #4a5461)' }}>Recent Case Studies</span>
          ) : (
            <><span style={{ fontWeight: 400, color: 'var(--color-heading-silver, #4a5461)' }}>Examples of</span>{' '}<span style={{ fontWeight: 400, color: 'var(--color-heading-silver, #4a5461)' }}>my work</span></>
          )}
        </motion.h2>

              <div aria-hidden="true" style={{ height: '56px' }} />
        
      </div>
      
      {/* 2x2 Grid Wrapper — Gallery Reveal Motion */}
      <div 
        className="cases-grid-wrapper"
        style={{ 
          width: '100%', 
          paddingBottom: '2.25rem',
          paddingTop: '0.75rem'
        }}
      >
        {visibleGroups.map((group) => (
          <div className="case-group" key={group.id} style={{ width: '100%' }}>
            {group.label ? (
              <h3 style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-lead)', fontWeight: 400, lineHeight: 1.35, letterSpacing: '-0.011em', color: '#2b3038', textAlign: 'center', margin: '0 0 1rem' }}>
                {group.label}
              </h3>
            ) : null}
            <div className="cases-grid-container">
          {group.projects.map((project, idx) => {
            const displayProject = getProjectCopy(project);
            return (
              <motion.div 
                key={`${project.id}-${idx}`}
                className={`cases-grid-item${project.id === 'v2-1' ? ' terry-fox-case-item' : ''}`}
                initial={{ opacity: 0, y: 36, scale: 0.965 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: 0.12 + idx * 0.16,
                  ease: [0.16, 1, 0.3, 1]
                }}
                style={{ 
                  width: '100%'
                }}
              >
                <div 
                  className="preview-item-container"
                  role="region"
                  aria-label={`${displayProject.title} case preview`}
                >
                  <div 
                    className={`preview-card-wrapper recording-card-wrapper${project.id === 'v2-1' ? ' terry-fox-preview' : ''}`}
                    onClick={() => setSelectedProjectId(project.id)}
      data-hover-card={HOVER_MEDIA[project.id] ? 'true' : undefined}
      onMouseEnter={(e) => { if (HOVER_MEDIA[project.id]) { setHoveredProjectId(project.id); const v = e.currentTarget.querySelector('video') as HTMLVideoElement | null; if (v) { v.currentTime = 0; v.play().catch(() => {}); } } }}
      onMouseLeave={(e) => { if (HOVER_MEDIA[project.id]) { setHoveredProjectId(null); const v = e.currentTarget.querySelector('video') as HTMLVideoElement | null; if (v) { v.pause(); } } }}
                    style={{ cursor: 'pointer' }}
                  >
                    {project.id === 'v2-2' || project.id === 'v2-3' ? (
                      <DevicePair
                        alt={displayProject.title}
                        desktopSrc={project.id === 'v2-2' ? '/assets/guertin-desktop.png' : '/assets/case-recordings/posters/buyukrainian-desktop-2026-11-21.jpg'}
                        desktopVideoSrc={project.id === 'v2-2' ? isabelleDesktopVideo : buDesktopVideo}
                        phoneImgSrc={project.id === 'v2-2' ? '/assets/guertin-mobile.png' : '/assets/case-recordings/posters/buyukrainian-mobile-2026-11-21.jpg'}
                        phoneVideoSrc={project.id === 'v2-2' ? isabelleMobileVideo : buMobileVideo}
                        className={project.id === 'v2-3' ? `buyukrainian-pair${recentProjects ? ' optimized-pair' : ''}` : recentProjects ? 'optimized-isabelle-pair' : undefined}
                      />
                    ) : project.id === 'v2-6' ? (
                      <div className="case-desktop-frame tf-match">
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          src="/workflow-setup-demo.mp4"
                          preload="auto"
                          className="case-recording-video"
                        />
                      </div>
                    ) : project.id === 'v2-4' ? (
                      <div className="case-phone-frame" style={{ border: 'none', backgroundColor: '#000000' }}>
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          onTimeUpdate={(e) => {
                            if (e.currentTarget.currentTime >= (9999)) {
                              e.currentTarget.currentTime = 0;
                              e.currentTarget.play().catch(() => {});
                            }
                          }}
                          src="/dorion-driving-flow.mp4"
                          preload="auto"
                          className="case-recording-video" style={{ objectFit: 'contain', backgroundColor: '#000000' }}
          />
          {HOVER_MEDIA[project.id] && (
            <img src={HOVER_MEDIA[project.id].staticSrc} alt="" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: hoveredProjectId === project.id ? 0 : 1, transition: 'opacity 0.25s ease', pointerEvents: 'none', zIndex: 2 }} />
          )}
                      </div>
                    ) : project.id === 'v2-5' ? (
                      <div className="case-desktop-frame">
                        <img src={project.image} alt={displayProject.title} className="case-recording-video" />
                      </div>
                    ) : (
                      <div className="case-desktop-frame tf-match">
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          onTimeUpdate={(e) => {
                            if (e.currentTarget.currentTime >= (9999)) {
                              e.currentTarget.currentTime = 0;
                              e.currentTarget.play().catch(() => {});
                            }
                          }}
                          src={tfVideo}
                          poster="/assets/poster-tool/01-details-and-download.png"
                          preload="auto"
                          className="case-recording-video" style={project.id === 'v2-4' ? { objectFit: 'contain', backgroundColor: '#000000' } : undefined}
          />
          {HOVER_MEDIA[project.id] && (
            <img src={HOVER_MEDIA[project.id].staticSrc} alt="" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: hoveredProjectId === project.id ? 0 : 1, transition: 'opacity 0.25s ease', pointerEvents: 'none', zIndex: 2 }} />
          )}
                      </div>
                    )}
                  </div>
                  <div className="preview-card-caption">
                    {displayProject.teaser && (
                      <p className="preview-card-teaser">{displayProject.teaser}</p>
                    )}
                    <button 
                      type="button"
                      className="preview-card-caption-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProjectId(project.id);
                      }}
                      aria-label={`Tap to zoom ${displayProject.title}`}
                    >
                      Tap to Zoom <span style={{ color: '#717885', marginLeft: '4px' }}>&rarr;</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
            </div>
          </div>
        ))}
      </div>

      {recentProjects ? (
        <div className="recent-projects-tool-link-wrap">
          <a href="/tools" className="recent-projects-tool-link">
            Need a tool or workflow instead? See what else I build <span aria-hidden="true">→</span>
          </a>
        </div>
      ) : null}

      <AnimatePresence>
        {selectedProjectId && selectedProject && (
          <motion.div 
            className="project-modal-overlay"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedProjectId(null)}
          >
            <motion.div 
              className="project-modal-content" 
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close-btn" onClick={() => setSelectedProjectId(null)}>
                ✕
              </button>
              {renderProjectContent(getProjectCopy(selectedProject), true)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
