import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  Globe,
  GraduationCap,
  LayoutDashboard,
  ShoppingCart,
  Store,
  Users,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  link?: string;
};

const PROJECTS: Project[] = [
  {
    id: "foact",
    icon: Globe,
    iconLabel: "Foact",
    title: "Foact – Modern Web Application",
    description:
      "Engineered an enterprise web platform utilizing Angular's reactive architecture and component modularity, styled with Tailwind CSS for high-performance responsive UI, and integrated with Google Apps Script cloud automation for seamless data workflows.",
    meta: "Full-Stack Developer • Angular, Google Apps Script, Tailwind CSS",
    imageRatio: 1024 / 768,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Foact Angular and Google Apps Script Web Platform",
    link: "https://foact.com",
  },
  {
    id: "zolvehr",
    icon: Users,
    iconLabel: "ZolveHR",
    title: "ZolveHR – HR & Payroll Management Platform (Nubiznez)",
    description:
      "Developing a full-stack SaaS HR & payroll platform within the Nubiznez business suite covering employee management, payroll, attendance, leave, and performance workflows. Built with React.js, Node.js, Express.js, and MySQL featuring secure RESTful APIs and a relational data model.",
    meta: "Software Engineer • React.js, Node.js, Express.js, MySQL",
    imageRatio: 1024 / 768,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "ZolveHR Human Resource Management System Platform",
    link: "https://app.zolvehr.com/",
  },
  {
    id: "thangamm-boutique",
    icon: Store,
    iconLabel: "Thangamm Boutique",
    title: "Thangamm Boutique – Fashion E-Commerce Platform",
    description:
      "Full-stack e-commerce boutique platform built with Next.js and Node.js/Express, powered by MongoDB for dynamic product management, cart, and secure checkout. Fully deployed to production with responsive design and fast cloud delivery.",
    meta: "Full-Stack Developer • Next.js, Node.js, Express.js, MongoDB, Cloud Deployment",
    imageRatio: 1024 / 768,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Thangamm Boutique Fashion E-Commerce Platform",
    link: "https://thangammboutique.com/",
  },
  {
    id: "vdonaturals",
    icon: ShoppingCart,
    iconLabel: "VdoNaturals",
    title: "VdoNaturals – Microservices E-Commerce Platform",
    description:
      "Architected a scalable microservices-based platform with decoupled authentication, inventory, and order services unified via a centralized admin dashboard. Built complete catalog, cart, wishlist, and secure checkout with lazy loading and code splitting.",
    meta: "Full-Stack Developer • Next.js, Node.js, Microservices, MongoDB",
    imageRatio: 1024 / 768,
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "VdoNaturals Microservices E-Commerce Platform",
    link: "https://vdonaturalss.com/",
  },
  {
    id: "students-choice-global",
    icon: GraduationCap,
    iconLabel: "Students Choice Global",
    title: "Students Choice Global – Education Consultancy Platform",
    description:
      "Engineered an SEO-friendly platform leveraging Next.js SSR and SSG for fast page loads and search visibility. Developed accessible UI components, streamlined lead-management workflows, and a comprehensive admin control panel.",
    meta: "Full-Stack Developer • Next.js, React.js, SSR/SSG, Tailwind CSS",
    imageRatio: 1024 / 768,
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Students Choice Global Education Consultancy platform",
    link: "https://www.studentschoiceglobal.com/",
  },
  {
    id: "skillryt",
    icon: BookOpen,
    iconLabel: "Skillryt",
    title: "Skillryt – Learning Management & Career Skilling Platform",
    description:
      "Built a secure role-based learning management system featuring structured course delivery, interactive assessments, quizzes, progress tracking, automated certification, downloadable resources, internship/placement modules, and dedicated learner/admin portals.",
    meta: "Full-Stack Developer • MERN Stack, RBAC, RESTful APIs, JWT",
    imageRatio: 1024 / 768,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Skillryt Learning Management and Career Skilling platform",
    link: "https://skillryt.com/",
  },
  {
    id: "kyrodeck",
    icon: LayoutDashboard,
    iconLabel: "KyroDeck",
    title: "KyroDeck – CRM & Business Management System",
    description:
      "Built complete operational modules for leads, quotations, work orders, invoices, and inventory with end-to-end billing workflows. Created a real-time analytics dashboard tracking lead conversion, revenue, collections, and invoice lifecycles.",
    meta: "Full-Stack Developer • React.js, Node.js, Express.js, MongoDB",
    imageRatio: 1024 / 768,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "KyroDeck CRM and Business Management System",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              Featured Projects
            </h2>
            <p className="max-w-[34ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              Production-ready platforms, microservices architectures, and full-stack systems I&rsquo;ve built and deployed.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible && PROJECTS.length > 4 ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  const domain = project.link
    ? project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : null;

  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="project-card flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
        <header className="flex items-center justify-between gap-2.5 px-1 pt-2">
          <div className="flex items-center gap-2.5">
            <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
              <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
            </span>
            <span className="text-sm font-medium tracking-tight text-foreground">
              {project.iconLabel}
            </span>
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.iconLabel} (${domain})`}
              className="focus-ring border-foreground/10 hover:border-foreground/20 hover:bg-foreground/5 inline-flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1 text-[12px] font-medium text-foreground/80 transition-colors"
            >
              <span>{domain}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </header>

        <div
          className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1"
          style={{ aspectRatio: project.imageRatio }}
        >
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              className="project-card__image-inner block h-full w-full"
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
                priority={index < 2}
              />
            </a>
          ) : (
            <div className="project-card__image-inner">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-cover"
                priority={index < 2}
              />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline inline-flex items-center gap-1.5"
              >
                <span>{project.title}</span>
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <p className="px-1 pb-2 text-[12px] tracking-tight text-foreground/50">
          {project.meta}
        </p>
      </article>
    </FadeIn>
  );
}
