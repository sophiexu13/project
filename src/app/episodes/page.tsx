import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { episodePage } from "@/content/episodePage";

export const metadata: Metadata = { title: "Episodes" };

export default function EpisodesPage() {
  return (
    <main id="main" className="page page-wide">
      <PageHeader title={episodePage.title} subtitle={episodePage.subtitle} />
      <section className="episodes-note card rise rise-2">
        <p className="eyebrow">{episodePage.label}</p>
        <h2>{episodePage.heading}</h2>
        <p>{episodePage.description}</p>
        <div className="home-actions">
          <Link href="/share-your-story" className="btn btn-primary">{episodePage.buttonText}</Link>
        </div>
      </section>
      <p className="episode-edit-link">
        <a href="https://github.com/sophiexu13/project/edit/main/src/content/episodePage.ts" target="_blank" rel="noopener noreferrer">
          Edit page text
        </a>
      </p>
    </main>
  );
}
