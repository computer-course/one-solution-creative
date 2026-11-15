import Link from "next/link";
import { IndustryCard, LeadershipProfile } from "@/components/Cards";
import { HomeScene } from "@/components/HomeScene";
import { Icon } from "@/components/Icon";
import { Mockup } from "@/components/Mockup";
import { ScrollFx } from "@/components/ScrollFx";
import { reasons } from "@/data/company";
import { industries } from "@/data/industries";
import { featuredProjects } from "@/data/projects";
import { homeServices, workflow } from "@/data/services";
import { leadersAt } from "@/data/teams";

const ticker = ["Software", "ERP & LMS", "Branding", "UI/UX", "SEO", "Digital Marketing", "Social Media", "Automation", "Consulting"];

function Heading({ eyebrow, title, text, href, label }: { eyebrow: string; title: React.ReactNode; text?: string; href?: string; label?: string }) {
  return (
    <div className="h-heading" data-fx="title">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {href && <Link href={href} className="link-arrow">{label} <Icon name="arrow" size={16} /></Link>}
    </div>
  );
}

export default function HomePage() {
  const leaders = [...leadersAt("founder"), ...leadersAt("co-founder"), ...leadersAt("patron"), ...leadersAt("co-director")].slice(0, 4);
  const work = featuredProjects();
  return (
    <div className="home">
      <HomeScene />
      <ScrollFx />

      {/* A — Hero */}
      <section className="h-hero" data-scene="0">
        <div className="container">
          <div className="h-hero-copy">
            <p className="eyebrow">One Partner. Every Digital Possibility.</p>
            <h1>Your Digital Vision.<br /><em>Built to Move</em><br />Business Forward.</h1>
            <p className="lead">
              From custom software and intelligent business systems to compelling digital experiences and growth
              marketing, we help organizations turn ambitious ideas into practical results.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-primary btn-lg">Discuss Your Project <Icon name="arrow" size={18} /></Link>
              <Link href="/services" className="btn btn-secondary btn-lg">Explore Our Services</Link>
            </div>
          </div>
        </div>
        <a href="#services" className="scroll-cue" aria-label="Scroll to services"><span /></a>
      </section>

      {/* B — Capabilities ticker */}
      <div className="ticker" role="img" aria-label="Software, ERP and LMS, branding, UI/UX, SEO, digital marketing, social media, automation and consulting">
        <div className="ticker-track" aria-hidden="true">
          {[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      {/* C — Services: stacked cards */}
      <section className="section h-section" id="services" data-scene="1">
        <div className="container">
          <Heading eyebrow="Services" title={<>Everything digital.<br />One coordinated team.</>} href="/services" label="All services" />
          <div className="stack-cards">
            {homeServices.map((s, i) => (
              <article className="stack-card" key={s.slug} style={{ ["--i" as string]: i }}>
                <div className="stack-copy">
                  <span className="stack-num">{String(i + 1).padStart(2, "0")}<i>/ 06</i></span>
                  <h3>{s.homeTitle}</h3>
                  <p>{s.summary}</p>
                  <div className="chips">{s.deliverables.slice(0, 4).map((d) => <span className="chip" key={d}>{d}</span>)}</div>
                  <Link href={`/services/${s.slug}`} className="btn btn-secondary">Explore <Icon name="arrow" size={18} /></Link>
                </div>
                <Mockup kind={s.visual} label={`${s.name} illustration`} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D — Industries */}
      <section className="section h-section" data-scene="2">
        <div className="container">
          <Heading eyebrow="Industries" title={<>Built for many kinds<br />of organizations.</>} href="/industries" label="Explore industries" />
          <div className="grid grid-3">
            {industries.map((ind, i) => (
              <div key={ind.slug} data-fx="tilt" data-fx-delay={i % 3}><IndustryCard industry={ind} /></div>
            ))}
          </div>
        </div>
      </section>

      {/* E — Featured work: horizontal gallery */}
      <section className="hscroll" data-scene="3" aria-label="Featured work">
        <div className="hscroll-pin">
          <div className="container">
            <Heading eyebrow="Our work" title="Selected concepts." text="Illustrative concept projects. Client case studies appear here with permission." href="/work" label="View all work" />
          </div>
          <div className="hscroll-track">
            {work.map((p, i) => (
              <Link href="/work" className="work-slide" key={p.slug}>
                <div className="project-visual">
                  <Mockup kind={p.visual} label={`${p.title} preview`} />
                  {p.concept && <span className="badge">Concept</span>}
                </div>
                <div className="work-meta">
                  <span className="stack-num">{String(i + 1).padStart(2, "0")}</span>
                  <div><p className="eyebrow">{p.industry}</p><h3>{p.title}</h3></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F — Why us */}
      <section className="section h-section" data-scene="4">
        <div className="container">
          <Heading eyebrow="Why work with us" title={<>One team accountable<br />for the whole picture.</>} />
          <div className="grid grid-3 why-grid">
            {reasons.map((r, i) => (
              <div className="feature" key={r.title} data-fx="tilt" data-fx-delay={i % 3}>
                <span className="icon-chip"><Icon name={r.icon} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G — Process */}
      <section className="section h-section" data-scene="4">
        <div className="container">
          <Heading eyebrow="How we work" title="Discover. Plan. Build. Improve." />
          <ol className="flow" data-progress>
            {workflow.map((s, i) => (
              <li key={s.step} style={{ ["--n" as string]: i }}>
                <span className="step-dot"><Icon name={s.icon} size={22} /></span>
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.step}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* H — Leadership preview */}
      {leaders.length > 0 && (
        <section className="section h-section">
          <div className="container leader-preview" data-count={leaders.length}>
            <div data-fx="title">
              <p className="eyebrow">Leadership</p>
              <h2 className="h-title">Guided by people who care about the outcome.</h2>
              <div className="btn-row">
                <Link href="/leadership" className="btn btn-secondary">Meet Our Leadership <Icon name="arrow" size={18} /></Link>
              </div>
            </div>
            <div className="leader-pair" data-count={leaders.length}>
              {leaders.map((p, i) => <div key={p.id} data-fx="tilt" data-fx-delay={i}><LeadershipProfile person={p} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* I — Final CTA */}
      <section className="h-hero h-final" data-scene="5">
        <div className="container">
          <div className="h-hero-copy" data-fx="title">
            <p className="eyebrow">Start a project</p>
            <h2 className="h-display">Let&apos;s Build<br />Something<br /><em>That Matters.</em></h2>
            <p className="lead">Tell us about your goals. We will reply with clear next steps.</p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-primary btn-lg">Start a Conversation <Icon name="arrow" size={18} /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
