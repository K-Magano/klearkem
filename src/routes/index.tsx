import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  Droplets,
  Factory,
  Mail,
  Package,
  ShieldCheck,
  Sparkles,
  Truck,
  type LucideIcon,
} from "lucide-react";

const featuredSolutions: Array<{
  title: string;
  detail: string;
  icon: LucideIcon;
}> = [
  {
    title: "Industrial cleaning",
    detail: "Degreasers, floor cleaners, descalers and solvents for demanding workspaces.",
    icon: Droplets,
  },
  {
    title: "Mining & heavy-duty",
    detail: "Heavy-duty degreasing, equipment wash, dust suppression and workshop care.",
    icon: Factory,
  },
  {
    title: "Sanitation & hygiene",
    detail: "Disinfectants, sanitisers, toilet care and odour control for shared spaces.",
    icon: ShieldCheck,
  },
  {
    title: "Housekeeping support",
    detail: "Supply programmes, dilution guidance, staff training and SDS documentation.",
    icon: ClipboardCheck,
  },
];

const reasons = [
  {
    title: "Quality first",
    detail: "Products selected for performance, safety and value.",
    icon: ShieldCheck,
  },
  {
    title: "A wide range",
    detail: "One supplier for almost all your cleaning chemical needs.",
    icon: Package,
  },
  {
    title: "Reliable supply",
    detail: "Consistent stock and on-time delivery for your operations.",
    icon: Truck,
  },
  {
    title: "Expert support",
    detail: "Guidance on correct use, storage and housekeeping best practice.",
    icon: Sparkles,
  },
];

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "KlearKem | Industrial Cleaning Chemicals in South Africa" },
      {
        name: "description",
        content:
          "Cleaning chemicals and industrial housekeeping solutions for commercial, industrial and mining workplaces across South Africa.",
      },
      { property: "og:title", content: "KlearKem | Industrial Cleaning Chemicals" },
      {
        property: "og:description",
        content:
          "Clean, clear, confident workplaces with cleaning chemicals and site support from KlearKem.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function HomePage() {
  return (
    <main id="main-content">
      <section className="home-hero">
        <div className="page-container home-hero-content">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              South African cleaning chemicals &amp; site support
            </p>
            <h1 className="hero-title">Industrial cleaning for a safer, better-run workplace.</h1>
            <p className="hero-description">
              From daily housekeeping to heavy-duty degreasing, KlearKem helps
              commercial, industrial and mining teams keep their workplaces clean,
              compliant and ready to perform.
            </p>
            <div className="button-row">
              <Link to="/solutions" className="button button-primary">
                Explore solutions <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              {/* <a
                href="mailto:info@klearkem.co.za?subject=Quote%20enquiry%20for%20KlearKem"
                className="button button-secondary"
              >
                Request a quote <Mail size={17} aria-hidden="true" />
              </a> */}
            </div>
          </div>
        </div>
      </section>

      <div className="proof-strip" aria-label="KlearKem service commitments">
        <div className="proof-item">
          <ShieldCheck size={18} aria-hidden="true" />
          Quality-focused product selection
        </div>
        <div className="proof-item">
          <Building2 size={18} aria-hidden="true" />
          Solutions built around your site
        </div>
        <div className="proof-item">
          <Truck size={18} aria-hidden="true" />
          Consistent, dependable supply
        </div>
      </div>

      <section className="section-pad">
        <div className="page-container intro-grid">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Clean • Clear • Confident
            </p>
            <h2 className="section-title">A cleaner standard for demanding sites.</h2>
          </div>
          <div className="intro-aside">
            <p>
              Clean is more than appearance. It helps protect people, equipment
              and the way work gets done. KlearKem supplies effective cleaning
              chemicals and practical housekeeping support for the realities of
              commercial, industrial and mining environments.
            </p>
            <Link to="/about" className="text-link">
              The KlearKem promise <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad section-muted">
        <div className="page-container">
          <div className="section-heading">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              What we supply
            </p>
            <h2 className="section-title">The right chemistry for the work.</h2>
            <p className="section-description">
              A broad cleaning range, backed by guidance that helps teams use it
              with confidence.
            </p>
          </div>
          <div className="category-grid wide">
            {featuredSolutions.map((item) => {
              const Icon = item.icon;
              return (
                <article className="category-card" key={item.title}>
                  <span className="category-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              );
            })}
          </div>
          <Link to="/solutions" className="text-link">
            See all solutions <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-pad section-ink">
        <div className="page-container">
          <div className="section-heading">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Why KlearKem
            </p>
            <h2 className="section-title">A dependable partner for better housekeeping.</h2>
            <p className="section-description">
              Practical products and support, with quality, safety and consistency
              at the centre of every order.
            </p>
          </div>
          <div className="category-grid wide">
            {reasons.map((item) => {
              const Icon = item.icon;
              return (
                <article className="category-card" key={item.title}>
                  <span className="category-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              );
            })}
          </div>
          <Link to="/industries" className="text-link">
            See who we serve <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="promise-band">
        <div className="page-container promise-content">
          <div>
            <h2>Clean means safe. Clear means compliant.</h2>
            <p>
              We don’t just supply chemicals. We help you build a safer environment
              for your team to perform at its best.
            </p>
          </div>
          <Link to="/solutions" className="button button-dark">
            Find your solution <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}