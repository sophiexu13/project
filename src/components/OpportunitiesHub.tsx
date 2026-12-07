"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";

const groups = [
  { id: "mental-health-advocacy", name: "Mental Health & Advocacy" },
  { id: "leadership-community", name: "Leadership & Community Impact" },
  { id: "girls-mentorship", name: "Girls’ Empowerment & Mentorship" },
  { id: "research-creative", name: "Research & Creative Opportunities" },
] as const;

type GroupName = (typeof groups)[number]["name"];
type Filter = "All opportunities" | GroupName;
type Opportunity = {
  name: string;
  organization: string;
  category: GroupName;
  description: string;
  tags: string[];
  eligibility?: string;
  href: string;
};

const opportunities: Opportunity[] = [
  {
    name: "Active Minds Mental Health Advocacy Academy",
    organization: "Active Minds",
    category: "Mental Health & Advocacy",
    description: "Have a mental health idea for your school? Build your advocacy skills and turn it into a project.",
    tags: ["Mental Health", "Advocacy", "Leadership"],
    eligibility: "U.S. students entering grades 9–12. The Academy is free; selected Action Lab participants receive a stipend.",
    href: "https://activeminds.org/programs/youth-leadership/advocacy-academy/",
  },
  {
    name: "AIM Ideas Lab",
    organization: "AIM Youth Mental Health",
    category: "Mental Health & Advocacy",
    description: "Curious about what affects teens’ mental health where you live? Explore a question and shape a solution with other students.",
    tags: ["Mental Health", "Research", "Community"],
    eligibility: "High school students in California or Arizona.",
    href: "https://aimymh.org/empowering-youth/aim-idea-lab/",
  },
  {
    name: "Work2BeWell Student Advocacy",
    organization: "Work2BeWell",
    category: "Mental Health & Advocacy",
    description: "Want mental health to feel easier to talk about? Help your peers share resources and challenge stigma.",
    tags: ["Mental Health", "Advocacy", "Peer Support"],
    eligibility: "The student council is for teens; check the site for current requirements.",
    href: "https://work2bewell.org/",
  },
  {
    name: "NAMI On Campus High School",
    organization: "NAMI",
    category: "Mental Health & Advocacy",
    description: "Bring a NAMI club to your school and make more room for honest conversations about mental health.",
    tags: ["Mental Health", "School Clubs", "Peer Support"],
    eligibility: "High school students; a faculty advisor and school approval are needed.",
    href: "https://www.nami.org/kids-teens-and-young-adults/youth-and-young-adult-resources/nami-on-campus/nami-on-campus-high-school/",
  },
  {
    name: "Campus Captains",
    organization: "The Hidden Opponent",
    category: "Mental Health & Advocacy",
    description: "Sports can make mental health conversations hard to start. Help your campus make them easier.",
    tags: ["Mental Health", "Sports", "Advocacy"],
    eligibility: "High school and college students; athletes and non-athletes can apply.",
    href: "https://www.thehiddenopponent.org/campus-captains",
  },
  {
    name: "It’s (NOT) All In Your Head",
    organization: "DoSomething",
    category: "Mental Health & Advocacy",
    description: "Help friends recognize that mental health struggles are real and share resources that can help.",
    tags: ["Mental Health", "Campaigns", "Community"],
    href: "https://dosomething.org/action/not-all-in-your-head",
  },
  {
    name: "Riley’s Way Call For Kindness Fellowship",
    organization: "Riley’s Way Foundation",
    category: "Leadership & Community Impact",
    description: "Have an idea that could bring people together? Get mentorship and up to $5,000 to turn it into a community project.",
    tags: ["Leadership", "Community Projects", "Funding"],
    eligibility: "Young people ages 13–23. Mental health is a supported topic.",
    href: "https://www.rileysway.org/callforkindness",
  },
  {
    name: "SheLeads Clubs",
    organization: "Girls With Impact",
    category: "Leadership & Community Impact",
    description: "Want to try leading something of your own? Build communication and business skills with a student-led club.",
    tags: ["Leadership", "Entrepreneurship", "Mentorship"],
    eligibility: "Girls ages 14–17; an adult facilitates the club.",
    href: "https://www.girlswithimpact.org/our-programs",
  },
  {
    name: "Girl Up Clubs & Community",
    organization: "Girl Up",
    category: "Leadership & Community Impact",
    description: "Find your people, start or join a club, and take action on issues that matter to you.",
    tags: ["Leadership", "Gender Equity", "Advocacy"],
    eligibility: "Girl Up clubs are primarily made up of girl leaders ages 13–22.",
    href: "https://girlup.org/clubs-community",
  },
  {
    name: "WriteGirl",
    organization: "WriteGirl",
    category: "Girls’ Empowerment & Mentorship",
    description: "Find your voice on the page, with room to try poetry, journalism, and screenwriting alongside women writers.",
    tags: ["Writing", "Creative", "Mentorship"],
    eligibility: "Girls and gender-expansive teens ages 13–18.",
    href: "https://www.writegirl.org/",
  },
  {
    name: "Lean In Girls",
    organization: "Lean In",
    category: "Girls’ Empowerment & Mentorship",
    description: "Practice speaking up, build confidence, and explore leadership with activities made for girls.",
    tags: ["Leadership", "Confidence"],
    eligibility: "Girls ages 11–15; an adult leads the curriculum.",
    href: "https://leanin.org/girls/",
  },
  {
    name: "Technovation Girls",
    organization: "Technovation",
    category: "Girls’ Empowerment & Mentorship",
    description: "Bring an idea to life with a team by making an app or AI project that addresses a community need.",
    tags: ["Technology", "AI", "Entrepreneurship"],
    eligibility: "Ages 8–18; the Girls Track welcomes girls and gender-diverse participants.",
    href: "https://technovationchallenge.org/",
  },
  {
    name: "Girls Who Code Clubs",
    organization: "Girls Who Code",
    category: "Girls’ Empowerment & Mentorship",
    description: "Curious about coding? Meet others, try new skills, and make projects together in a free club.",
    tags: ["Coding", "STEM", "Community"],
    eligibility: "Free clubs for students in grades 3–12.",
    href: "https://girlswhocode.com/programs/clubs-program",
  },
  {
    name: "Directing Change Film Contest",
    organization: "Directing Change",
    category: "Research & Creative Opportunities",
    description: "Use film to open up conversations about mental health, suicide prevention, and well-being.",
    tags: ["Film", "Mental Health", "Creative"],
    eligibility: "For youth ages 12–25 in California; category rules vary.",
    href: "https://directingchangeca.org/",
  },
  {
    name: "International Youth Neuroscience Association",
    organization: "IYNA",
    category: "Research & Creative Opportunities",
    description: "Curious about the brain? Connect with other students through a neuroscience chapter or start one at your school.",
    tags: ["Neuroscience", "Research", "STEM"],
    eligibility: "Students can join a chapter at their school or start one.",
    href: "https://youthneuro.org/",
  },
];

export function OpportunitiesHub() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All opportunities");
  const normalizedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return opportunities;
    return opportunities.filter((opportunity) =>
      [
        opportunity.name,
        opportunity.organization,
        opportunity.category,
        opportunity.description,
        opportunity.eligibility ?? "",
        ...opportunity.tags,
      ].join(" ").toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const visibleOpportunities = filter === "All opportunities"
    ? searchResults
    : searchResults.filter((opportunity) => opportunity.category === filter);

  const countForFilter = (category: Filter) =>
    category === "All opportunities"
      ? searchResults.length
      : searchResults.filter((opportunity) => opportunity.category === category).length;

  return (
    <main id="main" className="page page-wide opportunities-page">
      <PageHeader
        title="Opportunities"
        subtitle="Find a program that interests you. Search, or filter by type."
      />

      <label className="sr-only" htmlFor="opportunity-search">
        Search opportunities by keyword, category, or organization
      </label>
      <div className="opportunity-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input
          id="opportunity-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by keyword, category, or organization"
        />
        {query && (
          <button className="opportunity-clear" type="button" onClick={() => setQuery("")}>
            Clear
          </button>
        )}
      </div>

      <div className="opportunity-filters" role="group" aria-label="Filter opportunities by category">
        {(["All opportunities", ...groups.map((group) => group.name)] as Filter[]).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            <span>{item}</span>
            <span className="opportunity-filter-count">{countForFilter(item)}</span>
          </button>
        ))}
      </div>

      <p className="opportunities-count" aria-live="polite">
        {visibleOpportunities.length} {visibleOpportunities.length === 1 ? "opportunity" : "opportunities"}
      </p>

      {visibleOpportunities.length > 0 ? (
        <div className="opportunity-list">
          {visibleOpportunities.map((opportunity) => (
            <article className="opportunity-row" key={opportunity.name}>
              <div className="opportunity-org">
                <span className="opportunity-org-name">{opportunity.organization}</span>
              </div>

              <div className="opportunity-content">
                <h2>{opportunity.name}</h2>
                <p>{opportunity.description}</p>
                {opportunity.eligibility && (
                  <p className="opportunity-eligibility">
                    <strong>Eligibility:</strong> {opportunity.eligibility}
                  </p>
                )}
              </div>

              <div className="opportunity-tags" aria-label={`Tags for ${opportunity.name}`}>
                {opportunity.tags.map((tag) => <span className="opportunity-tag" key={tag}>{tag}</span>)}
              </div>

              <a className="opportunity-link" href={opportunity.href} target="_blank" rel="noopener noreferrer">
                Visit website <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div className="opportunity-empty" role="status">
          <p>No matches yet. Try another keyword or category.</p>
        </div>
      )}

      <p className="opportunity-footnote">
        Girls Who Rise isn’t affiliated with these programs. Details and deadlines can change, so check each organization’s website.
      </p>
    </main>
  );
}
