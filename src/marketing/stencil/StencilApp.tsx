"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReveal } from "@/src/lib/reveal";
import { buildMailtoHref, buildWhatsAppHref, contactEmail } from "@/src/lib/contact";
import { WORKS } from "./works";
import { WorkModal } from "./WorkModal";

// bar-for-stencil: one page in Stencil's own layout (hellostencil.com, read live
// 14/12/2026): the prompt-box hero, the "built on Stencil" card rail, the three
// coloured step panels, the question picker, the people strip, the quote and the
// closing box. Copy is Bar's, CV register, facts from bar_builds jobs/cv.md.

const CV = "/cv/Bar_Moshe_CV_Stencil.pdf";
const CV_HREF = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + CV;
const POSTING = "https://jobs.ashbyhq.com/Stencil/c884cc0a-ca1e-43ef-97c9-c56d924781dd";
const LINKEDIN = "https://www.linkedin.com/in/barmoshe/";
const GITHUB = "https://github.com/barmoshe";

// The hero box types a short note to the Stencil team (not app prompts: nothing
// here except Fretboard was built on Stencil, and the page must not imply it).
const NOTES = [
  "Hi Stencil team, I'm Bar.",
  "All my work is agentic, run from my own workshop of Claude Code agents.",
  "I build production systems for clients, and agents that ship code.",
  "Full-time, or starting as a freelancer. Happy to come in.",
];

const STEPS = [
  {
    key: "Sense",
    tone: "photo",
    n: "01",
    text: "A teacher points at a button and writes three words. The Sensor files them as an issue, quoted, not summarised, pinned to the exact control.",
    prompt: "button doesnt work",
    img: "fb-03-issue-137.jpg",
    photo: "teacher.jpg",
    alt: "The issue the Sensor filed from a teacher's feedback",
  },
  {
    key: "Build",
    tone: "lime",
    n: "02",
    text: "The Author claims the prepared issue, builds it in its own worktree and opens a PR. The fix was thirteen lines: the server returned an error the button never read.",
    prompt: "fix: show the server's error when the token name is empty",
    img: "fb-07-pr-24-files.jpg",
    alt: "The pull request's changed files",
  },
  {
    key: "Ship",
    tone: "pink",
    n: "03",
    text: "The Reviewer judges the PR in a clean context, without reading the issue. It merges through a gate of checks, the Watchdog probes production, and the Closer closes on evidence.",
    prompt: "Reviewer: pass. Merged. Issue closed as delivered.",
    img: "fb-10-prs-merged.jpg",
    alt: "The list of merged pull requests",
  },
];

const QUESTIONS = [
  {
    q: "How does he build?",
    h: "Agentically, all of it.",
    a: "I run my work from a workshop: one repo where Claude Code agents take a brief to a deployed system, then file and remember it in plain Markdown. Hooks hard-stop anything destructive, agents get full freedom inside one project and need my yes beyond it, only the main thread writes while cheaper models read and review, and golden tasks with an LLM judge check the workshop itself. Over a thousand decisions are on record there. Every system on this page came out of it.",
    chip: "the workshop",
  },
  {
    q: "Does he work with clients?",
    h: "Yes, and with their people.",
    a: "I build and run production systems for clients: a clinic's room bookings, a newsroom's AI video tools and daily digest, a training studio's floor screens. I sit with the owners, the staff and the editors, hand the systems over, and fix what they find.",
    chip: "in production",
  },
  {
    q: "Has he run agents with nobody watching?",
    h: "For hours at a time.",
    a: "Nine of the first 42 Fretboard merges happened with nobody watching, in a four-hour unattended run. Every run ends in a report: what merged, what parked, how many sessions, what it cost.",
    chip: "4h unattended",
  },
  {
    q: "How much freedom does each agent get?",
    h: "As much as its job needs.",
    a: "Each lane has a fence in code. The Author can't touch main or approve itself; the Reviewer never reads the issue it judges. A session gets an eight-pattern tool allowlist, no permission bypass, and its own process group, so one STOP file ends it in ten seconds.",
    chip: "fences in code",
  },
  {
    q: "How does he know they're any good?",
    h: "By running them and counting.",
    a: "Merges, parks, failed cycles, sessions and dollars, per run. The real bugs came from runs, not from reading the code: a lane that reported work done on a branch that never moved now compares the tree before and after.",
    chip: "per-run report",
  },
  {
    q: "Has he run a platform in production?",
    h: "A small one, end to end.",
    a: "A clinic's booking system on Cloudflare Workers, Supabase Postgres and R2, in production since September 2026, with an MCP server for the clinic's Claude. Now moving it to Cloud Run behind the Worker, staging first. On Joomsy I'm the primary engineer, DevOps included.",
    chip: "Workers · R2 · Postgres",
  },
  {
    q: "Real payments and user data?",
    h: "Both, in production.",
    a: "On Joomsy I own the Stripe integration end to end, from design to production. On the clinic system, Claude prepares every change and a person confirms it before anything is written, and the Worker signs what it forwards to Cloud Run.",
    chip: "Stripe",
  },
  {
    q: "Will he talk to app builders?",
    h: "That's where I started.",
    a: "Four years as a support engineer at Wochit, answering users of a cloud video editor. Today I mentor non-technical people building their own apps with AI builders, and I sit with the clients I build for.",
    chip: "support first",
  },
  {
    q: "What else is he working on?",
    h: "Joomsy, and open source.",
    a: "Joomsy is an early-stage SaaS where I'm the primary engineer: the product code, the DevOps under it, and Stripe payments in production. In open source, temporal-plugin runs Claude Code sub-agents as durable Temporal workflows. Creative Harness is an open Claude toolkit with skills and MCP servers. A cross-language Temporal service is listed on Temporal's Code Exchange, and entailer, a logic linter for specs, is on npm. I also mentor non-technical people building their own apps with AI builders.",
    chip: "Joomsy · open source",
  },
  {
    q: "What would be new to him?",
    h: "Some of your stack.",
    a: "Durable Objects and Cloudflare containers. My Cloudflare work in production is Workers and R2, with Postgres behind them. And I haven't held a platform title before; the loop is what I'd show instead.",
    chip: "honest list",
  },
];

const PEOPLE = [
  { name: "JOOMSY", img: "place-startup.jpg", role: "Software Developer", when: "2025 to now", line: "Primary engineer at an early-stage SaaS: product, DevOps, Stripe in production.", tone: "#e6e0d3" },
  { name: "BAR BUILDS", img: "place-cafe.jpg", role: "Freelance Full-Stack & AI Developer", when: "2026 to now", line: "Production systems for clients, built agentically and run with their people.", tone: "#d0ff71" },
  { name: "WOCHIT", img: "place-support.jpg", role: "Customer Support Engineer", when: "2021 to 2026", line: "Support for a cloud video editor at scale, with the dev teams.", tone: "#f5aecb" },
  { name: "AFEKA", img: "place-campus.jpg", role: "B.Sc. Computer Science", when: "2020 to 2023", line: "Afeka College of Engineering, Tel Aviv.", tone: "#eceefb" },
];

function useTyped(lines: string[]) {
  const [text, setText] = useState(lines[0]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let line = 0;
    let i = lines[0].length;
    let phase: "hold" | "erase" | "type" = "hold";
    let wait = 50;
    const id = window.setInterval(() => {
      if (phase === "hold") {
        wait -= 1;
        if (wait <= 0) phase = "erase";
        return;
      }
      if (phase === "erase") {
        i = Math.max(0, i - 3);
        setText(lines[line].slice(0, i));
        if (i === 0) {
          line = (line + 1) % lines.length;
          phase = "type";
        }
        return;
      }
      i += 1;
      setText(lines[line].slice(0, i));
      if (i >= lines[line].length) {
        phase = "hold";
        wait = 60;
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [lines]);
  return text;
}

function Arrow({ dir = "right" }: { dir?: "right" | "left" | "up" }) {
  const d = dir === "up" ? "M12 19V5M5 12l7-7 7 7" : dir === "left" ? "M19 12H5M12 19l-7-7 7-7" : "M5 12h14M12 5l7 7-7 7";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StencilApp() {
  useReveal();
  const [open, setOpen] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [qi, setQi] = useState(0);
  const [copied, setCopied] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const typed = useTyped(NOTES);

  const waHref = buildWhatsAppHref("Hi Bar, I saw your page for Stencil.");
  const mailHref = buildMailtoHref("Bar Moshe, for Stencil");

  useEffect(() => {
    document.documentElement.classList.add("st-js");
  }, []);

  const emailClick = useCallback(() => {
    navigator.clipboard?.writeText(contactEmail).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      },
      () => undefined,
    );
  }, []);

  const scrollRail = (dir: 1 | -1) => {
    const el = railRef.current;
    if (el) el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 720), behavior: "smooth" });
  };

  const goStep = (i: number) => {
    const n = (i + STEPS.length) % STEPS.length;
    setStep(n);
    const track = trackRef.current;
    const card = track?.children[n] as HTMLElement | undefined;
    if (track && card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft - 24, behavior: "smooth" });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const cards = Array.from(track.children) as HTMLElement[];
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      cards.forEach((c, i) => {
        if (Math.abs(c.offsetLeft - track.offsetLeft + c.clientWidth / 2 - mid) < Math.abs(cards[best].offsetLeft - track.offsetLeft + cards[best].clientWidth / 2 - mid)) best = i;
      });
      setStep(best);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const q = QUESTIONS[qi];
  const B = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <div className="st-root">
      <a className="st-skip" href="#main">
        Skip to content
      </a>

      <header className="st-nav">
        <div className="st-wrap st-nav-in">
          <a className="st-logo" href="#top" aria-label="bar for stencil, top of page">
            bar<span> for stencil</span>
          </a>
          <nav aria-label="Sections" className="st-links">
            <a href="#work">Work</a>
            <a href="#loop">The loop</a>
            <a href="#questions">Questions</a>
            <a href="#people">Experience</a>
          </nav>
          <a className="st-btn" href={CV_HREF} target="_blank" rel="noreferrer">
            Get my CV
          </a>
        </div>
      </header>

      <main id="main">
        {/* hero: Stencil's prompt-box composition */}
        <section className="st-hero st-wrap" id="top">
          <a className="st-pill" href={POSTING} target="_blank" rel="noreferrer">
            <span className="st-pill-tag">Applying</span>
            <span>Platform Engineer, Agents · full-time or freelance</span>
            <Arrow />
          </a>
          <h1>
            Bar Moshe,
            <br />
            for Stencil.
          </h1>
          <p className="st-lead">
            Full-stack and AI engineer in Tel Aviv, and all my work is agentic: I run it from my own workshop, where Claude
            Code agents build, ship and remember inside guardrails I wrote. That&apos;s how I build production systems for
            clients and Joomsy, a SaaS I&apos;m the primary engineer on. On Stencil I built an app and a loop of agents that kept
            shipping it. Full-time or freelance, both work.
          </p>
          <div className="st-composer" role="group" aria-label="A note to the Stencil team">
            <p className="st-composer-text" aria-live="off">
              {typed}
              <span className="st-caret" aria-hidden="true" />
            </p>
            <span className="st-sr">{NOTES.join(" ")}</span>
            <a className="st-send" href="#work" aria-label="See the work">
              <Arrow dir="up" />
            </a>
          </div>
          <p className="st-fine">Tel Aviv · On-site is fine · Hebrew and English</p>
        </section>

        {/* the card rail: "Built on Stencil by people who know their industry" */}
        <section className="st-wrap st-rail-sec" id="work" aria-labelledby="work-h" data-reveal>
          <div className="st-rail-head">
            <h2 id="work-h">What I&apos;ve built and run</h2>
            <a className="st-under" href="#questions">
              What it means for this role <Arrow />
            </a>
          </div>
          <div className="st-rail-wrap">
            <button type="button" className="st-rail-arrow st-rail-arrow--l" onClick={() => scrollRail(-1)} aria-label="Scroll the work left">
              <Arrow dir="left" />
            </button>
            <div className="st-rail" ref={railRef}>
              {WORKS.map((w, i) => (
                <button type="button" className="st-card" key={w.id} onClick={() => setOpen(i)} style={{ background: w.tone }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.cover} alt="" loading={i < 4 ? "eager" : "lazy"} />
                  <span className="st-card-meta">
                    <span className="st-card-name">{w.name}</span>
                    <span className="st-card-line">{w.line}</span>
                    <span className="st-card-tag">{w.tag}</span>
                  </span>
                </button>
              ))}
            </div>
            <button type="button" className="st-rail-arrow st-rail-arrow--r" onClick={() => scrollRail(1)} aria-label="Scroll the work right">
              <Arrow />
            </button>
          </div>
        </section>

        {/* the three steps: "From a sentence to a business, in three steps" */}
        <section className="st-steps" id="loop" aria-labelledby="loop-h">
          <div className="st-wrap" data-reveal>
            <h2 className="st-h2c" id="loop-h">
              From three words to a merged PR, in three steps
            </h2>
            <p className="st-sub">The agent loop I built around Fretboard, my app on Stencil.</p>
            <div className="st-tabs" role="tablist" aria-label="The loop's steps">
              {STEPS.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={step === i}
                  className={step === i ? "is-on" : ""}
                  onClick={() => goStep(i)}
                >
                  {s.key}
                </button>
              ))}
            </div>
          </div>
          <div className="st-track" ref={trackRef}>
            {STEPS.map((s, i) => (
              <article
                key={s.key}
                className={`st-panel st-panel--${s.tone}${s.photo ? " has-photo" : ""}`}
                aria-label={`Step ${s.n}: ${s.key}`}
                style={s.photo ? { ["--st-photo" as string]: `url(${B}/work/${s.photo})` } : undefined}
              >
                <div className="st-panel-copy">
                  <span className="st-panel-n">{s.n}</span>
                  <p>{s.text}</p>
                  <div className="st-panel-prompt">
                    <span>{s.prompt}</span>
                    <span className="st-panel-go" aria-hidden="true">
                      <Arrow dir="up" />
                    </span>
                  </div>
                </div>
                {s.photo && <span className="st-panel-credit">Illustration, generated</span>}
                <button type="button" className="st-panel-shot" onClick={() => setOpen(0)} aria-label={`${s.alt}. Open the Fretboard loop`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${B}/work/${s.img}`} alt="" loading="lazy" />
                </button>
                <div className="st-panel-nav">
                  <button type="button" onClick={() => goStep(i - 1)} aria-label="Previous step">
                    <Arrow dir="left" />
                  </button>
                  <button type="button" onClick={() => goStep(i + 1)} aria-label="Next step">
                    <Arrow />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="st-wrap st-steps-note">
            Seven lanes, one board, a supervisor with a ten-second heartbeat.{" "}
            <button type="button" className="st-under" onClick={() => setOpen(0)}>
              How the loop works <Arrow />
            </button>
          </p>
        </section>

        {/* the question picker: "Built for one thing: real businesses." */}
        <section className="st-wrap st-qs" id="questions" aria-labelledby="qs-h" data-reveal>
          <h2 className="st-h2l" id="qs-h">
            Built for one thing:
            <br />
            this role at Stencil.
          </h2>
          <div className="st-qbox">
            <div className="st-qlist">
              <p className="st-label">PICK A QUESTION</p>
              <div role="tablist" aria-label="Questions about the fit" aria-orientation="vertical">
                {QUESTIONS.map((x, i) => (
                  <button
                    key={x.q}
                    type="button"
                    role="tab"
                    id={`q-${i}`}
                    aria-selected={qi === i}
                    aria-controls="q-panel"
                    className={qi === i ? "is-on" : ""}
                    onClick={() => setQi(i)}
                  >
                    {x.q}
                  </button>
                ))}
              </div>
            </div>
            <div className="st-qcard" id="q-panel" role="tabpanel" aria-labelledby={`q-${qi}`} key={qi}>
              <h3>{q.h}</h3>
              <p>{q.a}</p>
              <span className="st-chip">{q.chip}</span>
            </div>
          </div>
        </section>

        {/* the people strip: "Real people behind you" */}
        <section className="st-people" id="people" aria-labelledby="people-h">
          <div className="st-wrap" data-reveal>
            <h2 className="st-h2c" id="people-h">
              Where I&apos;ve worked
            </h2>
            <p className="st-sub">Support first, then code, now clients. Each of these put me in front of the people using the product.</p>
          </div>
          <ul className="st-strip" data-reveal>
            {PEOPLE.map((p, i) => (
              <li key={p.name} className="st-photo" style={{ ["--tilt" as string]: `${[-2.2, 1.6, -1.1, 2.4][i]}deg` }}>
                <div className="st-photo-img" style={{ background: p.tone }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${B}/work/${p.img}`} alt="" loading="lazy" />
                  <span className="st-photo-card" style={{ borderTopColor: p.tone }}>
                    <span className="st-photo-role">{p.role}</span>
                    <span className="st-photo-line">{p.line}</span>
                    <span className="st-photo-when">{p.when}</span>
                  </span>
                </div>
                <span className="st-photo-name">{p.name}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* the quote */}
        <section className="st-wrap st-quote" aria-label="The rule the loop is built on" data-reveal>
          <blockquote>
            <p>&ldquo;The model chooses words, the code chooses actions. A model says it pushed; the lane compares the branch before and after, and believes the tree.&rdquo;</p>
          </blockquote>
          <button type="button" className="st-quote-who" onClick={() => setOpen(0)}>
            <span className="st-avatar" aria-hidden="true">
              B
            </span>
            <span>
              <strong>The rule the Fretboard loop runs on</strong>
              <span>
                See the loop <Arrow />
              </span>
            </span>
          </button>
        </section>

        {/* the closing box */}
        <section className="st-wrap" id="contact" aria-labelledby="cta-h" data-reveal>
          <div className="st-cta">
            <h2 id="cta-h">
              Stencil, let&apos;s talk.
            </h2>
            <div className="st-cta-row">
              <a className="st-btn" href={mailHref} onClick={emailClick}>
                {copied ? "Email copied" : "Email me"}
              </a>
              <a className="st-btn st-btn--ghost" href={waHref} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a className="st-btn st-btn--ghost" href={CV_HREF} target="_blank" rel="noreferrer">
                CV (PDF)
              </a>
            </div>
            <p className="st-fine">{contactEmail} · Tel Aviv · full-time, or start as a freelancer</p>
          </div>
        </section>
      </main>

      <footer className="st-foot">
        <div className="st-wrap st-foot-in">
          <div>
            <span className="st-logo st-logo--sm">
              bar<span> for stencil</span>
            </span>
            <p className="st-foot-icons">
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </p>
          </div>
          <div>
            <p className="st-foot-h">WORK</p>
            {WORKS.slice(0, 4).map((w, i) => (
              <button type="button" key={w.id} onClick={() => setOpen(i)}>
                {w.name}
              </button>
            ))}
          </div>
          <div>
            <p className="st-foot-h">THE ROLE</p>
            <a href={POSTING} target="_blank" rel="noreferrer">
              Platform Engineer, Agents
            </a>
            <a href="#questions">Questions</a>
            <a href={CV_HREF} target="_blank" rel="noreferrer">
              CV
            </a>
          </div>
          <div>
            <p className="st-foot-h">CONTACT</p>
            <a href={mailHref} onClick={emailClick}>
              Email
            </a>
            <a href={waHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="st-wrap st-foot-base">
          <span>© 2026 Bar Moshe</span>
          <span>Built for Stencil. Not affiliated with Stencil or HoneyBook.</span>
        </div>
      </footer>

      <WorkModal index={open} onClose={() => setOpen(null)} onGo={setOpen} />
    </div>
  );
}
