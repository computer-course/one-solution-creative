export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO date
  author?: string;
  cover?: string;
}

/** Publish real articles by adding them here (or connect a CMS). */
export const articles: Article[] = [];

export const insightTopics = [
  { icon: "code", title: "Software & Systems" },
  { icon: "palette", title: "Design & Branding" },
  { icon: "trending", title: "Marketing & Growth" },
  { icon: "workflow", title: "Automation" },
];
