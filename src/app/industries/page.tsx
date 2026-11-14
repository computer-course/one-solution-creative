import { CTASection, PageHero } from "@/components/Basics";
import { IndustryCard } from "@/components/Cards";
import { Icon } from "@/components/Icon";
import { industries } from "@/data/industries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries",
  description: "Digital solutions for business, education, healthcare, retail, startups, manufacturing, hospitality, NGOs and professional services.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Industries" }]} eyebrow="Industries" title="Different sectors. The same standard of work." text="We adapt our services to the realities of each industry — its users, its regulations and its pace.">
        <div className="chips">
          {industries.map((i) => <a key={i.slug} href={`#${i.slug}`} className="chip"><Icon name={i.icon} size={14} />&nbsp;{i.name}</a>)}
        </div>
      </PageHero>
      <section className="section">
        <div className="container grid grid-2">
          {industries.map((i) => <div key={i.slug} data-reveal><IndustryCard industry={i} detailed /></div>)}
        </div>
      </section>
      <CTASection title="Don't see your industry?" text="Our process starts with understanding your business, whatever the sector." label="Tell Us About It" />
    </>
  );
}
