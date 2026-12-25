import { createFileRoute } from "@tanstack/react-router";
import { AerythmSite } from "@/components/AerythmSite";

const title = "Aerythm – Know when you took it";
const description =
  "Aerythm helps teenagers with asthma, their parents and their doctors know when an inhaler was actually used. A Conrad Challenge 2026–27 entry from Singapore.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-inhaler-phone.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AerythmSite,
});
