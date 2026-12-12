"use client";

import { MapPin } from "lucide-react";
import type { ReactNode } from "react";

type Entry = {
  company: string;
  role: string;
  period: string;
  location?: string;
  slug?: string;
  brand?: string;
  highlights?: string[];
};

const ENTRIES: Entry[] = [
  {
    company: "Nubiznez Pvt Ltd",
    role: "Software Engineer",
    period: "Aug 2026 – Present",
    location: "Coimbatore, Tamil Nadu, India",
    brand: "#0F172A",
    highlights: [
      "Building and maintaining ZolveHR, a SaaS HR and payroll platform within the Nubiznez business suite, using React.js, Node.js, Express.js, and MySQL.",
      "Developing RESTful APIs, relational database schemas, and optimized SQL queries for core HR workflows.",
      "Collaborating with the team on feature development, code reviews, and bug fixing in a product-based environment.",
    ],
  },
  {
    company: "KGiSL (Micro College)",
    role: "Associate Developer",
    period: "Mar 2024 – Apr 2026",
    location: "Coimbatore, Tamil Nadu, India",
    brand: "#1B365D",
    highlights: [
      "Developed and maintained scalable full-stack web applications using React.js, Next.js, Node.js, Express.js, and MongoDB.",
      "Designed and integrated RESTful and third-party APIs with JWT authentication, data validation, and centralized error handling.",
      "Built responsive, accessible, and cross-browser compatible interfaces with React.js and Tailwind CSS.",
      "Improved performance through lazy loading, code splitting, caching, and optimized MongoDB queries and indexes.",
      "Wrote unit tests with Jest to improve code reliability. Deployed production applications on Vercel and Render using Git-based CI/CD workflows.",
      "Collaborated on feature development, code reviews, and bug fixing; leveraged AI tools (ChatGPT, Claude, GitHub Copilot, Cursor) to accelerate development and debugging.",
    ],
  },
];

export function Experience(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Work Experience
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-3">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.company}-${entry.period}`}
              className="bg-background border-foreground/5 flex flex-col gap-4 rounded-3xl border p-4 sm:p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <CompanyLogo entry={entry} />
                  <div className="flex min-w-0 flex-col">
                    <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                      {entry.company}
                    </span>
                    <span className="text-foreground/75 mt-0.5 text-[14px] font-medium tracking-tight sm:text-[15px]">
                      {entry.role}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end text-right">
                  <span className="text-foreground/60 text-[13px] font-medium tracking-tight sm:text-[14px]">
                    {entry.period}
                  </span>
                  {entry.location && (
                    <span className="text-foreground/45 mt-0.5 inline-flex items-center gap-1 text-[12px] tracking-tight">
                      <MapPin className="h-3 w-3" />
                      {entry.location}
                    </span>
                  )}
                </div>
              </div>

              {entry.highlights && entry.highlights.length > 0 && (
                <ul className="border-foreground/6 border-t pt-3 flex flex-col gap-2 pl-4 list-disc text-[13.5px] leading-relaxed tracking-tight text-foreground/70 sm:text-[14px] marker:text-foreground/40">
                  {entry.highlights.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CompanyLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.company
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  return (
    <span
      className="ring-foreground/8 inline-flex h-12 w-12 shrink-0 items-center justify-center bg-white ring-1 dark:ring-white/10"
      aria-hidden="true"
      style={{
        borderRadius: 14,
        backgroundColor: entry.brand || "#1B365D",
      }}
    >
      <span className="text-[16px] font-bold tracking-tight text-white">
        {initials || "K"}
      </span>
    </span>
  );
}
