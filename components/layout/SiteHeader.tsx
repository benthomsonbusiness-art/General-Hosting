import Link from "next/link";
import { BrandMark, BrandWordmark } from "@/components/brand/BrandMark";
import { NAV } from "@/content/site-nav";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

/** Three links and one button, so phones get the same bar without a menu to open. */
export function SiteHeader() {
  return (
    <header data-surface="dark" className="hc-header">
      <div className="wrap">
        <Link href="/" className="hc-brand" aria-label="Temporant home">
          <BrandMark tone="light" className="hc-mark" />
          <BrandWordmark />
        </Link>
        <nav aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} data-phone={item.href === "/pricing" || undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={CTA_HREF} className="hc-header-cta">
          {CTA_LABEL}
        </Link>
      </div>
    </header>
  );
}
