import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SectionLabel } from '@/components/section-label'
import { ProgramCard } from '@/components/programs/program-card'
import { ProgramComparison } from '@/components/programs/program-comparison'
import { LearningModel } from '@/components/programs/learning-model'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export const metadata: Metadata = {
  title: 'AI Programs',
  description:
    'Explore 3 structured, project-driven AI programs in Pakistan: AI Builder (5.5 Months), Applied AI Engineering — Fast-Track (7 Months, PKR 5,000/mo), and Applied AI Engineering (12.5 Months).',
  keywords: [
    'INFERENCE Lab programs',
    'AI courses Pakistan',
    'Applied AI Engineering Pakistan',
    'Applied AI Engineering Fast-Track',
    'AI Builder Program',
    '7 month AI engineering program',
    'LLM RAG MLOps training Pakistan',
  ],
  alternates: { canonical: 'https://www.inference-lab.org/curriculum' },
  openGraph: {
    title: 'AI Programs · INFERENCE Lab',
    description:
      'Practical, project-driven programs designed to help you build with AI, master production AI systems engineering, and ship real software.',
    url: 'https://www.inference-lab.org/curriculum',
  },
}

const programsItemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'INFERENCE Lab AI Programs',
  description:
    'Project-driven AI education and mentorship tracks offered by INFERENCE Lab.',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'AI Builder Program',
      url: 'https://www.inference-lab.org/programs/ai-builder',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Applied AI Engineering — Fast-Track (7 Months)',
      url: 'https://www.inference-lab.org/programs/applied-ai-engineering-fast-track',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Applied AI Engineering Program (12.5 Months)',
      url: 'https://www.inference-lab.org/programs/applied-ai-engineering',
    },
  ],
}

export default function ProgramsHubPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(programsItemListSchema) }}
      />
      <SiteHeader />
      <main className="flex-1">
        {/* Section 1: Hero */}
        <section className="relative overflow-hidden border-b border-border bg-background">
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Back home
            </Link>

            <div className="mt-8">
              <SectionLabel>Education &amp; Mentorship</SectionLabel>
            </div>

            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              AI Programs
            </h1>

            <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Practical, project-driven programs designed to help you build with AI, develop technical skills, and turn ideas into deployed, verifiable systems.
            </p>

            {/* Metadata Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="rounded-full border border-border bg-card px-3.5 py-1 text-foreground">
                3 Programs
              </span>
              <span>·</span>
              <span className="rounded-full border border-border bg-card px-3.5 py-1 text-foreground">
                Project-Based
              </span>
              <span>·</span>
              <span className="rounded-full border border-border bg-card px-3.5 py-1 text-foreground">
                Mentor-Guided
              </span>
              <span>·</span>
              <span className="rounded-full border border-border bg-card px-3.5 py-1 text-foreground">
                Pay Phase-by-Phase
              </span>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-24 sm:space-y-32">
          {/* Section 2: Available Programs */}
          <section className="space-y-10">
            <div>
              <SectionLabel>Available Programs</SectionLabel>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Choose Your Starting Point
              </h2>
              <p className="mt-3 max-w-3xl text-sm text-muted-foreground sm:text-base">
                Start from scratch building live AI products, accelerate through our focused 7-month engineering track, or take the full 12.5-month deep-dive path.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Card 01: AI Builder */}
              <ProgramCard
                badgeNumber="01 · BEGINNER-FRIENDLY"
                title="AI Builder Program"
                tagline="Build and ship a real AI-powered product."
                description="A practical, beginner-friendly program for students, teachers, professionals, and curious builders who want to learn by creating real software. Start with Python, build a web application, add useful AI capabilities, deploy it online, and finish with a product you can demonstrate."
                duration="5.5 Months"
                trackType="Beginner-Friendly"
                tuitionBadge="PKR 36,900+"
                outcome="A live AI-powered product, a public GitHub portfolio, and practical experience building and deploying software."
                href="/programs/ai-builder"
                formUrl="https://forms.gle/S2rzk2vfzVFpNhM69"
                structureHref="/programs/ai-builder#program-journey"
                feeHref="/programs/ai-builder#program-investment"
              />

              {/* Card 02: Applied AI Engineering — Fast-Track */}
              <ProgramCard
                badgeNumber="02 · FAST-TRACK ENGINEERING"
                title="Applied AI Engineering — Fast-Track"
                tagline="Engineer complete AI systems in 7 focused months."
                description="The streamlined 7-month version of our Applied AI Engineering Program. Covers all 6 technical phases — from Python, PostgreSQL, and MLflow to PyTorch, Transformers, RAG, and Dockerized MLOps — at a flat PKR 5,000/month."
                duration="7 Months"
                trackType="Fast-Track"
                tuitionBadge="PKR 5,000 / Mo"
                outcome="Six progressive AI capstones across PostgreSQL, EDA, MLflow, fine-tuned Transformers, RAG backends, and monitored cloud deployments."
                href="/programs/applied-ai-engineering-fast-track"
                formUrl="https://docs.google.com/forms/d/e/1FAIpQLSc8N15slSrE-VQpqqkPzJP1behAmdR3Nxtj65_sFdbbw8DKYg/viewform"
                structureHref="/programs/applied-ai-engineering-fast-track#engineering-journey"
                feeHref="/programs/applied-ai-engineering-fast-track#program-investment"
              />

              {/* Card 03: Applied AI Engineering (12.5 Months) */}
              <ProgramCard
                badgeNumber="03 · COMPREHENSIVE ENGINEERING"
                title="Applied AI Engineering Program"
                tagline="Build the technical foundation to engineer AI systems."
                description="Our original 12.5-month, deep project-driven program for students and early-career learners who want extended time per phase to build, integrate, deploy, and maintain complete AI systems."
                duration="12.5 Months"
                trackType="Technical Track"
                tuitionBadge="PKR 99,000 Total"
                outcome="A comprehensive portfolio of progressively more advanced AI projects covering data, machine learning, deep learning, NLP, LLM engineering, and deployment."
                href="/programs/applied-ai-engineering"
                formUrl="https://forms.gle/YQ1kiyvqYiu8TAho9"
                structureHref="/programs/applied-ai-engineering#engineering-journey"
                feeHref="/programs/applied-ai-engineering#program-investment"
              />
            </div>
          </section>

          {/* Section 3: Which Program Is Right For You? */}
          <section className="space-y-10">
            <div>
              <SectionLabel>Find Your Path</SectionLabel>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Which Program Is Right For You?
              </h2>
              <p className="mt-3 max-w-3xl text-sm text-muted-foreground sm:text-base">
                Compare our three programs across duration, monthly investment, entry prerequisites, and engineering depth to choose the best fit.
              </p>
            </div>

            <ProgramComparison />
          </section>

          {/* Section 4: How Our Programs Work */}
          <section className="space-y-10">
            <div>
              <SectionLabel>Learning Model</SectionLabel>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Learn. Build. Review. Improve.
              </h2>
            </div>

            <LearningModel />
          </section>

          {/* Section 5: Final CTA */}
          <section className="rounded-2xl border border-border bg-card p-8 text-center sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Ready to Start Building?
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Choose the program that matches your current level and timeline, and start building practical AI skills through guided projects.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link
                  href="/programs/ai-builder"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-muted"
                >
                  AI Builder (5.5 Mo) →
                </Link>
                <Link
                  href="/programs/applied-ai-engineering-fast-track"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-brand-foreground shadow transition-all hover:opacity-90 hover:shadow-lg"
                >
                  Applied AI Fast-Track (7 Mo) →
                </Link>
                <Link
                  href="/programs/applied-ai-engineering"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-muted"
                >
                  Applied AI (12.5 Mo) →
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
