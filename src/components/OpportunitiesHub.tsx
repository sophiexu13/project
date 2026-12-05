"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";

const groups = [
  {
    id: "mental-health-advocacy",
    name: "Mental Health & Advocacy",
    intro: "Find ways to learn, speak up, and support mental health in your community.",
  },
  {
    id: "leadership-community",
    name: "Leadership & Community Impact",
    intro: "Have an idea for your community? These programs can help you get started.",
  },
  {
    id: "girls-mentorship",
    name: "Girls’ Empowerment & Mentorship",
    intro: "Explore writing, technology, and mentorship opportunities.",
  },
  {
    id: "research-creative",
    name: "Research & Creative Opportunities",
    intro: "Curious about the brain or telling stories on screen? Start here.",
  },
] as const;

type GroupName = (typeof groups)[number]["name"];
type Opportunity = {
  name: string;
  organization: string;
  category: GroupName;
  description: string;
  eligibility?: string;
  href: string;
};

const opportunities: Opportunity[] = [
  {
    name: "Active Minds Mental Health Advocacy Academy",
    organization: "Active Minds",
    category: "Mental Health & Advocacy",
    description: "Want to make mental health easier to talk about? Learn advocacy skills and plan a project.",
    eligibility: "U.S. students entering grades 9–12. The Academy is free; selected Action Lab participants receive a stipend.",
    href: "https://activeminds.org/programs/youth-leadership/advocacy-academy/",
  },
  {
    name: "AIM Ideas Lab",
    organization: "AIM Youth Mental Health",
    category: "Mental Health & Advocacy",
    description: "Choose a mental health question in your community, research it, and work toward a solution.",
    eligibility: "High school students in California or Arizona.",
    href: "https://aimymh.org/empowering-youth/aim-idea-lab/",
  },
  {
    name: "Work2BeWell Student Advocacy",
    organization: "Work2BeWell",
    category: "Mental Health & Advocacy",
    description: "Help more teens talk about mental health and push back on stigma.",
    eligibility: "The student council is for teens; check the site for current requirements.",
    href: "https://work2bewell.org/",
  },
  {
    name: "NAMI On Campus High School",
    organization: "NAMI",
    category: "Mental Health & Advocacy",
    description: "Bring a NAMI club to your school and help make mental health easier to talk about.",
    eligibility: "High school students; a faculty advisor and school approval are needed.",
    href: "https://www.nami.org/kids-teens-and-young-adults/youth-and-young-adult-resources/nami-on-campus/nami-on-campus-high-school/",
  },
  {
    name: "Campus Captains",
    organization: "The Hidden Opponent",
    category: "Mental Health & Advocacy",
    description: "Bring mental health advocacy to your school and help change the conversation around sports.",
    eligibility: "High school and college students; athletes and non-athletes can apply.",
    href: "https://www.thehiddenopponent.org/campus-captains",
  },
  {
    name: "It’s (NOT) All In Your Head",
    organization: "DoSomething",
    category: "Mental Health & Advocacy",
    description: "Share mental health resources with friends and your community through this short campaign.",
    href: "https://dosomething.org/action/not-all-in-your-head",
  },
  {
    name: "Riley’s Way Call For Kindness Fellowship",
    organization: "Riley’s Way Foundation",
    category: "Leadership & Community Impact",
    description: "Have an idea that could help your community? Get mentorship and up to $5,000 to make it happen. Mental health is a supported topic.",
    eligibility: "Young people ages 13–23.",
    href: "https://www.rileysway.org/callforkindness",
  },
  {
    name: "SheLeads Clubs",
    organization: "Girls With Impact",
    category: "Leadership & Community Impact",
    description: "Meet with a student-led club to practice leadership, communication, and business skills.",
    eligibility: "Girls ages 14–17; an adult facilitates the club.",
    href: "https://www.girlswithimpact.org/our-programs",
  },
  {
    name: "Girl Up Clubs & Community",
    organization: "Girl Up",
    category: "Leadership & Community Impact",
    description: "Join or start a club, meet other young leaders, and work on issues that matter to you.",
    eligibility: "Girl Up clubs are primarily made up of girl leaders ages 13–22.",
    href: "https://girlup.org/clubs-community",
  },
  {
    name: "WriteGirl",
    organization: "WriteGirl",
    category: "Girls’ Empowerment & Mentorship",
    description: "Try poetry, journalism, or screenwriting with support from women writers.",
    eligibility: "Girls and gender-expansive teens ages 13–18.",
    href: "https://www.writegirl.org/",
  },
  {
    name: "Lean In Girls",
    organization: "Lean In",
    category: "Girls’ Empowerment & Mentorship",
    description: "Build confidence and practice speaking up with this leadership curriculum.",
    eligibility: "Girls ages 11–15; an adult leads the curriculum.",
    href: "https://leanin.org/girls/",
  },
  {
    name: "Technovation Girls",
    organization: "Technovation",
    category: "Girls’ Empowerment & Mentorship",
    description: "Team up to create an app or AI tool for a problem in your community.",
    eligibility: "Ages 8–18; the Girls Track welcomes girls and gender-diverse participants.",
    href: "https://technovationchallenge.org/",
  },
  {
    name: "Girls Who Code Clubs",
    organization: "Girls Who Code",
    category: "Girls’ Empowerment & Mentorship",
    description: "Find a club, learn to code, and build projects with a supportive group.",
    eligibility: "Free clubs for students in grades 3–12.",
    href: "https://girlswhocode.com/programs/clubs-program",
  },
  {
    name: "Directing Change Film Contest",
    organization: "Directing Change",
    category: "Research & Creative Opportunities",
    description: "Tell a story through a short film about mental health, suicide prevention, or well-being.",
    eligibility: "For youth ages 12–25 in California; category rules vary.",
    href: "https://directingchangeca.org/",
  },
  {
    name: "International Youth Neuroscience Association",
    organization: "IYNA",
    category: "Research & Creative Opportunities",
    description: "If neuroscience sparks your curiosity, join a school chapter or see how to start one.",
    eligibility: "Students can join a chapter at their school or start one.",
    href: "https://youthneuro.org/",
  },
];

export function OpportunitiesHub() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const matchingOpportunities = useMemo(() => {
    if (!normalizedQuery) return opportunities;
    return opportunities.filter((opportunity) =>
      [
        opportunity.name,
        opportunity.organization,
        opportunity.category,
        opportunity.description,
        opportunity.eligibility ?? "",
      ].join(" ").toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const visibleGroups = groups.filter((group) =>
    matchingOpportunities.some((opportunity) => opportunity.category === group.name),
  );

  return (
    <main id="main" className="page page-wide opportunities-page">
      <PageHeader
        title="Opportunities"
        subtitle="Search by keyword, category, or organization—or open a card to learn more."
      />

      <div className="opportunity-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <label className="sr-only" htmlFor="opportunity-search">Search by keyword, category, or organization</label>
        <input
          id="opportunity-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search opportunities..."
        />
        {query && (
          <button className="opportunity-clear" type="button" onClick={() => setQuery("")}>
            Clear
          </button>
        )}
      </div>

      {normalizedQuery && (
        <p className="opportunity-results" aria-live="polite">
          {matchingOpportunities.length} {matchingOpportunities.length === 1 ? "match" : "matches"}
        </p>
      )}

      {matchingOpportunities.length > 0 ? (
        <div className="opportunity-sections">
          {visibleGroups.map((group) => {
            const items = matchingOpportunities.filter((opportunity) => opportunity.category === group.name);
            return (
              <section className="opportunity-section" key={group.name} aria-labelledby={group.id}>
                <header className="opportunity-section-heading">
                  <div>
                    <h2 id={group.id}>{group.name}</h2>
                    <p>{group.intro}</p>
                  </div>
                </header>
                <div className="opportunity-grid">
                  {items.map((opportunity) => (
                    <details className="opportunity-card" key={opportunity.name}>
                      <summary className="opportunity-summary">
                        <span className="opportunity-category">{opportunity.category}</span>
                        <h3>{opportunity.name}</h3>
                        <span className="opportunity-organization">{opportunity.organization}</span>
                      </summary>
                      <div className="opportunity-details">
                        <p className="opportunity-description">{opportunity.description}</p>
                        {opportunity.eligibility && (
                          <p className="opportunity-eligibility"><strong>Eligibility:</strong> {opportunity.eligibility}</p>
                        )}
                        <a className="opportunity-link" href={opportunity.href} target="_blank" rel="noopener noreferrer">
                          Visit Website <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="opportunity-empty" role="status">
          <p>No matches yet. Try a different keyword, category, or organization.</p>
        </div>
      )}

      <p className="opportunity-footnote">Girls Who Rise isn’t affiliated with these programs. Details and deadlines can change, so check each organization’s website.</p>
    </main>
  );
}
