import { LegalFrame, LegalSection } from "@/components/layout/LegalFrame";
import { offer } from "@/content/offer";
import { pageMetadata } from "@/lib/seo";

const title = "Privacy";
const description =
  "Privacy notice for Temporant: the contact page opens an email to inquiries@temporant.com, and how to ask about a message you sent.";

export const metadata = pageMetadata({ title, description, path: "/privacy", noindex: true });

export default function PrivacyPage() {
  return (
    <LegalFrame
      path="/privacy"
      other={{ href: "/terms", label: "Terms" }}
      title="Privacy"
      lede="Effective November 2026. This notice explains what information Temporant collects on temporant.com, how it is used, and how to contact us about your data."
    >
      <LegalSection heading="Information this site collects">
        <p>
          The contact page opens an email to {offer.inquiryEmail} in your mail program. The message
          you write is delivered by that program to {offer.inquiryEmail}. The site does not receive
          it through a form. Cloudflare processes ordinary request data, such as browser headers and
          pages visited, to serve and protect the site.
        </p>
      </LegalSection>
      <LegalSection heading="How it is used">
        <p>
          Email sent to {offer.inquiryEmail} is read so Temporant can reply. Temporant does not sell
          or rent visitor information.
        </p>
      </LegalSection>
      <LegalSection heading="Who receives it">
        <p>Your mail program delivers the message to {offer.inquiryEmail}.</p>
      </LegalSection>
      <LegalSection heading="How long it is kept">
        <p>
          Messages at that address are kept long enough to reply, and removed sooner when you ask.
        </p>
      </LegalSection>
      <LegalSection heading="Requests">
        <p>
          To ask about a message you sent, email {offer.inquiryEmail} from the same address.
        </p>
      </LegalSection>
    </LegalFrame>
  );
}
