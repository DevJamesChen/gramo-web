import type { Metadata } from "next";

import { FeedClient } from "@/components/feed/feed-client";

export const metadata: Metadata = {
  title: "Community · Gramo",
  description: "See what your friends are hitting and cheer them on.",
};

export default function FeedPage() {
  return <FeedClient />;
}
