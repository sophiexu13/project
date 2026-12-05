"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";

const groups = [
  {
    name: "Mental Health & Advocacy",
    intro: "Speak up, share information, and support mental health in your community.",
  },
  {
    name: "Leadership & Community Impact",
    intro: "Build leadership skills and turn ideas into community projects.",
  },
  {
    name: "Girls’ Empowerment & Mentorship",
    intro: "Explore writing, technology, and mentorship opportunities.",
  },
  {
    name: "Research & Creative Opportunities",
    intro: "Learn about neuroscience and share ideas through film.",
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
    description: "Learn mental health advocacy and plan a project for your community.",
    eligibility: "U.S. students entering grades 9–12. The Academy is free; Action Lab students receive a stipend.",
    href: "https://activeminds.org/programs/youth-leadership/advocacy-academy/",
  },
  {
    name: "AIM Ideas Lab",
    category: "Mental Health & Advocacy",
    description: "Research a mental health issue in your community and develop a solution.",
    eligibility: "High school students in California or Arizona.",
    href: "https://aimymh.org/empowering-youth/aim-idea-lab/",
  },
  {
    name: "Work2BeWell Student Advocacy",
    category: "Mental Health & Advocacy",
    description: "Join teens raising mental health awareness and reducing stigma.",
    eligibility: "The student council is for teens; check the site for current requirements.",
    href: "https://work2bewell.org/",
  },
  {
    name: "NAMI On Campus High School",
    category: "Mental Health & Advocacy",
    description: "Start a school club to share mental health information and support peers.",
    eligibility: "High school students; a faculty advisor and school approval are needed.",
    href: "https://www.nami.org/kids-teens-and-young-adults/youth-and-young-adult-resources/nami-on-campus/nami-on-campus-high-school/",
  },
  {
    name: "Riley’s Way Call For Kindness Fellowship",
    category: "Leadership & Community Impact",
    description: "Get mentorship and up to $5,000 to bring a community project to life. Mental health is a supported topic.",
    eligibility: "Young people ages 13–23.",
    href: "https://www.rileysway.org/callforkindness",
  },
  {
    name: "Girls With Impact — SheLeads Clubs",
    category: "Leadership & Community Impact",
    description: "Build leadership, communication, and business skills in a student-led club.",
    eligibility: "Girls ages 14–17; an adult facilitates the club.",
    href: "https://www.girlswithimpact.org/our-programs",
  },
  {
    name: "WriteGirl",
    category: "Girls’ Empowerment & Mentorship",
    description: "Write, share your work, and learn from women writers.",
    eligibility: "Girls and gender-expansive teens ages 13–18.",
    href: "https://www.writegirl.org/",
  },
  {
    name: "Lean In Girls",
    category: "Girls’ Empowerment & Mentorship",
    description: "Build confidence and communication skills with a leadership curriculum.",
    eligibility: "Girls ages 11–15; an adult leads the curriculum.",
    href: "https://leanin.org/girls/",
  },
  {
    name: "Technovation Girls",
    category: "Girls’ Empowerment & Mentorship",
    description: "Work with a team to make an app or AI tool for a community problem.",
    eligibility: "Ages 8–18; the Girls Track welcomes girls and gender-diverse participants.",
    href: "https://technovationchallenge.org/",
  },
  {
    name: "Directing Change Film Contest",
    category: "Research & Creative Opportunities",
    description: "Make a short film about mental health, suicide prevention, or well-being.",
    eligibility: "California youth ages 12–25; the mental health category is for high school students.",
    href: "https://directingchangeca.org/",
  },
  {
    name: "International Youth Neuroscience Association (IYNA)",
    category: "Research & Creative Opportunities",
    description: "Learn about neuroscience and find or start a student chapter.",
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
        subtitle="Find programs in mental health, leadership, creativity, and more."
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
