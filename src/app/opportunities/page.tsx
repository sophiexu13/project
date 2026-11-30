import type { Metadata } from "next";
import { OpportunitiesHub } from "@/components/OpportunitiesHub";

export const metadata: Metadata = { title: "Opportunities" };

export default function OpportunitiesPage() {
  return <OpportunitiesHub />;
}
