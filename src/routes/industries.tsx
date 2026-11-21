import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Factory,
  Hotel,
  Landmark,
  School,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

const sectors: Array<{ title: string; detail: string; icon: LucideIcon }> = [
  {
    title: "Mines & mining contractors",
    detail: "Heavy-duty cleaning and housekeeping for demanding site conditions.",
    icon: Factory,
  },
  {
    title: "Industrial plants & factories",
    detail: "Cleaning support for production spaces, equipment and shared facilities.",
    icon: Building2,
  },
  {
    title: "Warehouses & workshops",
    detail: "Products for floors, work areas, equipment and everyday housekeeping.",
    icon: Warehouse,
  },
  {
    title: "Offices, schools & hospitals",
    detail: "Cleaning and hygiene essentials for busy public and professional spaces.",
    icon: School,
  },
  {
    title: "Hospitality, retail & commercial",
    detail: "Cleaning products for customer-facing environments and back-of-house areas.",
    icon: Hotel,
  },
  {
    title: "Municipal & government facilities",
    detail: "Broad housekeeping and sanitation needs across public facilities.",
    icon: Landmark,
  },
];

export const Route = createFileRoute("/industries")({
  component: IndustriesPage,
  head: () => ({
    meta: [
      { title: "Industries Served | KlearKem" },
      {
        name: "description",
        content:
          "KlearKem supplies cleaning chemicals and housekeeping support for South African mines, factories, warehouses, schools, hospitals, hospitality and public facilities.",
      },
      { property: "og:title", content: "Industries Served | KlearKem" },
      {
        property: "og:description",
        content:
          "Site-specific cleaning chemical solutions for industrial, mining, commercial and public environments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function IndustriesPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="page-container page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Who we serve
          </p>
          <h1 className="page-title">Clean, safe workplaces across sectors.</h1>
          <p className="page-description">
            KlearKem supports the housekeeping needs of South African workplaces,
            from mines and factories to schools and commercial buildings.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-container">
          <div className="section-heading">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Your site, your needs
            </p>
            <h2 className="section-title">Housekeeping that fits the work.</h2>
            <p className="section-description">
              Our range covers daily cleaning, hygiene and heavy-duty care, with
              guidance to help teams choose what fits their environment.
            </p>
          </div>
          <ul className="industry-list">
            {sectors.map((sector) => {
              const Icon = sector.icon;
              return (
                <li className="industry-card" key={sector.title}>
                  <span className="category-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{sector.title}</h3>
                    <p>{sector.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section-pad section-ink">
        <div className="page-container split-band">
          <div className="split-band-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Site-specific support
            </p>
            <h2 className="section-title">A partner for your housekeeping standards.</h2>
            <p>
              From choosing products to staff training and SDS documentation,
              KlearKem helps teams build a safer environment to perform in.
            </p>
          </div>
          <div>
            <p className="section-description">
              Whether your priority is daily housekeeping, heavy-duty degreasing
              or sanitation, the KlearKem range brings essential cleaning
              categories together in one place.
            </p>
            <Link to="/solutions" className="text-link">
              Explore cleaning solutions <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}