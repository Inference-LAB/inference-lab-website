import type { Metadata } from 'next'
import { AppliedAIProgramView } from '@/components/programs/applied-ai-program-view'
import { appliedAIData } from '@/data/programs/applied-ai'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export const metadata: Metadata = {
  title: 'Applied AI Engineering Program',
  description:
    'A 12.5-month, project-driven program progressing from Python engineering through production AI systems. 6 phases, small cohorts, and public GitHub portfolio.',
  alternates: { canonical: 'https://www.inference-lab.org/programs/applied-ai-engineering' },
  openGraph: {
    title: 'Applied AI Engineering Program · INFERENCE Lab',
    description:
      'A 12.5-month, project-driven program progressing from Python engineering through production AI systems. 6 phases, small cohorts, and public GitHub portfolio.',
    url: 'https://www.inference-lab.org/programs/applied-ai-engineering',
  },
}

export default function AppliedAIEngineeringPage() {
  return (
    <AppliedAIProgramView
      data={appliedAIData}
      canonicalUrl="https://www.inference-lab.org/programs/applied-ai-engineering"
      timeRequiredIso="P12.5M"
      priceNumeric="99000"
      credentialName="Applied AI Engineer Certificate"
      heroShortName="Applied AI"
      journeyHeading="The 12.5-Month Journey"
      sisterTrackCallout={{
        label: 'Looking for a Shorter Timeline?',
        description:
          'We also offer a 7-month Fast-Track edition of Applied AI Engineering covering all 6 phases at PKR 5,000/month (PKR 35,000 total).',
        linkText: 'View 7-Month Fast-Track',
        href: '/programs/applied-ai-engineering-fast-track',
      }}
      cta={{
        heading: 'Ready to Engineer AI Systems?',
        description:
          'Build the technical foundation to move from experimenting with AI to engineering complete, production-grade AI systems.',
        primaryBtnText: 'Apply to Applied AI Engineering',
        secondaryBtnText: 'Explore 7-Month Fast-Track',
        secondaryBtnUrl: '/programs/applied-ai-engineering-fast-track',
        metadata: ['12.5 Months', '6 Phases', 'Project-Based', 'Mentor-Guided'],
      }}
    />
  )
}
