/* ============================================================
   DATA.JS — edit this file for 95% of content updates.
   Change text here, commit in github.dev, Netlify redeploys.
   ============================================================ */

const SITE = {
  name: "Bijit Ghosh",
  role: "CRM Operations & Lifecycle Strategy",
  heroHeadline: "Customer journeys, engineered end to end.",
  heroSub:
    "I design, build and govern lifecycle programs on Braze and Salesforce Marketing Cloud — onboarding, KYC, first-deposit and retention journeys for fintech and e-commerce at 20M+ monthly touchpoints.",
  location: "Kolkata, India · Open to remote (global)",
  email: "iambijitghosh@gmail.com",
  linkedin: "https://www.linkedin.com/in/bijit-ghosh-69047a258",
  github: "https://github.com/iambijitghosh",
};

const METRICS = [
  { value: 20, suffix: "M+", label: "emails delivered / month", note: "Myntra CRM programs" },
  { value: 2.31, suffix: "x", decimals: 2, label: "peak campaign ROI", note: "lifecycle optimisation" },
  { value: 100, suffix: "+", label: "canvases audited & governed", note: "IG Group, APAC" },
  { value: 5, suffix: "+", label: "years in CRM & martech", note: "fintech · e-commerce" },
];

const CASE_STUDIES = [
  {
    tag: "Fintech · IG Group",
    title: "SFMC → Braze migration, APAC",
    problem:
      "Enterprise lifecycle journeys had to move from Salesforce Marketing Cloud to Braze across APAC markets without breaking live onboarding, KYC and deposit flows.",
    work:
      "Recreated and validated journeys across PROD and DEV environments, reconciled 100+ canvases, and standardised naming, documentation and release processes.",
    outcome:
      "A governed Braze workspace with a repeatable audit workbook — mismatches identified, deployment risk reduced, and a governance model the team still runs on.",
  },
  {
    tag: "Fintech · IG Group",
    title: "Sign-up → KYC completion journey rebuild",
    problem:
      "The Singapore onboarding canvas had gaps in quiet-hours handling, offer visibility, control-group strategy and re-entry logic — hurting conversion measurement.",
    work:
      "Led the analysis and rebuild plan: decision logic, segmentation, control groups and a pre-build resource checklist, presented to client CRM leadership.",
    outcome:
      "A rebuild blueprint approved by the client, with cleaner experiment design and a measurable path from sign-up to verified, funded accounts.",
  },
  {
    tag: "E-commerce · Myntra",
    title: "High-volume lifecycle & AMP email",
    problem:
      "Cross-sell, post-purchase and win-back programs at one of India's largest e-commerce platforms needed higher engagement without more send volume.",
    work:
      "Built behaviour-based segments, ran A/B programs, and developed AMP-powered interactive emails across acquisition, cross-sell and win-back journeys.",
    outcome:
      "20M+ deliveries a month, up to 2.31x ROI during peak optimisation, and internal recognition for award-winning AMP experiences.",
  },
];

const EXPERIENCE = [
  {
    period: "2026 — Present",
    company: "eClerx · Client: IG Group",
    role: "Associate Process Manager, CRM Operations",
    points: [
      "Own Braze lifecycle operations across APAC: onboarding, KYC, first-deposit and retention journeys.",
      "End-to-end delivery — build, QA, UAT, production release and post-launch validation. API-triggered journey testing with Postman.",
      "Drive workspace governance: audits, naming conventions, documentation, release process.",
    ],
  },
  {
    period: "2022 — 2026",
    company: "Idex · Client: Myntra",
    role: "CRM & Lifecycle Marketing Specialist",
    points: [
      "Executed lifecycle campaigns across Email, Push and WhatsApp at 20M+ deliveries/month.",
      "Behavioural segmentation, A/B testing and AMP interactive email development.",
      "Campaign QA, journey validation and performance analysis for peak sale events.",
    ],
  },
  {
    period: "2021 — 2022",
    company: "Capgemini",
    role: "Frontend Engineer, Marketing Technology",
    points: [
      "Built responsive React components and reusable HTML/CSS template systems supporting digital marketing.",
    ],
  },
];

const CAPABILITIES = [
  {
    title: "Lifecycle & strategy",
    items: [
      "Journey design & optimisation",
      "Segmentation & behavioural targeting",
      "Retention, cross-sell & win-back",
      "Experiment & control-group design",
    ],
  },
  {
    title: "Operations & governance",
    items: [
      "Requirement gathering → release",
      "QA, UAT & production deployment",
      "Workspace audits & documentation",
      "Stakeholder & release management",
    ],
  },
  {
    title: "Platforms & engineering",
    items: [
      "Braze (Practitioner L1) · SFMC · Netcore",
      "Liquid, Connected Content, Currents",
      "HTML · CSS · JavaScript · React",
      "REST APIs · Postman · GCP",
    ],
  },
];
