import { createFileRoute } from "@tanstack/react-router";
import { GiftCollection } from "@/components/rewards/GiftCollection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Keepsake Drawer — PROJECT 365" },
      { name: "description", content: "Discover one-of-a-kind keepsakes for your little living world." },
      { property: "og:title", content: "The Keepsake Drawer — PROJECT 365" },
      { property: "og:description", content: "A small thank-you for every small step." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <GiftCollection />;
}
