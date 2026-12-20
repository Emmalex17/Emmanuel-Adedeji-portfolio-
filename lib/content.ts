/* Site content. Edit text here: the cards on Home and Work, the Field Notes list,
   the team chart, testimonials and the "How I work" stages all read from this file.
   Each card title and summary should match the heading on its own page in app/. */
import { ROUTES } from "./routes";

export type Case = {
  i: string;
  stamp: string;
  olive?: boolean;
  t: string;
  s: string;
  tags: string[];
  f: string;
  href: string;
};
export type Post = {
  t: string;
  k: string;
  p: string;
  r: string;
  h: string;
  n: NoteName;
  cs: string[];
};
export type Testimonial = {
  w: "home" | "coaching";
  h: string;
  q: string[];
  n: string;
  r: string;
  c: string;
};
export type NoteName = "compliance" | "ai" | "agile" | "teams" | "focus";

/* Image and file paths (files live in public/) */
export const ASSETS: Record<string, string> = {
  casual: "/assets/img/portrait-casual.jpg",
  formal: "/assets/img/portrait-formal.jpg",
  regtech365: "/assets/img/logo-regtech365.png",
  reglearn: "/assets/img/logo-reglearn.png",
  regport: "/assets/img/logo-regport.png",
  regcomply: "/assets/img/logo-regcomply.png",
  regwatch: "/assets/img/logo-regwatch.png",
  farmsagora: "/assets/img/logo-farmsagora.png",
  // product screens (sample or demo data only)
  shot_ecosystem: "/assets/img/shot-ecosystem.jpg",
  shot_audit: "/assets/img/shot-audit.jpg",
  shot_eris: "/assets/img/shot-eris.jpg",
  shot_regai: "/assets/img/shot-regai.jpg",
  shot_superatlas: "/assets/img/shot-superatlas.jpg",
  shot_studio: "/assets/img/shot-studio.jpg",
  shot_objectives: "/assets/img/shot-objectives.jpg",
  cv_senior_pdf: "/cv/Emmanuel_Adedeji_CV_Senior_Product_Manager.pdf",
  cv_tech_pdf: "/cv/Emmanuel_Adedeji_CV_Technical_Product_Manager.pdf",
  cv_senior_docx: "/cv/Emmanuel_Adedeji_CV_Senior_Product_Manager.docx",
  cv_tech_docx: "/cv/Emmanuel_Adedeji_CV_Technical_Product_Manager.docx",
};

/* Case-study cards. href is the page each card opens; f lists the Work filters it appears under. */
export const CASES: Case[] = [
  {
    i: "§ 01",
    stamp: "Live",
    t: "RegTech365: from audit tool to compliance ecosystem",
    s: "Growing one audit tool into five connected solutions: 300+ organisations, about ₦50m revenue by end of 2025, and onboarding cut from 44 to 10 minutes.",
    tags: ["RegTech", "Strategy", "Growth"],
    f: "Strategy RegTech Fintech",
    href: ROUTES["case"].path,
  },
  {
    i: "§ 02",
    stamp: "Deployed",
    t: "FarmsAgora to Plateau Agric: an AgriTech lesson that paid off",
    s: "Our first AgriTech product didn't find its market. Its ideas became a state platform used to distribute fertiliser to 200,000+ farmers.",
    tags: ["AgriTech", "Marketplace", "Government"],
    f: "Strategy AgriTech Gov",
    href: ROUTES["case-agri"].path,
  },
  {
    i: "§ 03",
    stamp: "Shipped",
    t: "Enterprise Risk Management: from spreadsheet to risk intelligence",
    s: "Analytics showed only 1–3 of 50+ customers using it. Three versions later, it finds risks for customers and recommends controls.",
    tags: ["GRC", "Discovery", "AI"],
    f: "Strategy AI RegTech",
    href: ROUTES["case-erm"].path,
  },
  {
    i: "§ 04",
    stamp: "Deployed",
    t: "RegVerify: automated verification in 3–4 weeks",
    s: "PEP, sanctions, KYC/KYB and NIN checks, from customer signal to deployment in 3–4 weeks instead of about three months.",
    tags: ["AML", "Fintech", "AI-enabled delivery"],
    f: "AI Technical RegTech Fintech",
    href: ROUTES["case-regverify"].path,
  },
  {
    i: "§ 05",
    stamp: "Shipped",
    t: "Rebuilding the platform: PHP to Next.js",
    s: "Making the case to leave a PHP monolith. The rebuilt application took about two weeks against a 3–4 month projection.",
    tags: ["Architecture", "Technical"],
    f: "Technical RegTech",
    href: ROUTES["case-platform"].path,
  },
  {
    i: "§ 06",
    stamp: "Working demo",
    t: "Super Atlas and Remote Coder: building with AI",
    s: "A full-stack demo I built myself in Next.js and Supabase, and the AI development platform that turns PRDs and designs into code.",
    tags: ["AI", "Hands-on build"],
    f: "AI Technical RegTech Gov",
    olive: true,
    href: ROUTES["case-ai"].path,
  },
  {
    i: "§ 07",
    stamp: "2025–2026",
    t: "Leading a remote product organisation",
    s: "About 40–45 people across four products, mostly remote from Abuja, including Plateau Agric for 200,000+ farmers.",
    tags: ["Leadership", "Remote"],
    f: "Leadership RegTech AgriTech Gov",
    olive: true,
    href: ROUTES["case-leadership"].path,
  },
];

/* "Markets I've built for" on Home: market, then one line of proof */
export const MARKETS: [string, string][] = [
  ["RegTech & compliance", "RegTech365: five connected solutions used by 300+ organisations."],
  [
    "Fintech & banking",
    "Verification, compliance and reporting for microfinance banks, fintechs and capital market firms.",
  ],
  [
    "AgriTech & marketplaces",
    "FarmsAgora: farmer loans, a marketplace and harvest-to-sale inventory.",
  ],
  [
    "Government",
    "Plateau Agric: fertiliser distribution to 200,000+ farmers for a state ministry.",
  ],
  [
    "EdTech",
    "RegLearn compliance training, and an adaptive learning product for secondary schools.",
  ],
  ["Consumer & mobile", "Storehaus: an offline-first web app I designed and built myself."],
];

/* Smaller work shown under the case studies on Work: side projects and products without a full case study.
   link is optional; leave it out when there is nothing public to open. */
export type Extra = {
  k: string;
  t: string;
  s: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
};
export const EXTRAS: Extra[] = [
  {
    k: "Side project · Live",
    t: "Storehaus",
    s: "“Every naira, accounted for.” A web app that helps treasurers of church programmes, retreats and conferences record cash and item gifts, track money given out, and produce a final report. Offline-first, with WhatsApp receipts and PDF and Excel reports. I designed and built it myself with Claude Code, from idea to a working, tested app in 3–4 days, and piloted it with a first treasurer.",
    tags: ["Consumer", "Mobile web (PWA)", "Built with AI"],
    link: "https://storehaus-qol6.vercel.app/",
    linkLabel: "Open Storehaus",
  },
  {
    k: "EdTech · OPEX",
    t: "OPEXA learning",
    s: "An adaptive learning product for secondary-school students. It identifies each child's learning gaps against their age and stage, recommends what to work on, and adapts to how the child learns best. I shaped it from concept to prototype, and the build was underway.",
    tags: ["EdTech", "Personalisation", "Prototype"],
  },
];
/* Testimonials, shown as written apart from small typo fixes approved by the author.
   q = paragraphs of the full quote; h = a short line lifted from it, shown large; n = name;
   r = role and organisation; c = how they know Emmanuel; w = page it appears on ("home" or "coaching").
   A page's testimonial section appears automatically once it has at least one entry. */
export const TESTIMONIALS: Testimonial[] = [
  {
    w: "home",
    h: "A strong product leader who combines strategic thinking, technical understanding, excellent execution and the ability to build and develop high-performing teams.",
    q: [
      "I worked closely with Emmanuel at OPEX Consulting for nearly four years. During this period, our work spanned several business domains and product initiatives, including EdTech, AgriTech and product consulting for commercial banking clients. Our working relationship subsequently progressed into RegTech365, a subsidiary of OPEX Consulting, where Emmanuel took on significant product leadership responsibilities across multiple product lines.",
      "As Product Lead, Emmanuel was responsible for driving the development and delivery of several regulatory technology solutions, including RegComply, RegPort, RegGuard and RegLearn. He also played a significant role in product consulting for several commercial banking clients, where feedback on his competence and delivery was consistently outstanding.",
      "Emmanuel has a remarkable ability to translate complex requirements into practical, well-thought-out solutions, even under extremely tight deadlines. His contributions to product research, development and delivery have been outstanding. One example was the development of ProdBod, a product management platform that significantly improved our internal workflows, providing better visibility, coordination and efficiency across product, engineering, support and quality assurance.",
      "Beyond his product expertise, Emmanuel is a humble, patient and highly collaborative leader. He played an instrumental role in developing other product managers, many of whom grew under his mentorship. He is exceptionally hardworking, committed to delivery and quick to adapt to new technologies and tools, including AI, to achieve results.",
      "Having worked closely with him throughout this journey, I would confidently recommend Emmanuel to any organisation seeking a strong product leader who combines strategic thinking, technical understanding, excellent execution and the ability to build and develop high-performing teams.",
    ],
    n: "Joseph Ojih",
    r: "Head of Engineering, RegTech365",
    c: "Worked closely with Emmanuel at OPEX Consulting and RegTech365",
  },
  {
    w: "home",
    h: "Makes sure the team understands what we're building and the why of the product.",
    q: [
      "I worked closely with Emmanuel Adedeji at RegTech365 and got to see first-hand how he approaches product management and works with our team.",
      "He has a very solid understanding of how to break down business needs into workable solutions and knows how to bring the team together to get things done.",
      "I'd say I particularly appreciate how he thinks through problems, makes sure the team understands what we're building and the why of the product.",
      "Working with him brought a lot of valuable lessons for me and I learned a lot from his approach to developing and delivering products.",
      "He's an exceptional addition to any team.",
    ],
    n: "Justina Femi-Ayesoro",
    r: "Product Manager, Bluechip Technologies",
    c: "Led RegPort at RegTech365, reporting to Emmanuel",
  },
  {
    w: "coaching",
    h: "He made sure everyone understood what was being taught before moving on to the next.",
    q: [
      "In 2023, I was privileged to have Emmanuel Adedeji as my tutor at PORA Academy. He taught us several aspects of product and project management, including Agile and Scrum methodologies, and how to use different project management tools.",
      "One thing that stood out to me was his patience and teaching approach. He took his time with each topic and made sure everyone understood what was being taught before moving on to the next. He was always willing to explain things further when necessary, which made the learning experience much easier and more engaging.",
      "The knowledge I gained from his classes has been valuable in my journey as a Product Manager, and I'm grateful I had the opportunity to learn from him.",
    ],
    n: "Justina Femi-Ayesoro",
    r: "Product Manager, Bluechip Technologies",
    c: "Trained by Emmanuel at PORA Tech Academy, 2023",
  },
];

/* Field Notes, in the order written (newest last; lists choose their own order on each page).
   n = concept drawing (lib/figures.ts NOTE_ART); cs = related case studies shown beside the post */
export const POSTS: Post[] = [
  {
    t: "Beyond the checklist: compliance as a business advantage",
    k: "Done proactively, compliance is how a business earns trust.",
    p: "Compliance",
    r: "7 min read",
    h: ROUTES["post-compliance"].path,
    n: "compliance",
    cs: [ROUTES["case"].path, ROUTES["case-erm"].path],
  },
  {
    t: "AI won't replace your compliance team. It will show them where to look.",
    k: "AI does the searching. Your compliance team does the judging.",
    p: "AI in compliance",
    r: "6 min read",
    h: ROUTES["post-ai"].path,
    n: "ai",
    cs: [ROUTES["case"].path, ROUTES["case-erm"].path],
  },
  {
    t: "Agile is a culture, not a ceremony",
    k: "A framework without the culture is waterfall with stand-ups.",
    p: "Product practice",
    r: "7 min read",
    h: ROUTES["post-agile"].path,
    n: "agile",
    cs: [ROUTES["case-leadership"].path, ROUTES["case-platform"].path],
  },
  {
    t: "A room full of product managers is not a product team",
    k: "Give the team a problem, not a feature list.",
    p: "Product practice",
    r: "7 min read",
    h: ROUTES["post-teams"].path,
    n: "teams",
    cs: [ROUTES["case-leadership"].path, ROUTES["case-erm"].path],
  },
  {
    t: "One thing is needful: the power of prioritisation in product teams",
    k: "If everything is a priority, nothing is.",
    p: "Product practice",
    r: "7 min read",
    h: ROUTES["post-focus"].path,
    n: "focus",
    cs: [ROUTES["case-leadership"].path, ROUTES["case-regverify"].path],
  },
];

/* Team composition on the leadership case study: [role, smallest, largest] */
export const TEAM: [string, number, number][] = [
  ["Product Managers", 13, 13],
  ["Software Engineers", 12, 15],
  ["Data Engineers", 5, 6],
  ["QA Engineers", 4, 5],
  ["Product Designers", 4, 4],
  ["DevOps Engineers", 2, 2],
];

/* The five stages of the "How I work" Method Line */
export const STAGES: [string, string][] = [
  ["Problem", "Name the regulatory or business pain in one plain sentence."],
  ["Discovery", "Sit with the people who live with it. Open up every option."],
  ["Strategy", "Converge on one bet and write down the trade-offs."],
  ["Delivery", "Ship in increments with engineering, QA and compliance in the room."],
  ["Impact", "Measure adoption, then decide what to fix next."],
];
