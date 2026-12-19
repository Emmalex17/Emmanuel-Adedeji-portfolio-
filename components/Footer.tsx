import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="meta">© 2026 Emmanuel Adedeji · Abuja, Nigeria</p>
        <nav aria-label="Elsewhere">
          <a href="https://www.linkedin.com/in/emmanuel-adedeji67" target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href="https://github.com/Emmalex17" target="_blank" rel="noopener">
            GitHub
          </a>
          <Link href={ROUTES.contact.path}>Email</Link>
        </nav>
      </div>
    </footer>
  );
}
