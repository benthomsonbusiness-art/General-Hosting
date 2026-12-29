import Link from "next/link";
import { BrandMark, BrandWordmark } from "@/components/brand/BrandMark";
import { FOOTER, LEGAL_LINKS, TRADEMARK_NOTE } from "@/content/site-nav";
import { SITE_LOCALITY } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="site-footer" tabIndex={-1} data-surface="dark" className="big-footer">
      <div className="wrap">
        <div className="big-footer-top">
          <Link href="/" className="big-brand" aria-label="Temporant home">
            <BrandMark className="big-mark" />
            <BrandWordmark />
          </Link>
          <nav aria-label="Footer">
            {[...FOOTER, ...LEGAL_LINKS].map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p>© 2026 Temporant, {SITE_LOCALITY}</p>
        <p>{TRADEMARK_NOTE}</p>
      </div>
    </footer>
  );
}
