import { createFileRoute } from "@tanstack/react-router";
import { LandingV1 } from "@/components/lp1/LandingV1";

const TITLE = "Trading Mindset PRO (V1) — Você não perde pro gráfico, perde pra sua mente";
const DESCRIPTION =
  "Você não perde pro gráfico. Você perde para a sua própria mente. Copiloto comportamental e blindagem psicológica para traders.";

export const Route = createFileRoute("/v1")({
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
  component: LandingV1,
});
