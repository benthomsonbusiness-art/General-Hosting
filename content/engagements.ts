export type EngagementId = "workflow-audit" | "build-and-deploy" | "retained-operations";

export type Engagement = {
  id: EngagementId;
  name: string;
  shape: string;
  delivers: string;
  pricing: string;
  href: string;
};

/**
 * Confirmed fees live as numbers in content/offer.ts. This file names the stages.
 * Visitors do not see the status flag. Do not put a dollar amount in these strings.
 */
export const ENGAGEMENTS: { status: "proposed" | "confirmed"; stages: Engagement[] } = {
  status: "confirmed",
  stages: [
    {
      id: "workflow-audit",
      name: "Booking audit",
      shape: "1 to 2 weeks",
      delivers: "Promotion. We identify where the business could use help. You can walk away.",
      pricing: "Free",
      href: "/pricing",
    },
    {
      id: "build-and-deploy",
      name: "Setup",
      shape: "2 to 4 weeks",
      delivers: "We set it up in your tools and test it with your office.",
      pricing: "One setup fee",
      href: "/pricing",
    },
    {
      id: "retained-operations",
      name: "Ongoing care",
      shape: "Monthly",
      delivers: "We keep it running and make changes you ask for.",
      pricing: "Monthly",
      href: "/pricing",
    },
  ],
};
