import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import LocalTime from "@/components/LocalTime";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hiring for a Senior Product Manager or Technical Product Manager role? Email is fastest. I reply within two working days.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact",
    description:
      "Hiring for a Senior Product Manager or Technical Product Manager role? Email is fastest. I reply within two working days.",
    url: "/contact",
    images: [shareImage()],
  },
  twitter: { card: "summary_large_image", images: [shareImage()] },
};

export default function Page() {
  return (
    <div className="page" data-page="contact">
      <section>
        <div className="wrap">
          <div className="contact-row">
            <div style={{ display: "grid", gap: "20px", minWidth: "0" }}>
              <p className="eyebrow">Contact</p>
              <h1 className="d-l">Let's talk.</h1>
              <p className="lede">
                Hiring for a Senior Product Manager or Technical Product Manager role? Email is
                fastest. I reply within two working days.
              </p>
              <div style={{ marginTop: "12px" }}>
                <div className="channel">
                  <span className="meta">Email</span>
                  <span className="val" id="emailVal">
                    emmanueladedeji67@gmail.com
                  </span>
                  <CopyEmail value="emmanueladedeji67@gmail.com" />
                </div>
                <div className="channel">
                  <span className="meta">LinkedIn</span>
                  <span className="val">linkedin.com/in/emmanuel-adedeji67</span>
                  <a
                    className="btn-link"
                    href="https://www.linkedin.com/in/emmanuel-adedeji67"
                    target="_blank"
                    rel="noopener"
                  >
                    Open
                  </a>
                </div>
                <div className="channel">
                  <span className="meta">GitHub</span>
                  <span className="val">github.com/Emmalex17</span>
                  <a
                    className="btn-link"
                    href="https://github.com/Emmalex17"
                    target="_blank"
                    rel="noopener"
                  >
                    Open
                  </a>
                </div>
                <div className="channel">
                  <span className="meta">Based in</span>
                  <span className="val">Abuja, Nigeria · open to remote work and travel</span>
                </div>
                <div className="channel">
                  <span className="meta">Local time</span>
                  <LocalTime className="val" />
                </div>
                <div className="channel" style={{ borderBottom: "1px solid var(--rule)" }}>
                  <span className="meta">Working hours</span>
                  <span className="val">
                    Agreed with each team. I&apos;m used to overlapping with colleagues in other
                    time zones.
                  </span>
                </div>
              </div>
            </div>
            <div className="booking">
              <p className="meta">CV</p>
              <h2 className="h2">Two versions, same facts</h2>
              <p className="summary">
                One for Senior Product Manager roles, one for Technical Product Manager roles.
              </p>
              <Link className="btn btn-primary" style={{ justifySelf: "start" }} href={href("cv")}>
                Go to CV downloads
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
