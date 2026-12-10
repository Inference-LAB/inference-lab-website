import type { Metadata } from 'next'
import { AppliedAIProgramView } from '@/components/programs/applied-ai-program-view'
import { appliedAIFastTrackData } from '@/data/programs/applied-ai-fast-track'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export const metadata: Metadata = {
  title: 'Applied AI Engineering — Fast-Track (7 Months)',
  description:
    'A focused 7-month, 6-phase AI engineering program in Pakistan (PKR 5,000/month, PKR 35,000 total). Master Python, PostgreSQL, MLflow, PyTorch, Transformers, RAG, and MLOps with live weekend mentorship.',
  keywords: [
    'Applied AI Engineering Fast-Track',
    '7 month AI engineering program Pakistan',
    'AI engineering course Pakistan',
    'LLM RAG engineering course Pakistan',
    'MLOps Docker course Pakistan',
    'affordable AI course PKR 5000',
    'PyTorch Transformers course Multan Lahore Islamabad Karachi',
    'INFERENCE Lab programs',
  ],
  alternates: {
    canonical: 'https://www.inference-lab.org/programs/applied-ai-engineering-fast-track',
  },
  openGraph: {
    title: 'Applied AI Engineering — Fast-Track (7 Months) · INFERENCE Lab',
    description:
      'Streamlined 7-month version of our Applied AI Engineering Program. 6 phases, PKR 5,000/month (PKR 35,000 total), small cohorts, and 6 production AI capstones.',
    url: 'https://www.inference-lab.org/programs/applied-ai-engineering-fast-track',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Applied AI Engineering — Fast-Track (7 Months) · INFERENCE Lab',
    description:
      'Master Python engineering, MLflow, PyTorch, Transformers, RAG, and MLOps in 7 focused months at PKR 5,000/month.',
  },
}

export default function AppliedAIFastTrackPage() {
  return (
    <AppliedAIProgramView
      data={appliedAIFastTrackData}
      canonicalUrl="https://www.inference-lab.org/programs/applied-ai-engineering-fast-track"
      timeRequiredIso="P7M"
      priceNumeric="35000"
      credentialName="Applied AI Engineer (Fast-Track) Certificate"
      heroShortName="Applied AI Fast-Track"
      journeyHeading="The 7-Month Journey"
      sisterTrackCallout={{
        label: 'Want the Extended 12.5-Month Pace?',
        description:
          'Prefer more time per phase for deeper statistical analysis, SQLAlchemy ORM, Qdrant, and multi-step agent memory? Explore our original 12.5-month flagship track.',
        linkText: 'View 12.5-Month Program',
        href: '/programs/applied-ai-engineering',
      }}
      cta={{
        heading: 'Ready to Build Production AI in 7 Months?',
        description:
          'Join the Applied AI Engineering — Fast-Track cohort and ship six progressively stronger AI systems from PostgreSQL and MLflow to RAG and Dockerized MLOps.',
        primaryBtnText: 'Apply to Fast-Track',
        secondaryBtnText: 'Compare All 3 Programs',
        secondaryBtnUrl: '/curriculum',
        metadata: ['7 Months', '6 Phases', 'PKR 5,000 / Mo', 'Project-Based', 'Mentor-Guided'],
      }}
    />
  )
}
