import Link from "next/link";
import { BrandMark, BrandWordmark } from "@/components/brand/BrandMark";
import { NAV } from "@/content/site-nav";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

/** Three links and one button, so phones get the same bar without a menu to open. */
export function SiteHeader() {
  return (
    <header data-surface="dark" className="big-header">
      <div className="wrap">
        <Link href="/" className="big-brand" aria-label="Temporant home">
          <BrandMark className="big-mark" />
          <BrandWordmark />
        </Link>
        <nav aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} data-phone={item.href === "/pricing" || undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={CTA_HREF} className="big-header-cta" aria-label={CTA_LABEL}>
          <span className="big-wide">{CTA_LABEL}</span>
          <span className="big-narrow">Free call check</span>
        </Link>
      </div>
    </header>
  );
}
