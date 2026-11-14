import { CTASection, PageHero } from "@/components/Basics";
import { Icon } from "@/components/Icon";
import { WorkGrid } from "@/components/WorkGrid";
import { projects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work",
  description: "Websites, software, branding, marketing and social media projects from One Solution Creative.",
  path: "/work",
});

export default function WorkPage() {
  const hasConcepts = projects.some((p) => p.concept);
  return (
    <>
      <PageHero crumbs={[{ label: "Our Work" }]} eyebrow="Our work" title="Ideas, made practical." text="A look at the kind of work we do across websites, software, branding and marketing." />
      <section className="section">
        <div className="container">
          {hasConcepts && (
            <div className="notice" style={{ marginBottom: 32 }}>
              <Icon name="shield" />
              <p>Projects labelled <strong>Concept</strong> are illustrative samples created to show our approach. They are not client work. Client case studies are published only with permission.</p>
            </div>
          )}
          <WorkGrid projects={projects} />
        </div>
      </section>
      <CTASection title="Your project could be next." label="Start a Conversation" />
    </>
  );
}
