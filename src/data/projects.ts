import type { MockupKind } from "./services";

export const workCategories = [
  "Websites",
  "Software & ERP",
  "Branding",
  "Digital Marketing",
  "Social Media",
  "Education",
  "Other Industries",
] as const;

export type WorkCategory = (typeof workCategories)[number];

export interface Project {
  slug: string;
  title: string;
  /** Only add a client name with written permission. */
  client?: string;
  industry: string;
  categories: WorkCategory[];
  visual: MockupKind;
  /** Optional real screenshots in /public/images/work/ */
  screenshots?: string[];
  /** true = illustrative sample, clearly labelled on the site. */
  concept: boolean;
  objective: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  /** Only add verified, client-approved results. */
  results?: string[];
  featured?: boolean;
}

/**
 * All entries below are CONCEPT projects created to illustrate capabilities.
 * Replace them with real, client-approved case studies (concept: false).
 */
export const projects: Project[] = [
  {
    slug: "corporate-website-concept",
    title: "Corporate Website Refresh",
    industry: "Professional Services",
    categories: ["Websites"],
    visual: "browser",
    concept: true,
    objective: "Present a consulting firm's services clearly and encourage enquiries.",
    challenge: "Dense content and no clear path for a first-time visitor.",
    approach: "Simplified structure, service-led navigation and focused enquiry points.",
    deliverables: ["UX structure", "UI design", "Responsive build", "CMS"],
    featured: true,
  },
  {
    slug: "operations-dashboard-concept",
    title: "Operations Dashboard",
    industry: "Manufacturing & Logistics",
    categories: ["Software & ERP", "Other Industries"],
    visual: "dashboard",
    concept: true,
    objective: "Give managers one live view of orders, stock and dispatch.",
    challenge: "Daily figures compiled by hand from several spreadsheets.",
    approach: "A role-based dashboard fed directly from operational data.",
    deliverables: ["Dashboard UI", "Reports", "Role-based access"],
    featured: true,
  },
  {
    slug: "brand-identity-concept",
    title: "Startup Brand Identity",
    industry: "Startups & Technology",
    categories: ["Branding"],
    visual: "brand",
    concept: true,
    objective: "Create a distinctive, flexible identity for a product launch.",
    challenge: "A crowded category where most brands look alike.",
    approach: "A compact identity system: mark, palette, type and usage guide.",
    deliverables: ["Logo", "Colour & type system", "Brand guide", "Pitch deck"],
    featured: true,
  },
  {
    slug: "lead-campaign-concept",
    title: "Lead Generation Campaign",
    industry: "Healthcare",
    categories: ["Digital Marketing", "Other Industries"],
    visual: "growth",
    concept: true,
    objective: "Generate qualified appointment enquiries for a speciality clinic.",
    challenge: "Campaigns running without conversion tracking.",
    approach: "Tracked landing pages with search and social campaigns by service.",
    deliverables: ["Campaign plan", "Landing pages", "Tracking", "Reports"],
    featured: true,
  },
  {
    slug: "social-calendar-concept",
    title: "Social Content System",
    industry: "Hospitality & Tourism",
    categories: ["Social Media", "Other Industries"],
    visual: "social",
    concept: true,
    objective: "Keep a boutique property visible across the travel season.",
    challenge: "Irregular posting and inconsistent visuals.",
    approach: "Template-led monthly calendar with reels and story formats.",
    deliverables: ["Content calendar", "Templates", "Short videos"],
    featured: true,
  },
  {
    slug: "campus-erp-concept",
    title: "Campus ERP & Admission Portal",
    industry: "Education",
    categories: ["Software & ERP", "Education"],
    visual: "campus",
    concept: true,
    objective: "Connect admissions, fees and academics for a college.",
    challenge: "Separate records for each department.",
    approach: "A phased ERP rollout beginning with the admission portal.",
    deliverables: ["Admission portal", "Fee module", "Student portal"],
    featured: true,
  },
  {
    slug: "learning-platform-concept",
    title: "Online Learning Platform",
    industry: "Education",
    categories: ["Education", "Software & ERP"],
    visual: "lms",
    concept: true,
    objective: "Deliver blended courses with progress tracking.",
    challenge: "Course material shared through multiple unconnected channels.",
    approach: "A branded LMS with structured courses and assessments.",
    deliverables: ["LMS setup", "Course templates", "Admin training"],
  },
  {
    slug: "local-seo-concept",
    title: "Local Search Programme",
    industry: "Retail & E-commerce",
    categories: ["Digital Marketing", "Websites"],
    visual: "search",
    concept: true,
    objective: "Improve discovery for a multi-location retailer.",
    challenge: "Inconsistent listings and thin location pages.",
    approach: "Technical fixes, location pages and listing management.",
    deliverables: ["SEO audit", "Location pages", "Monthly reporting"],
  },
  {
    slug: "workflow-automation-concept",
    title: "Approval Workflow Automation",
    industry: "Business & Enterprise",
    categories: ["Software & ERP", "Other Industries"],
    visual: "flow",
    concept: true,
    objective: "Shorten purchase approvals and create an audit trail.",
    challenge: "Approvals lost in email threads.",
    approach: "Automated routing with notifications and status tracking.",
    deliverables: ["Process map", "Automated workflow", "Status dashboard"],
  },
];

export const featuredProjects = () => projects.filter((p) => p.featured);
