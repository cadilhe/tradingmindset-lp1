import { createFileRoute } from "@tanstack/react-router";
import { LandingV2 } from "@/components/lp2/LandingV2";

const TITLE = "Trading Mindset PRO (V2) — Você não perde pro gráfico, perde pra sua mente";
const DESCRIPTION =
  "Você não perde pro gráfico. Você perde para a sua própria mente. Tarot Trader, frequências binaurais, S.O.S Anti-Tilt e 20 estratégias operacionais.";

export const Route = createFileRoute("/v2")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingV2,
});
