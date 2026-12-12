import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About Abiskar Riyas S, full-stack experience, technical skills, and background.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              Hello! I&rsquo;m <span className="border-b border-foreground/30 pb-0.5">Abiskar Riyas S</span>.
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                A <strong className="font-semibold text-foreground">Full-Stack Developer (MERN / Next.js / Angular)</strong> with 2+ years of hands-on experience building and deploying scalable web applications. Based in <strong className="font-semibold text-foreground">Coimbatore, Tamil Nadu, India</strong>, I focus on delivering robust, production-ready enterprise systems, e-commerce, CRM, and cloud platforms.
              </p>
              <p>
                My work spans designing secure <strong className="font-semibold text-foreground">RESTful APIs and Google Apps Script workflows</strong>, implementing robust <strong className="font-semibold text-foreground">JWT authentication & role-based access control (RBAC)</strong>, and engineering microservices architectures. On the frontend, I craft accessible, responsive interfaces using <strong className="font-semibold text-foreground">Angular, React, and Next.js (SSR/SSG)</strong> styled with Tailwind CSS, with laser focus on performance, SEO, and reactive state management.
              </p>
              <p>
                Currently working as a Software Engineer at <strong className="font-semibold text-foreground">Nubiznez Pvt Ltd</strong> building <strong className="font-semibold text-foreground">ZolveHR</strong> with React.js, Node.js, Express.js, and MySQL. Previously an Associate Developer at <strong className="font-semibold text-foreground">KGiSL (Micro College)</strong>, where I shipped scalable MERN/Next.js applications, optimized MongoDB queries and aggregation pipelines, and deployed production platforms via Git-based CI/CD workflows.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
