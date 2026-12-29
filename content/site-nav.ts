export type NavLink = { label: string; href: string };

/** Single source for the header and the footer. */
export const NAV: NavLink[] = [
  { label: "How it works", href: "/#how" },
  { label: "Price", href: "/pricing" },
  { label: "Questions", href: "/#questions" },
];

export const FOOTER: NavLink[] = [{ label: "Home", href: "/" }, ...NAV, { label: "Contact", href: "/contact" }];

export const LEGAL_LINKS: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

/** Printed under the copyright line. Product names appear on the site only as example integrations. */
export const TRADEMARK_NOTE =
  "Product names and logos on this site belong to their owners and show example integrations only. Temporant is not affiliated with, sponsored by or endorsed by them.";
