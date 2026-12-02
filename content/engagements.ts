export type EngagementId = "workflow-audit" | "build-and-deploy" | "retained-operations";

export type Engagement = {
  id: EngagementId;
  name: string;
  shape: string;
  delivers: string;
  pricing: string;
  href: string;
};

export const WORKFLOW_START_PRICE = "$1,500";
export const MONTHLY_MAINTENANCE_PRICE = "$100";

export const ENGAGEMENTS: { status: "proposed" | "confirmed"; stages: Engagement[] } = {
  status: "confirmed",
  stages: [
    {
      id: "workflow-audit",
      name: "Free booking audit",
      shape: "Start here",
      delivers: "We review where bookings slip and recommend the first workflow to set up.",
      pricing: "Free",
      href: "/how-it-works",
    },
    {
      id: "build-and-deploy",
      name: "Setup",
      shape: "2 to 4 weeks",
      delivers: "We set it up in your tools and test it with your office.",
      pricing: "From " + WORKFLOW_START_PRICE + " for a small workflow",
      href: "/how-it-works",
    },
    {
      id: "retained-operations",
      name: "Ongoing care",
      shape: "Monthly",
      delivers: "Maintenance and routine changes.",
      pricing: MONTHLY_MAINTENANCE_PRICE + "/month",
      href: "/how-it-works",
    },
  ],
};
