import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

const values = [
  {
    title: "Quality first",
    detail: "Only tested, effective and reliable products leave our shelves.",
  },
  {
    title: "Safety always",
    detail: "Products are chosen to support safer places to work and perform.",
  },
  {
    title: "Consistency",
    detail: "The same quality, every order and every site.",
  },
  {
    title: "Integrity",
    detail: "Honest advice, fair pricing and dependable service.",
  },
  {
    title: "Customer focus",
    detail: "Solutions built around your site, not a one-size-fits-all box.",
  },
];

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About KlearKem | Clean • Clear • Confident" },
      {
        name: "description",
        content:
          "Learn about KlearKem, a proudly South African supplier of cleaning chemicals and industrial housekeeping solutions.",
      },
      { property: "og:title", content: "About KlearKem | Clean • Clear • Confident" },
      {
        property: "og:description",
        content:
          "Our promise is to help South African workplaces stay clean, safe and ready to perform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function AboutPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="page-container page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            About KlearKem
          </p>
          <h1 className="page-title">Clean • Clear • Confident</h1>
          <p className="page-description">
            A proudly South African supplier of cleaning chemicals and industrial
            housekeeping solutions.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-container split-band">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Our mission
            </p>
            <h2 className="section-title">Effective solutions. Safer workplaces.</h2>
          </div>
          <div className="intro-aside">
            <p>
              KlearKem provides effective, safe and affordable cleaning chemical
              solutions that protect people, equipment and the environment —
              while helping clients maintain high housekeeping standards.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad section-muted">
        <div className="page-container split-band">
          <div className="split-band-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Our vision
            </p>
            <h2 className="section-title">A trusted name in clean, safe workplaces.</h2>
            <p>
              We aim to support clean, safe and high-performing workplaces
              across South Africa’s industrial and mining sectors.
            </p>
          </div>
          <ul className="principle-list">
            <li>
              <Check size={18} aria-hidden="true" />
              <div>
                <strong>Protect people and equipment</strong>
                <span>Choose products and practices that support safer work.</span>
              </div>
            </li>
            <li>
              <Check size={18} aria-hidden="true" />
              <div>
                <strong>Support high housekeeping standards</strong>
                <span>Help teams keep work areas clean and ready to perform.</span>
              </div>
            </li>
            <li>
              <Check size={18} aria-hidden="true" />
              <div>
                <strong>Build around each site</strong>
                <span>Offer practical solutions for the needs of each workplace.</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section-pad section-ink">
        <div className="page-container">
          <div className="section-heading">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Our values
            </p>
            <h2 className="section-title">The standard behind every supply.</h2>
          </div>
          <ol className="values-list">
            {values.map((value, index) => (
              <li className="value-item" key={value.title}>
                <span className="value-number">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="promise-band">
        <div className="page-container promise-content">
          <div>
            <h2>We help you build a safer environment to perform in.</h2>
            <p>Explore cleaning chemicals and site support for your workplace.</p>
          </div>
          <Link to="/solutions" className="button button-dark">
            View solutions <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}