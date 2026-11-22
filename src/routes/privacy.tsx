import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "./privacidade";

const TITLE = "Privacy Policy — Trading Mindset & Discipline Companion";
const DESCRIPTION =
  "Official Privacy Policy for Trading Mindset & Discipline Companion (Trader PRO). Learn how we handle your data with privacy by design under LGPD & GDPR.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: PrivacyPage,
});
