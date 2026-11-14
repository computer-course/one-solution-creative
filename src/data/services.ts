export type MockupKind =
  | "browser"
  | "dashboard"
  | "erp"
  | "lms"
  | "brand"
  | "growth"
  | "search"
  | "social"
  | "campus"
  | "flow";

export interface Service {
  slug: string;
  name: string;
  short: string;
  category: "Technology" | "Creative" | "Growth" | "Advisory";
  icon: string;
  visual: MockupKind;
  summary: string;
  overview: string;
  problems: string[];
  deliverables: string[];
  examples: { industry: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** Shown as a notice on the service page. */
  disclaimer?: string;
  /** Featured on the homepage (six core categories). */
  homeTitle?: string;
}

export const workflow = [
  { step: "Discover", icon: "search", text: "We learn your goals, users and constraints." },
  { step: "Plan", icon: "map", text: "Scope, timeline and deliverables agreed in writing." },
  { step: "Build", icon: "hammer", text: "Designed, developed and reviewed in clear stages." },
  { step: "Improve", icon: "trending", text: "Launch, measure, support and keep optimising." },
];

export const services: Service[] = [
  {
    slug: "software-solutions",
    name: "Software & Digital Products",
    homeTitle: "Software & Digital Products",
    short: "Custom software",
    category: "Technology",
    icon: "code",
    visual: "dashboard",
    summary: "Web applications, business software and dashboards built around how you actually work.",
    overview:
      "When off-the-shelf tools stop fitting, we design and build software shaped to your process — from internal tools and CRMs to customer-facing products and AI-assisted applications.",
    problems: [
      "Work scattered across spreadsheets and chat threads",
      "Tools that do not talk to each other",
      "No clear view of what is happening in the business",
    ],
    deliverables: [
      "Web applications",
      "Business software",
      "CRM systems",
      "Dashboards & reporting",
      "API integration",
      "AI-powered applications",
      "Automation",
      "Technical maintenance",
    ],
    examples: [
      { industry: "Retail", text: "Order and inventory tracking in one dashboard." },
      { industry: "Professional services", text: "Client portal with document sharing and approvals." },
      { industry: "Manufacturing", text: "Production reporting replacing manual sheets." },
    ],
    faqs: [
      { q: "How long does a custom build take?", a: "It depends on scope. After discovery we share a written plan with stages, so you know what arrives when." },
      { q: "Do we own the source code?", a: "Ownership and licensing are agreed in the project contract before work begins." },
      { q: "Can you work with our existing systems?", a: "Yes. We review what you have and integrate through APIs wherever that is practical." },
    ],
  },
  {
    slug: "web-development",
    name: "Website Design & Development",
    short: "Websites",
    category: "Technology",
    icon: "globe",
    visual: "browser",
    summary: "Fast, accessible, search-ready websites that explain your business and bring in enquiries.",
    overview:
      "Your website is often the first conversation with a customer. We plan the structure, design the experience and build it to load quickly, rank well and stay easy to update.",
    problems: [
      "An outdated site that no longer reflects the business",
      "Slow pages and poor mobile experience",
      "Visitors who leave without getting in touch",
    ],
    deliverables: [
      "Corporate websites",
      "Landing pages",
      "E-commerce stores",
      "Content management",
      "Responsive design",
      "Speed optimisation",
      "On-page SEO setup",
      "Hosting & maintenance",
    ],
    examples: [
      { industry: "Healthcare", text: "Clinic site with services, doctors and appointment requests." },
      { industry: "Hospitality", text: "Property website with galleries and booking enquiries." },
      { industry: "Education", text: "Institutional site with programmes and admission information." },
    ],
    faqs: [
      { q: "Can we update the website ourselves?", a: "Yes. We set up content management for the sections you will edit regularly and show your team how to use it." },
      { q: "Will it work well on phones?", a: "Every page is designed and tested for mobile, tablet and desktop screens." },
      { q: "Do you redesign existing websites?", a: "Yes. We audit the current site first so we keep what works and fix what does not." },
    ],
  },
  {
    slug: "erp",
    name: "ERP & Business Systems",
    homeTitle: "ERP, LMS & Business Systems",
    short: "ERP systems",
    category: "Technology",
    icon: "layers",
    visual: "erp",
    summary: "One connected system for operations, finance, people and reporting.",
    overview:
      "An ERP brings daily operations into one place. We map your process, configure or build the modules you need, migrate data carefully and train the people who will use it.",
    problems: [
      "Duplicate data entry across departments",
      "Reports that take days to prepare",
      "Processes that depend on one person's memory",
    ],
    deliverables: [
      "Process mapping",
      "Module configuration",
      "Custom modules",
      "Data migration",
      "Role-based access",
      "Reports & dashboards",
      "User training",
      "Ongoing support",
    ],
    examples: [
      { industry: "Education", text: "Admissions, fees, attendance and examinations connected." },
      { industry: "Manufacturing", text: "Purchase, stock and dispatch in one flow." },
      { industry: "Enterprise", text: "HR, payroll inputs and approvals in a single system." },
    ],
    faqs: [
      { q: "Do we need to replace everything at once?", a: "No. Most organisations start with the modules that solve the biggest problem and expand in phases." },
      { q: "What happens to our existing data?", a: "We plan migration as its own stage, with checks before anything goes live." },
      { q: "Is training included?", a: "Training and handover are part of every implementation plan." },
    ],
  },
  {
    slug: "lms",
    name: "Learning Management Systems",
    short: "LMS",
    category: "Technology",
    icon: "book",
    visual: "lms",
    summary: "Online learning platforms for institutions, training teams and course creators.",
    overview:
      "We set up and customise learning platforms that make it simple to publish courses, track progress, run assessments and keep learners engaged — on any device.",
    problems: [
      "Course content spread across drives and messaging apps",
      "No reliable way to track learner progress",
      "Assessments that are slow to run and mark",
    ],
    deliverables: [
      "LMS setup & branding",
      "Course structure",
      "Assessments & quizzes",
      "Progress tracking",
      "Certificates",
      "Live class integration",
      "Admin training",
      "Platform support",
    ],
    examples: [
      { industry: "Education", text: "Blended learning for colleges and schools." },
      { industry: "Enterprise", text: "Employee onboarding and compliance training." },
      { industry: "Healthcare", text: "Continuing education for clinical staff." },
    ],
    faqs: [
      { q: "Can it connect to our ERP or website?", a: "Yes, integration with existing systems is planned during discovery." },
      { q: "Can learners use it on mobile?", a: "The platforms we implement are responsive and work on phones and tablets." },
      { q: "Who manages the platform after launch?", a: "Your administrators, with our support available for updates and troubleshooting." },
    ],
  },
  {
    slug: "branding",
    name: "Creative Design & Branding",
    homeTitle: "Creative Design & Branding",
    short: "Branding",
    category: "Creative",
    icon: "palette",
    visual: "brand",
    summary: "Brand identities, interfaces and visual content that look consistent everywhere.",
    overview:
      "A clear brand makes every other effort work harder. We design identities, interfaces and content systems so your business looks and sounds like itself on every screen and surface.",
    problems: [
      "Inconsistent visuals across channels",
      "A brand that no longer matches the business",
      "Design work that takes too long to produce",
    ],
    deliverables: [
      "Brand identity",
      "Logo design",
      "UI/UX design",
      "Graphic design",
      "Social media creatives",
      "Video production",
      "Motion graphics",
      "Brochures & presentations",
    ],
    examples: [
      { industry: "Startups", text: "Launch identity with logo, palette and pitch deck." },
      { industry: "Retail", text: "Packaging and campaign visuals for a product line." },
      { industry: "NGOs", text: "Annual report and donor communication design." },
    ],
    faqs: [
      { q: "What do we receive at the end?", a: "Final files in the formats you need plus a brand guide explaining how to use them." },
      { q: "Can you refresh a brand without starting over?", a: "Yes. Often a careful refinement is more valuable than a complete change." },
      { q: "How many revisions are included?", a: "Revision rounds are defined in the proposal so expectations are clear." },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    homeTitle: "Digital Marketing & SEO",
    short: "Marketing",
    category: "Growth",
    icon: "megaphone",
    visual: "growth",
    summary: "Campaigns across search and social, measured against enquiries rather than impressions.",
    overview:
      "We plan, run and refine paid and organic campaigns with proper tracking in place, so you can see what was spent, what it produced and what to do next.",
    problems: [
      "Ad spend with no clear return",
      "Leads that are few or poorly qualified",
      "No reliable tracking of what works",
    ],
    deliverables: [
      "Google Ads",
      "Meta Ads",
      "Lead generation",
      "Landing page optimisation",
      "Conversion tracking",
      "Analytics setup",
      "Campaign creatives",
      "Monthly reporting",
    ],
    examples: [
      { industry: "Education", text: "Admission-season lead campaigns with CRM follow-up." },
      { industry: "Healthcare", text: "Local campaigns for specialities and health check-ups." },
      { industry: "E-commerce", text: "Catalogue and remarketing campaigns." },
    ],
    faqs: [
      { q: "Can you guarantee results?", a: "No honest agency can. We commit to clear goals, transparent reporting and steady optimisation." },
      { q: "What budget do we need?", a: "We recommend a starting budget after reviewing your market and goals." },
      { q: "Who owns the ad accounts?", a: "You do. Campaigns run in accounts owned by your organisation." },
    ],
  },
  {
    slug: "seo",
    name: "Search Engine Optimisation",
    short: "SEO",
    category: "Growth",
    icon: "search",
    visual: "search",
    summary: "Technical, on-page and local SEO that helps the right people find you.",
    overview:
      "SEO compounds over time. We fix the technical foundations, align pages with what people search for and build local visibility — then report on movement in plain language.",
    problems: [
      "Low visibility for important searches",
      "Technical issues holding pages back",
      "Traffic that does not convert",
    ],
    deliverables: [
      "SEO audit",
      "Technical SEO",
      "Keyword research",
      "On-page optimisation",
      "Local SEO",
      "Content planning",
      "Structured data",
      "Ranking reports",
    ],
    examples: [
      { industry: "Professional services", text: "Local visibility for firms and consultants." },
      { industry: "Hospitality", text: "Destination and property search presence." },
      { industry: "Retail", text: "Category and product page optimisation." },
    ],
    faqs: [
      { q: "How soon will we see change?", a: "SEO typically takes months, not days. We share early technical wins and track progress monthly." },
      { q: "Do you guarantee first-page rankings?", a: "No. Rankings depend on search engines and competition, and no one can promise them." },
      { q: "Is content writing included?", a: "It can be. We scope content support based on what the audit finds." },
    ],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    homeTitle: "Social Media Management",
    short: "Social media",
    category: "Growth",
    icon: "share",
    visual: "social",
    summary: "Strategy, content and community management that keep your brand active and consistent.",
    overview:
      "We plan the calendar, create the content, publish on schedule and respond to your community — so your channels stay active without pulling your team away from their work.",
    problems: [
      "Irregular posting and no content plan",
      "Content that does not reflect the brand",
      "No time to reply to comments and messages",
    ],
    deliverables: [
      "Social strategy",
      "Content planning",
      "Reels & short videos",
      "Platform management",
      "Copywriting",
      "Community management",
      "Monthly reporting",
    ],
    examples: [
      { industry: "Hospitality", text: "Seasonal content calendars for properties and restaurants." },
      { industry: "Education", text: "Campus life and achievement storytelling." },
      { industry: "Retail", text: "Product launches and offer campaigns." },
    ],
    faqs: [
      { q: "Which platforms do you manage?", a: "We recommend platforms based on where your audience actually is." },
      { q: "Do we approve content before posting?", a: "Yes. An approval step is built into the monthly calendar." },
      { q: "Do you shoot photos and video?", a: "Production can be included; it is scoped separately from management." },
    ],
  },
  {
    slug: "education-solutions",
    name: "Education & Institutional Solutions",
    short: "Education",
    category: "Technology",
    icon: "graduation",
    visual: "campus",
    summary: "Websites, ERP, LMS, portals and admission marketing for universities, colleges and schools.",
    overview:
      "Institutions need systems that serve students, faculty and administrators alike. We deliver the digital layer — from websites and portals to accreditation data support and admission campaigns.",
    problems: [
      "Disconnected admission, academic and fee records",
      "Accreditation data that is hard to assemble",
      "Admission enquiries lost between follow-ups",
    ],
    deliverables: [
      "Institutional websites",
      "ERP & LMS",
      "Admission portals",
      "Student portals",
      "Examination systems",
      "Accreditation data support",
      "NAAC-related digital support",
      "NIRF data organisation & reporting",
      "Admission marketing",
    ],
    examples: [
      { industry: "Universities", text: "Multi-department websites and connected portals." },
      { industry: "Colleges", text: "Admission portal with enquiry-to-enrolment tracking." },
      { industry: "Schools", text: "Parent communication and fee management." },
    ],
    faqs: [
      { q: "Can you guarantee an accreditation grade or ranking?", a: "No. We organise data and build supporting systems. Outcomes are decided solely by the accrediting and ranking bodies." },
      { q: "Do you work with existing ERP vendors?", a: "Yes. We can integrate with or work alongside the systems you already use." },
      { q: "Is student data kept secure?", a: "Access is role-based and data handling is agreed with the institution before work starts." },
    ],
    disclaimer:
      "We provide documentation, data organisation and digital support only. Accreditation and ranking outcomes are determined by the relevant bodies and cannot be guaranteed.",
  },
  {
    slug: "consulting-automation",
    name: "Consulting & Automation",
    homeTitle: "Consulting & Automation",
    short: "Consulting",
    category: "Advisory",
    icon: "workflow",
    visual: "flow",
    summary: "Clear technology decisions and automated processes that save time every day.",
    overview:
      "Before investing in technology, it helps to know what will really make a difference. We assess your processes and infrastructure, recommend a practical roadmap and automate the repetitive work.",
    problems: [
      "Uncertainty about which technology to invest in",
      "Repetitive manual tasks consuming staff time",
      "Systems that are slow, insecure or unreliable",
    ],
    deliverables: [
      "Digital transformation roadmap",
      "Business process automation",
      "IT consulting",
      "Cloud & hosting",
      "Infrastructure planning",
      "System integration",
      "Security & performance",
      "Ongoing technical support",
    ],
    examples: [
      { industry: "Enterprise", text: "Approval workflows moved from email to automated flows." },
      { industry: "Logistics", text: "Automatic status updates between systems and customers." },
      { industry: "NGOs", text: "Donor and programme data consolidated for reporting." },
    ],
    faqs: [
      { q: "Do we have to build with you after consulting?", a: "No. The roadmap is yours to use with any team." },
      { q: "What can be automated?", a: "Typically data entry, notifications, approvals, reporting and hand-offs between systems." },
      { q: "Do you provide ongoing support?", a: "Yes, support plans are available after implementation." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Six core categories shown on the homepage, in order. */
export const homeServices = [
  "software-solutions",
  "erp",
  "branding",
  "digital-marketing",
  "social-media-management",
  "consulting-automation",
].map((slug) => getService(slug)!);
