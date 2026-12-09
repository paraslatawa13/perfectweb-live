// Fallback SEO for pages that have no entry in the admin's meta table
// (pws_admin → /api/meta). An admin entry for the same slug always wins.
// Used by <RouteMeta /> in the browser and by prerender-simple.js at build
// time, so keep this file free of imports.

export const SITE_URL = "https://perfectwebservices.com";
export const SITE_NAME = "Perfect Web Services";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og/default.png`;

export const FALLBACK_META = {
  solutions: {
    meta_title: "Web & Software Solutions | Perfect Web Services",
    meta_description:
      "Build something new or make what you already run work better. Websites, apps, automation and AI solutions from one team, scoped to your business goals.",
    meta_image: `${SITE_URL}/og/solutions.png`,
    heading: "Build something new, or make what you run work better",
  },
  capabilities: {
    meta_title: "Capabilities: Web, AI & Automation | Perfect Web Services",
    meta_description:
      "The technology we build with, in plain terms: websites, web apps, mobile apps, AI agents, automation and machine learning, and what each does for your business.",
    meta_image: `${SITE_URL}/og/capabilities.png`,
    heading: "The technology we build with, and what it does for your business",
  },
  "b2b-partners": {
    meta_title: "White-Label Development Partner | Perfect Web Services",
    meta_description:
      "Your engineering team, behind your brand. Agencies and consultancies get vetted engineers, a clear delivery process and solid security, without building a bench.",
    meta_image: `${SITE_URL}/og/b2b-partners.png`,
    heading: "Be the face. We’ll be your engineering team.",
  },
  work: {
    meta_title: "Our Work: Case Studies & Results | Perfect Web Services",
    meta_description:
      "Real projects from businesses like yours. Filter by industry to see the problems we solved and the measurable results our websites, apps and automation delivered.",
    meta_image: `${SITE_URL}/og/work.png`,
    heading: "Proof for the problem you actually have",
  },
  resources: {
    meta_title: "Guides, Webinars & Newsletter | Perfect Web Services",
    meta_description:
      "Practical guides, live webinars and a monthly newsletter on software, AI and automation. Learn at your own pace, and book a consultation when you’re ready.",
    meta_image: `${SITE_URL}/og/resources.png`,
    heading: "Guides, webinars and field notes on software and AI",
  },
  aicoderescue: {
    meta_title: "AI Code Rescue: Fix AI-Built Software | Perfect Web Services",
    meta_description:
      "Built with Cursor, Claude, Copilot or Gemini and now stuck? We review, debug and finish AI-generated code so it is secure, stable and ready for real users.",
    meta_image: `${SITE_URL}/og/aicoderescue.png`,
    heading: "We review, debug and finish software built by AI coding agents",
  },
  "product-cost-calculator": {
    meta_title: "Software Project Cost Calculator | Perfect Web Services",
    meta_description:
      "Estimate what your website, app or software project will cost. Choose your service and features to get a realistic price range in minutes, free.",
    meta_image: `${SITE_URL}/og/product-cost-calculator.png`,
    heading: "Estimate your software project cost in minutes",
  },
  "career": {
    meta_title: "Careers at Perfect Web Services | Grow With Us",
    meta_description: "Build your future with Perfect Web Services. Explore openings for developers, designers, and marketers in a growth-driven work environment.",
    meta_image: "https://perfectwebservices.com/assets/res-xUr4q2Mf.webp",
  },
  "affordable-development-solutions": {
    meta_title: "Affordable Web & App Development | Hire Experts | Perfect Web Services",
    meta_description: "Need a website, app, CRM, or custom solution? Hire expert developers at affordable prices with fast delivery. Get a free consultation today.",
    meta_image: "https://perfectwebservices.com/assets/ho-DA04_hV5.png",
  },
};
