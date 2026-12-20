import Link from "next/link";
import { ROUTES } from "@/lib/routes";

/** Call to action at the bottom of Home, Work and About. */
export default function Cta() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="cta">
          <h2 className="h1">Hiring a Senior or Technical Product Manager?</h2>
          <p className="summary">
            I&apos;m open to Senior Product Manager and Technical Product Manager roles in B2B SaaS,
            fintech, AgriTech, health tech, e-commerce and consumer products, remote or with travel.
            I reply within two working days.
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href={ROUTES.contact.path}>
              Get in touch
            </Link>
            <Link className="btn btn-secondary" href={ROUTES.cv.path}>
              Download CV
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
