import { CallCheck } from "@/components/bigtype/CallCheck";
import { CONTACT } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: CONTACT.metaDescription,
  path: "/contact",
});

export default function ContactPage() {
  return <CallCheck as="h1" />;
}
