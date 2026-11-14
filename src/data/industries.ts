export interface Industry {
  slug: string;
  name: string;
  icon: string;
  intro: string;
  challenges: string[];
  solutions: string[];
  /** Service slugs from services.ts */
  services: string[];
}

export const industries: Industry[] = [
  {
    slug: "business-enterprise",
    name: "Business & Enterprise",
    icon: "building",
    intro: "Connected systems and a consistent brand for growing organisations.",
    challenges: ["Siloed departments", "Manual reporting", "Legacy tools"],
    solutions: ["ERP & internal tools", "Process automation", "Corporate website"],
    services: ["erp", "software-solutions", "consulting-automation"],
  },
  {
    slug: "education",
    name: "Education",
    icon: "graduation",
    intro: "Digital foundations for universities, colleges and schools.",
    challenges: ["Admission follow-up", "Scattered records", "Accreditation data"],
    solutions: ["Institutional websites", "ERP, LMS & portals", "Admission campaigns"],
    services: ["education-solutions", "lms", "digital-marketing"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "heart",
    intro: "Clear, trustworthy digital experiences for patients and providers.",
    challenges: ["Appointment handling", "Patient trust", "Local visibility"],
    solutions: ["Clinic & hospital websites", "Appointment workflows", "Local SEO"],
    services: ["web-development", "seo", "software-solutions"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    icon: "cart",
    intro: "Stores, campaigns and operations that work together.",
    challenges: ["Cart abandonment", "Inventory visibility", "Rising ad costs"],
    solutions: ["E-commerce stores", "Inventory dashboards", "Performance campaigns"],
    services: ["web-development", "digital-marketing", "social-media-management"],
  },
  {
    slug: "startups-technology",
    name: "Startups & Technology",
    icon: "rocket",
    intro: "From first idea to launch-ready product and brand.",
    challenges: ["Limited runway", "Unclear positioning", "Speed to market"],
    solutions: ["MVP development", "Brand identity", "Launch marketing"],
    services: ["software-solutions", "branding", "digital-marketing"],
  },
  {
    slug: "manufacturing-logistics",
    name: "Manufacturing & Logistics",
    icon: "factory",
    intro: "Visibility from purchase order to delivery.",
    challenges: ["Paper-based tracking", "Stock mismatches", "Delayed reporting"],
    solutions: ["Production & stock systems", "Dispatch tracking", "B2B websites"],
    services: ["erp", "consulting-automation", "web-development"],
  },
  {
    slug: "hospitality-tourism",
    name: "Hospitality & Tourism",
    icon: "hotel",
    intro: "Inspire travellers and make booking effortless.",
    challenges: ["Seasonal demand", "Dependence on aggregators", "Visual storytelling"],
    solutions: ["Property websites", "Social content", "Search visibility"],
    services: ["web-development", "social-media-management", "seo"],
  },
  {
    slug: "ngos-social-impact",
    name: "NGOs & Social Impact",
    icon: "sprout",
    intro: "Tell your story clearly and manage programmes with confidence.",
    challenges: ["Donor communication", "Programme reporting", "Limited budgets"],
    solutions: ["Campaign websites", "Reports & presentations", "Data consolidation"],
    services: ["branding", "web-development", "consulting-automation"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: "briefcase",
    intro: "Credibility online and efficiency behind the scenes.",
    challenges: ["Standing out locally", "Client onboarding", "Document handling"],
    solutions: ["Professional websites", "Client portals", "Local SEO"],
    services: ["web-development", "seo", "software-solutions"],
  },
];
