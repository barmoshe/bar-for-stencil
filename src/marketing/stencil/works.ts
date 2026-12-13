// The work shown on the page. Every entry opens a window (WorkModal) with what it
// is, my part, the stack and real screenshots (ADR 1159). Facts only from
// bar_builds jobs/cv.md, the Fretboard showcase data (snapshot 5 Aug 2026) and the
// client STATUS files. No client's own site is linked.

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const W = (f: string) => `${BASE}/work/${f}`;

export type Shot = { src: string; w: number; h: number; alt: string; caption: string; video?: string };
export type Work = {
  id: string;
  name: string;
  line: string;
  tag: string;
  cover: string;
  tone: string;
  about: string[];
  role: string;
  stack: string[];
  shots: Shot[];
  links: { label: string; href: string }[];
};

export const WORKS: Work[] = [
  {
    id: "loop",
    name: "Fretboard, and its agent loop",
    line: "An app I built on Stencil, and Claude Code agents that kept shipping it",
    tag: "Built on Stencil · agents",
    cover: W("cockpit-poster.jpg"),
    tone: "#22301e",
    about: [
      "Fretboard is a lesson book for a guitar teacher, built on Stencil: today's lessons, the student roster and who owes what, insights, and a read-only token so an assistant can read the studio's numbers. A feedback widget pins a teacher's comment to the exact control, with a stable key the agents can find in the code.",
      "Around it, seven agent lanes work one GitHub board. The Sensor files issues from user feedback, analytics and code sweeps. The Curator ranks and prepares them. The Author builds one issue in its own worktree and opens a PR. The Reviewer judges the PR in a clean context, without reading the issue. The Closer closes on evidence, the Watchdog probes production after a merge, and Oversight raises questions to me.",
      "A supervisor spawns the lanes, checks a heartbeat every ten seconds and parks a lane that stops beating. Each lane starts one claude -p session per cycle, with an eight-pattern tool allowlist, edits accepted but no bypass, and its own process group, so a STOP file ends the whole tree in ten seconds. The rule in the code: the model chooses words, the code chooses actions. A model says it pushed; the lane compares the branch tree before and after and believes the tree.",
      "In the first three days: 42 pull requests merged and 134 issues on the board; 9 of the merges came in a four-hour run with nobody watching. Later I added a drain that stops the loop without throwing work away, and every run ends in a report of what merged, what parked and what it cost.",
    ],
    role: "I built the app on Stencil, then designed, built and ran the loop, and fixed it from what the runs showed. A task for the Stencil team, August 2026.",
    stack: ["Stencil", "Cloudflare D1", "Claude Code (claude -p)", "Node.js", "TypeScript", "GitHub API", "git worktrees"],
    shots: [
      {
        src: W("cockpit-poster.jpg"),
        video: W("cockpit.mp4"),
        w: 1600,
        h: 792,
        alt: "The loop's control room: one row per lane with its last decision and next check, and a ready queue",
        caption: "The control room: every lane, its last decision and when it checks again. The ready queue on the right.",
      },
      {
        src: W("fb-02-app-today.jpg"),
        w: 1600,
        h: 844,
        alt: "Fretboard's Today screen for a guitar teacher",
        caption: "The app: a teacher's day, built on Stencil.",
      },
      {
        src: W("feedback-widget-poster.jpg"),
        video: W("feedback-widget.mp4"),
        w: 1600,
        h: 792,
        alt: "The feedback widget attaching a comment to a button",
        caption: "The feedback widget: the comment lands on the control, not the page.",
      },
      {
        src: W("fb-09-board.jpg"),
        w: 1600,
        h: 844,
        alt: "The GitHub board with agent-authored issues and their status labels",
        caption: "The board the lanes work: issues filed by the Sensor, labelled by who wrote them and where they stand.",
      },
      {
        src: W("fb-11-pr-41-loop-fixes-itself.jpg"),
        w: 1600,
        h: 844,
        alt: "A merged pull request that fixes the loop so a person's comments reach the lane that builds",
        caption: "A fix to the loop itself: a person's words on an issue now reach the seat that builds.",
      },
    ],
    links: [
      { label: "The full walkthrough", href: "https://fretboard-loop.vercel.app" },
      { label: "The app, live on Stencil", href: "https://fretboard.apps.hellostencil.com" },
    ],
  },
  {
    id: "rooms",
    name: "Shiluv Rooms",
    line: "A clinic's booking system on Cloudflare Workers, live since September",
    tag: "Client · in production",
    cover: W("shiluv-staff.jpg"),
    tone: "#f5aecb",
    about: [
      "A room booking system for a clinic that rents out its treatment rooms. Therapists book rooms themselves; the staff run bookings, fixed weekly slots, approvals and closures from one back office, with a Google Calendar per room. In production since September 2026.",
      "It runs on Cloudflare Workers with Supabase Postgres and files on R2, inside the Workers free CPU limit. An MCP server lets the clinic's Claude work on the live system: it prepares a change, and a person confirms it before anything is written.",
      "Now moving to Cloud Run behind the Worker as a signed proxy, staging first. The staging load check served 11,909 requests, all 200, on one instance.",
    ],
    role: "Everything, alone: product, code, infrastructure, the handover to the staff (with in-app video tutorials), and running it since. I work with the clinic's owner and staff directly.",
    stack: ["Cloudflare Workers", "Hono", "Supabase (Postgres)", "R2", "MCP", "Google Calendar API", "Cloud Run", "Terraform"],
    shots: [
      {
        src: W("shiluv-staff.jpg"),
        w: 1600,
        h: 1105,
        alt: "The staff back office: one day across the clinic's rooms, with test data",
        caption: "The staff back office: one day across all the rooms. Test environment, invented data.",
      },
      {
        src: W("shiluv.jpg"),
        w: 1440,
        h: 900,
        alt: "The booking screen: a strip of days and each room's free hours",
        caption: "The booking screen therapists use: pick a day, see each room's free hours, book.",
      },
    ],
    links: [{ label: "The build story", href: "https://bar-builds.com/work/shiluv-room-booking/" }],
  },
  {
    id: "v1",
    name: "V1 Video Tools",
    line: "AI video tools a newsroom's editors use",
    tag: "Client · Keshet Digital",
    cover: W("v1-studio.jpg"),
    tone: "#22301e",
    about: [
      "Tools for V1, a digital news brand at Keshet. The first turns a presenter's spoken weather forecast into a finished vertical video: the audio is transcribed, a model plans the scenes, and ffmpeg renders a 9:16 MP4. It runs fully local as a desktop app.",
      "The latest is V1 Studio: a video editor with an AI partner, V2, built on the editors' own Claude Code. They ask in plain Hebrew, V2 edits the same document they edit by hand, sees the frames it makes, and remembers the team's rules.",
      "Alongside them, a daily digest that reads the newsroom's Domo reports every morning and posts an LLM-written Hebrew summary to Telegram. I work with the editors directly, from the first meeting to the releases and the fixes after.",
    ],
    role: "Sole developer, from the first meeting to the desktop releases.",
    stack: ["Node.js", "TypeScript", "Claude Code", "Whisper", "ffmpeg", "Electron", "Domo", "Telegram"],
    shots: [
      {
        src: W("v1-studio.jpg"),
        w: 1600,
        h: 1000,
        alt: "V1 Studio editing a weather forecast: the V2 chat, the 9:16 stage, the media pane and the scene timeline",
        caption: "V1 Studio on a forecast: V2's chat, the live 9:16 video, the media pane, and the scenes on the timeline.",
      },
      {
        src: W("v1-studio-v2.jpg"),
        w: 1470,
        h: 960,
        alt: "V2, the studio's editing buddy, in six animated states",
        caption: "V2, the editing buddy, in the states the chat shows.",
      },
    ],
    links: [],
  },
  {
    id: "studio",
    name: "Training Studio",
    line: "Three screens that run a personal-training studio's floor",
    tag: "In daily use · Firebase",
    cover: W("gym-workout.jpg"),
    tone: "#f6f5f1",
    about: [
      "A system for a personal-training studio, three screens for one room: the trainees' TV, the trainer's workout tablet, and the front desk. Shifts, hour groups, and live logging of sets, reps and effort on the floor.",
      "In daily use since October 2026. The owner sends requests, and they ship in numbered versions through staging to production.",
    ],
    role: "Sole developer: product, design, code, infrastructure and every release since.",
    stack: ["Vite", "React", "Firebase", "Terraform"],
    shots: [
      {
        src: W("gym-workout.jpg"),
        w: 1440,
        h: 900,
        alt: "The trainer's tablet: one trainee's exercises with sets, weight, reps and effort",
        caption: "The trainer's tablet: logging sets, weight, reps and effort live. Demo data.",
      },
      {
        src: W("gym-tv.jpg"),
        w: 1440,
        h: 810,
        alt: "The studio TV: six trainees' plans for the hour side by side",
        caption: "The studio's TV: every trainee's plan for the hour. Demo data.",
      },
    ],
    links: [],
  },
  {
    id: "temporal-plugin",
    name: "temporal-plugin",
    line: "Claude Code sub-agents as durable Temporal workflows",
    tag: "Claude Code plugin",
    cover: W("temporal-plugin.jpg"),
    tone: "#d0ff71",
    about: [
      "A Claude Code plugin that runs sub-agents as Temporal workflows: retries, heartbeats and a record of every step, so a crash or a restart doesn't lose an agent's work. Hooks start the session workflow and route each sub-agent through it, with a transparent fallback when Temporal isn't there.",
      "A personal project, not production mileage. I still use it under my own tools.",
    ],
    role: "Author.",
    stack: ["TypeScript", "Temporal", "Claude Code hooks", "Plugins"],
    shots: [
      {
        src: W("temporal-plugin.jpg"),
        w: 1440,
        h: 900,
        alt: "The temporal-plugin repository on GitHub",
        caption: "The repository: hooks, skills and the workflow code.",
      },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/Base67-AI/temporal-plugin" }],
  },
  {
    id: "harness",
    name: "Creative Harness",
    line: "An open Claude Code toolkit: skills and MCP servers",
    tag: "Open source",
    cover: W("harness.jpg"),
    tone: "#f6f5f1",
    about: [
      "A knowledge base for creative work with Claude: skills, prompts, three TypeScript MCP servers, plugins and artifacts, organised so an agent can find the right tool for the job.",
    ],
    role: "Author.",
    stack: ["Claude Code", "MCP", "Skills", "Plugins", "TypeScript"],
    shots: [
      {
        src: W("harness.jpg"),
        w: 1440,
        h: 900,
        alt: "The claude-creative-stack repository on GitHub",
        caption: "The repository: knowledge, skills, MCP servers, plugins and prompts.",
      },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/barmoshe/claude-creative-stack" }],
  },
  {
    id: "temporal",
    name: "Temporal Data Service",
    line: "One workflow, workers in Go, Python and TypeScript",
    tag: "Temporal Code Exchange",
    cover: W("temporal.jpg"),
    tone: "#eceefb",
    about: [
      "A cross-language data processing service: one TypeScript workflow hands steps to workers in Python and Go. Temporal keeps the state, so a crash mid-run resumes where it stopped. Temporal lists it in its Code Exchange.",
    ],
    role: "Author.",
    stack: ["Temporal", "TypeScript", "Python", "Go", "Docker"],
    shots: [
      {
        src: W("temporal.jpg"),
        w: 1100,
        h: 629,
        alt: "The write-up cover: TypeScript, Python and Go around Temporal",
        caption: "The write-up: three languages working as one workflow.",
      },
    ],
    links: [
      {
        label: "On Temporal Code Exchange",
        href: "https://temporal.io/code-exchange/cross-language-data-processing-service-with-temporal",
      },
    ],
  },
];
