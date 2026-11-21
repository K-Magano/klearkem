import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardCheck,
  Droplets,
  Factory,
  Hand,
  Package,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const solutions: Array<{
  title: string;
  description: string;
  items: string;
  icon: LucideIcon;
}> = [
  {
    title: "Industrial cleaning chemicals",
    description: "Everyday and specialist cleaning for industrial environments.",
    items: "Degreasers, floor cleaners, multipurpose cleaners, descalers and solvents",
    icon: Droplets,
  },
  {
    title: "Mining & heavy-duty",
    description: "Robust housekeeping support for demanding sites and equipment.",
    items: "Heavy-duty degreasers, dust suppression aids, equipment wash and workshop cleaners",
    icon: Factory,
  },
  {
    title: "Housekeeping & janitorial",
    description: "Core supplies for the daily upkeep of shared workspaces.",
    items: "Dishwashing liquids, laundry detergents, hand soaps, air fresheners, bleach and pine gel",
    icon: Package,
  },
  {
    title: "Sanitation & hygiene",
    description: "Cleaning and hygiene products for high-traffic spaces.",
    items: "Disinfectants, sanitisers, toilet cleaners, hand sanitisers and odour control",
    icon: ShieldCheck,
  },
  {
    title: "Specialised care",
    description: "Targeted products for kitchens, ablutions, vehicles and finishes.",
    items: "Kitchen degreasers, ablution cleaners, vehicle wash and stainless steel care",
    icon: Sparkles,
  },
  {
    title: "Housekeeping services support",
    description: "Practical guidance to help your team use products correctly.",
    items: "Chemical supply programmes, dilution guidance, staff training and SDS documentation",
    icon: ClipboardCheck,
  },
];

export const Route = createFileRoute("/solutions")({
  component: SolutionsPage,
  head: () => ({
    meta: [
      { title: "Cleaning Chemical Solutions | KlearKem" },
      {
        name: "description",
        content:
          "Explore industrial, mining, housekeeping, sanitation and specialist cleaning products and site support from KlearKem.",
      },
      { property: "og:title", content: "Cleaning Chemical Solutions | KlearKem" },
      {
        property: "og:description",
        content:
          "A broad cleaning range for commercial, industrial and mining environments, with practical housekeeping support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function SolutionsPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="page-container page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Cleaning solutions
          </p>
          <h1 className="page-title">One supplier. A cleaner way to work.</h1>
          <p className="page-description">
            Explore cleaning chemicals and housekeeping support for daily upkeep,
            deep cleaning and heavy-duty site needs.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-container">
          <div className="section-heading">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              The KlearKem range
            </p>
            <h2 className="section-title">Solutions for the whole site.</h2>
            <p className="section-description">
              From floor care to dilution guidance, our range supports the
              people and places that keep your operation moving.
            </p>
          </div>
          <div className="category-grid wide">
            {solutions.map((item) => {
              const Icon = item.icon;
              return (
                <article className="category-card" key={item.title}>
                  <span className="category-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p>{item.items}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad section-muted">
        <div className="page-container split-band">
          <div className="split-band-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              More than supply
            </p>
            <h2 className="section-title">Support that starts with your site.</h2>
            <p>
              Different workspaces need different approaches. KlearKem can help
              with product selection, dilution guidance, staff training and SDS
              documentation.
            </p>
          </div>
          <ul className="principle-list">
            <li>
              <Wrench size={18} aria-hidden="true" />
              <div>
                <strong>Practical product guidance</strong>
                <span>Choose products suited to your housekeeping needs.</span>
              </div>
            </li>
            <li>
              <Hand size={18} aria-hidden="true" />
              <div>
                <strong>Use and dilution support</strong>
                <span>Help staff understand correct product use and handling.</span>
              </div>
            </li>
            <li>
              <ClipboardCheck size={18} aria-hidden="true" />
              <div>
                <strong>Site-ready documentation</strong>
                <span>SDS documentation to support your housekeeping programme.</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="promise-band">
        <div className="page-container promise-content">
          <div>
            <h2>Built around your site, not a one-size-fits-all box.</h2>
            <p>Explore the sectors KlearKem supports across South Africa.</p>
          </div>
          <Link to="/industries" className="button button-dark">
            Industries served <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}