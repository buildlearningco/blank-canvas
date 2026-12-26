import { createFileRoute } from "@tanstack/react-router";
import { AerythmSite } from "@/components/AerythmSite";

const title = "Aerythm – Know when you took it";
const description =
  "Aerythm keeps the time of each inhaler use. The app and sticker are in use today, and a cap that senses the press is in development. A Conrad Challenge 2026–27 entry from Singapore.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/share.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AerythmSite,
});
