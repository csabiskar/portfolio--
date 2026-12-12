import type { ReactNode } from "react";

type SkillCategory = {
  title: string;
  skills: string[];
};

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: [
      "Angular",
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Redux Toolkit",
      "Context API",
      "Responsive Web Design",
      "HTML5 & CSS3",
    ],
  },
  {
    title: "Backend & Cloud Services",
    skills: [
      "Node.js",
      "Express.js",
      "Google Apps Script",
      "RESTful APIs",
      "Microservices Architecture",
      "JWT Authentication",
      "Role-Based Access Control (RBAC)",
      "Third-Party API Integration",
    ],
  },
  {
    title: "Databases",
    skills: [
      "MongoDB",
      "Mongoose",
      "MySQL",
      "SQL",
      "SQL Queries",
      "Aggregation Pipelines",
      "Database Indexing",
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      "Docker",
      "AWS",
      "CI/CD Pipelines",
      "Git & GitHub",
      "Jira",
      "Postman",
      "Vercel",
      "Render",
      "Netlify",
      "Cloudinary",
    ],
  },
  {
    title: "Practices & Testing",
    skills: [
      "Performance Optimization",
      "SEO (SSR/SSG)",
      "Unit Testing (Jest)",
      "Cross-Browser Compatibility",
      "Web Accessibility (a11y)",
      "Code Reviews & Debugging",
      "Version Control",
    ],
  },
  {
    title: "AI Tools",
    skills: [
      "Cursor",
      "GitHub Copilot",
      "ChatGPT",
      "Claude",
      "Gemini",
      "Perplexity",
      "v0",
    ],
  },
];

export function Skills(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
        Technical Skills
      </h3>
      <div className="flex flex-col gap-5 rounded-4xl border border-foreground/5 bg-foreground/2 p-4 sm:p-6 dark:bg-foreground/5">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.title} className="flex flex-col gap-2.5">
            <h4 className="text-[12px] font-semibold uppercase tracking-wider text-foreground/55">
              {category.title}
            </h4>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-foreground/8 bg-background px-3.5 py-1.5 text-[13px] font-medium tracking-tight text-foreground/80 sm:text-[14px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
