/* One place for every page: its old #hash id (from the single-page version), its address and title.
   Change an address here and every link on the site follows. */
export type PageId =
  | "home"
  | "work"
  | "case"
  | "case-agri"
  | "case-erm"
  | "case-regverify"
  | "case-platform"
  | "case-ai"
  | "case-leadership"
  | "post-compliance"
  | "post-ai"
  | "post-agile"
  | "post-teams"
  | "post-focus"
  | "notes"
  | "about"
  | "coaching"
  | "contact"
  | "cv";

export const ROUTES: Record<PageId, { path: string; title: string; nav: string | null }> = {
  home: { path: "/", title: "Emmanuel Adedeji · Product leader, B2B SaaS & AI", nav: null },
  work: { path: "/work", title: "Work", nav: "work" },
  case: {
    path: "/work/regtech365",
    title: "RegTech365: from audit tool to compliance ecosystem",
    nav: "work",
  },
  "case-agri": {
    path: "/work/farmsagora-to-plateau-agric",
    title: "FarmsAgora to Plateau Agric: an AgriTech lesson that paid off",
    nav: "work",
  },
  "case-erm": {
    path: "/work/enterprise-risk-management",
    title: "Enterprise Risk Management: from spreadsheet to risk intelligence",
    nav: "work",
  },
  "case-regverify": {
    path: "/work/regverify",
    title: "RegVerify: automated verification in 3–4 weeks",
    nav: "work",
  },
  "case-platform": {
    path: "/work/platform-rebuild",
    title: "Rebuilding the platform: PHP to Next.js",
    nav: "work",
  },
  "case-ai": {
    path: "/work/super-atlas-and-remote-coder",
    title: "Super Atlas and Remote Coder",
    nav: "work",
  },
  "case-leadership": {
    path: "/work/remote-product-organisation",
    title: "Leading a remote product organisation",
    nav: "work",
  },
  "post-compliance": {
    path: "/notes/compliance-business-advantage",
    title: "Beyond the checklist: compliance as a business advantage",
    nav: "notes",
  },
  "post-ai": { path: "/notes/ai-led-compliance", title: "AI in compliance", nav: "notes" },
  "post-agile": {
    path: "/notes/agile-is-a-culture",
    title: "Agile is a culture, not a ceremony",
    nav: "notes",
  },
  "post-teams": {
    path: "/notes/empowered-product-teams",
    title: "A room full of product managers is not a product team",
    nav: "notes",
  },
  "post-focus": {
    path: "/notes/one-thing-is-needful",
    title: "One thing is needful: the power of prioritisation in product teams",
    nav: "notes",
  },
  notes: { path: "/notes", title: "Field Notes", nav: "notes" },
  about: { path: "/about", title: "About", nav: "about" },
  coaching: { path: "/coaching", title: "Coaching", nav: "coaching" },
  contact: { path: "/contact", title: "Contact", nav: "contact" },
  cv: { path: "/cv", title: "CV", nav: null },
};

/** Turns an old "#case-erm" style link into its page address. */
export const href = (id: PageId) => ROUTES[id].path;
