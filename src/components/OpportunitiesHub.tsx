"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";

const groups = [
  {
    name: "Mental Health & Advocacy",
    intro: "Build your voice, learn about mental health, and help make your school or community more supportive.",
  },
  {
    name: "Leadership & Community Impact",
    intro: "Turn ideas into action while growing your leadership skills and making a difference close to home.",
  },
  {
    name: "Girls’ Empowerment & Mentorship",
    intro: "Find mentors, strengthen your confidence, and explore what you can do with your voice and ideas.",
  },
  {
    name: "Research & Creative Opportunities",
    intro: "Explore big questions and share what matters to you through research, film, and creative work.",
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
    description: "A national leadership program where high school students build mental health knowledge and advocacy skills, explore stigma and inequities, and learn how to create change in their communities. The Academy is no-cost; selected students may continue into a paid Action Lab.",
    eligibility: "Rising grades 9–12 in the United States. No prior advocacy experience is required.",
    href: "https://activeminds.org/programs/youth-leadership/advocacy-academy/",
  },
  {
    name: "AIM Ideas Lab",
    category: "Mental Health & Advocacy",
    description: "A youth research program where high school students investigate mental health challenges in their communities, learn research methods, and develop solutions based on what they find.",
    eligibility: "High school students in California or Arizona; previous research or mental health experience is not required.",
    href: "https://aimymh.org/empowering-youth/aim-idea-lab/",
  },
  {
    name: "Work2BeWell Student Advocacy",
    category: "Mental Health & Advocacy",
    description: "A youth-focused initiative with ways to promote mental health awareness, reduce stigma, organize wellness activities, and take part in student advocacy.",
    eligibility: "The National Student Advisory Council is for teens. Check the official site for current participation requirements and other ways to get involved.",
    href: "https://work2bewell.org/",
  },
  {
    name: "NAMI On Campus High School",
    category: "Mental Health & Advocacy",
    description: "A school club initiative that helps students raise mental health awareness, educate peers, organize campaigns, and create a more supportive school environment.",
    eligibility: "For students organizing a club at a high school; school requirements and a faculty advisor apply.",
    href: "https://www.nami.org/kids-teens-and-young-adults/youth-and-young-adult-resources/nami-on-campus/nami-on-campus-high-school/",
  },
  {
    name: "Riley’s Way Call For Kindness Fellowship",
    category: "Leadership & Community Impact",
    description: "A year-long fellowship that helps young people turn ideas into community projects, with mentorship, leadership development, and up to $5,000 in project funding. Mental health and wellness are among its supported areas.",
    eligibility: "Young people ages 13–23.",
    href: "https://www.rileysway.org/callforkindness",
  },
  {
    name: "Girls With Impact — SheLeads Clubs",
    category: "Leadership & Community Impact",
    description: "Student-led clubs where girls build leadership, communication, and entrepreneurship skills through structured programming, mentorship, and opportunities to explore their potential.",
    eligibility: "Girls ages 14–17. Clubs are student-led and use an adult facilitator.",
    href: "https://www.girlswithimpact.org/our-programs",
  },
  {
    name: "WriteGirl",
    category: "Girls’ Empowerment & Mentorship",
    description: "A creative writing and mentorship organization where teen girls develop their voices through workshops and guidance from professional women writers. Explore poetry, journalism, screenwriting, and more.",
    eligibility: "Teen girls ages 13–18.",
    href: "https://www.writegirl.org/",
  },
  {
    name: "Lean In Girls",
    category: "Girls’ Empowerment & Mentorship",
    description: "A research-informed leadership curriculum that helps girls build confidence, challenge stereotypes, strengthen communication skills, and use their voices.",
    eligibility: "Designed for girls ages 11–15 and delivered by an educator, caregiver, or other facilitator.",
    href: "https://leanin.org/girls/",
  },
  {
    name: "Technovation Girls",
    category: "Girls’ Empowerment & Mentorship",
    description: "A global program where teams of girls use technology to solve problems in their communities by developing apps or AI-based solutions, while building leadership, entrepreneurship, and technical skills.",
    eligibility: "Participants ages 8–18; the Girls Track welcomes girls and gender-diverse participants who want a female-identified environment.",
    href: "https://technovationchallenge.org/",
  },
  {
    name: "Directing Change Film Contest",
    category: "Research & Creative Opportunities",
    description: "A student film contest that invites young people to create short films about mental health, suicide prevention, and emotional well-being—and use storytelling to encourage meaningful conversations.",
    eligibility: "For youth and young adults ages 12–25 in California. Category-specific rules apply; the mental health category is not open to middle school students.",
    href: "https://directingchangeca.org/",
  },
  {
    name: "International Youth Neuroscience Association (IYNA)",
    category: "Research & Creative Opportunities",
    description: "A student-focused organization that supports neuroscience education, research exploration, and collaboration through youth-led chapters, initiatives, and learning resources.",
    eligibility: "Students can look for a chapter at their school or explore starting one; opportunities have their own participation details.",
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
        subtitle="Explore programs, initiatives, and experiences that help you develop new skills, discover your interests, and make a difference in your community."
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

      <p className="opportunity-footnote">Girls Who Rise is not affiliated with the organizations listed above. Program availability, eligibility, and application deadlines may change. Please visit each organization’s official website for the most up-to-date information.</p>
    </main>
  );
}
