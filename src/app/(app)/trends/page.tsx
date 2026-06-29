import type { Metadata } from "next";

import { TrendsClient } from "@/components/progress/trends-client";

export const metadata: Metadata = {
  title: "Trends · Gramo",
  description: "Your protein intake over the last 7, 14, and 30 days.",
};

export default function TrendsPage() {
  return <TrendsClient />;
}
