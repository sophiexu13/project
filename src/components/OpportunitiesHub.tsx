"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";

const groups = [
  {
    name: "Mental Health & Advocacy",
    intro: "Find ways to learn, speak up, and support mental health at school.",
  },
  {
    name: "Leadership & Community Impact",
    intro: "Have an idea for your community? These programs can help you get started.",
  },
  {
    name: "Girls’ Empowerment & Mentorship",
    intro: "Write, build, and learn alongside mentors and other girls.",
  },
  {
    name: "Research & Creative Opportunities",
    intro: "Curious about the brain or telling stories on screen? Start here.",
  },
] as const;

type GroupName = (typeof groups)[number]["name"];
type Opportunity = {
  name: string;
  category: GroupName;
  description: string;
  eligibility?: string;
  href: string;
};

const opportunities: Opportunity[] = [
  {
    name: "Active Minds Mental Health Advocacy Academy",
    category: "Mental Health & Advocacy",
    description: "Want to make mental health easier to talk about? Learn advocacy skills and plan a project.",
    eligibility: "U.S. students entering grades 9–12. The Academy is free; Action Lab students receive a stipend.",
    href: "https://activeminds.org/programs/youth-leadership/advocacy-academy/",
  },
  {
    name: "AIM Ideas Lab",
    category: "Mental Health & Advocacy",
    description: "Choose a mental health question in your community, research it, and work toward a solution.",
    eligibility: "High school students in California or Arizona.",
    href: "https://aimymh.org/empowering-youth/aim-idea-lab/",
  },
  {
    name: "Work2BeWell Student Advocacy",
    category: "Mental Health & Advocacy",
    description: "Help more teens talk about mental health and push back on stigma.",
    eligibility: "The student council is for teens; check the site for current requirements.",
    href: "https://work2bewell.org/",
  },
  {
    name: "NAMI On Campus High School",
    category: "Mental Health & Advocacy",
    description: "Bring a NAMI club to your school and help make mental health easier to talk about.",
    eligibility: "High school students; a faculty advisor and school approval are needed.",
    href: "https://www.nami.org/kids-teens-and-young-adults/youth-and-young-adult-resources/nami-on-campus/nami-on-campus-high-school/",
  },
  {
    name: "Riley’s Way Call For Kindness Fellowship",
    category: "Leadership & Community Impact",
    description: "Have an idea that could help your community? Get mentorship and up to $5,000 to make it happen. Mental health is a supported topic.",
    eligibility: "Young people ages 13–23.",
    href: "https://www.rileysway.org/callforkindness",
  },
  {
    name: "Girls With Impact — SheLeads Clubs",
    category: "Leadership & Community Impact",
    description: "Meet with a student-led club to practice leadership, communication, and business skills.",
    eligibility: "Girls ages 14–17; an adult facilitates the club.",
    href: "https://www.girlswithimpact.org/our-programs",
  },
  {
    name: "WriteGirl",
    category: "Girls’ Empowerment & Mentorship",
    description: "Try poetry, journalism, or screenwriting with support from women writers.",
    eligibility: "Girls and gender-expansive teens ages 13–18.",
    href: "https://www.writegirl.org/",
  },
  {
    name: "Lean In Girls",
    category: "Girls’ Empowerment & Mentorship",
    description: "Build confidence and practice speaking up with this leadership curriculum.",
    eligibility: "Girls ages 11–15; an adult leads the curriculum.",
    href: "https://leanin.org/girls/",
  },
  {
    name: "Technovation Girls",
    category: "Girls’ Empowerment & Mentorship",
    description: "Team up to create an app or AI tool for a problem in your community.",
    eligibility: "Ages 8–18; the Girls Track welcomes girls and gender-diverse participants.",
    href: "https://technovationchallenge.org/",
  },
  {
    name: "Directing Change Film Contest",
    category: "Research & Creative Opportunities",
    description: "Tell a story through a short film about mental health, suicide prevention, or well-being.",
    eligibility: "California youth ages 12–25; the mental health category is for high school students.",
    href: "https://directingchangeca.org/",
  },
  {
    name: "International Youth Neuroscience Association (IYNA)",
    category: "Research & Creative Opportunities",
    description: "If neuroscience sparks your curiosity, join a school chapter or see how to start one.",
    eligibility: "Students can join a chapter at their school or start one.",
    href: "https://youthneuro.org/",
  },
];

const filters = ["All opportunities", ...groups.map((group) => group.name)] as const;
type Filter = (typeof filters)[number];

export function OpportunitiesHub() {
  const [filter, setFilter] = useState<Filter>("All opportunities");
  const shownGroups = groups.filter((group) => filter === "All opportunities" || group.name === filter);

  return (
    <main id="main" className="page page-wide opportunities-page">
      <PageHeader
        title="Opportunities"
        subtitle="Looking for a place to start? Explore mental health, leadership, writing, and more."
      />

      <div className="opportunity-filters" role="group" aria-label="Filter opportunities by category">
        {filters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>

      <div className="opportunity-sections" aria-live="polite">
        {shownGroups.map((group) => {
          const items = opportunities.filter((opportunity) => opportunity.category === group.name);
          return (
            <section className="opportunity-section" key={group.name} aria-labelledby={`opportunities-${group.name}`}>
              <header className="opportunity-section-heading">
                <div>
                  <h2 id={`opportunities-${group.name}`}>{group.name}</h2>
                  <p>{group.intro}</p>
                </div>
                <span aria-label={`${items.length} opportunities`}>{items.length}</span>
              </header>
              <div className="opportunity-grid">
                {items.map((opportunity) => (
                  <article className="opportunity-card" key={opportunity.name}>
                    <span className="opportunity-category">{opportunity.category}</span>
                    <h3>{opportunity.name}</h3>
                    <p className="opportunity-description">{opportunity.description}</p>
                    {opportunity.eligibility && (
                      <p className="opportunity-eligibility"><strong>Who can participate:</strong> {opportunity.eligibility}</p>
                    )}
                    <a className="opportunity-link" href={opportunity.href} target="_blank" rel="noopener noreferrer">
                      Visit Website <span aria-hidden="true">↗</span>
                    </a>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="opportunity-footnote">Girls Who Rise isn’t affiliated with these programs. Details and deadlines can change, so check each organization’s website.</p>
    </main>
  );
}
