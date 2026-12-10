import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function ProgramComparison() {
  const comparisonData = [
    {
      metric: 'Duration',
      aiBuilder: '5.5 months*',
      fastTrack: '7 months',
      appliedAi: '12.5 months',
    },
    {
      metric: 'Tuition (Total)',
      aiBuilder: 'PKR 41,000 (PKR 36,900 bundle)',
      fastTrack: 'PKR 35,000 (phase-by-phase)',
      appliedAi: 'PKR 99,000 (phase-by-phase)',
    },
    {
      metric: 'Monthly Rate',
      aiBuilder: 'PKR 5,000 – 7,000 / mo',
      fastTrack: 'PKR 5,000 / mo (flat)',
      appliedAi: 'PKR 6,000 – 10,000 / mo',
    },
    {
      metric: 'Best for',
      aiBuilder: 'Beginners & non-coding product builders',
      fastTrack: 'CS/AI students, grads & devs on a focused timeline',
      appliedAi: 'Learners seeking maximum depth & extended practice',
    },
    {
      metric: 'Entry point',
      aiBuilder: 'No prior coding experience required',
      fastTrack: 'Basic Python & programming fundamentals',
      appliedAi: 'Basic Python & programming fundamentals',
    },
    {
      metric: 'Primary goal',
      aiBuilder: 'Build and ship a live AI-powered product',
      fastTrack: 'Master core AI engineering stack in 7 months',
      appliedAi: 'Master full AI systems engineering in depth',
    },
    {
      metric: 'Learning path',
      aiBuilder: 'Python → FastAPI → React → AI/RAG → Deploy',
      fastTrack: 'Engineering → Data → ML → DL/NLP → LLMs/RAG → MLOps',
      appliedAi: 'Engineering → Data → ML → DL/NLP → LLMs/RAG → MLOps (extended)',
    },
    {
      metric: 'Main outcome',
      aiBuilder: 'Live AI-powered product & Demo Day',
      fastTrack: '6 verifiable capstones + deployed MLOps AI service',
      appliedAi: 'Comprehensive 6-phase AI engineering portfolio',
    },
    {
      metric: 'Next step',
      aiBuilder: 'Freelancing, startups, or Applied AI Engineering',
      fastTrack: 'AI/ML roles, FYPs, remote engineering, or research',
      appliedAi: 'Senior AI/ML engineering, research, or specialization',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Comparison Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-border bg-muted/60 font-mono text-xs uppercase tracking-wider">
                <th className="py-4 pl-6 pr-4 font-semibold text-muted-foreground w-[18%]">
                  Feature
                </th>
                <th className="py-4 px-4 font-semibold text-foreground w-[27%]">
                  AI Builder Program
                </th>
                <th className="py-4 px-4 font-semibold text-brand w-[28%]">
                  Applied AI — Fast-Track
                </th>
                <th className="py-4 pl-4 pr-6 font-semibold text-foreground w-[27%]">
                  Applied AI Engineering
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs sm:text-sm">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="transition-colors hover:bg-muted/20">
                  <td className="py-3.5 pl-6 pr-4 font-mono text-xs font-semibold uppercase text-muted-foreground">
                    {row.metric}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-foreground">
                    {row.aiBuilder}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-foreground bg-brand/[0.03]">
                    {row.fastTrack}
                  </td>
                  <td className="py-3.5 pl-4 pr-6 font-medium text-foreground">
                    {row.appliedAi}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Guide Cards Below Table */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 space-y-4">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              01 · Starting from Zero?
            </span>
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Start with <strong className="text-foreground">AI Builder (5.5 Mo)</strong> if you&apos;re new to coding and want to build and deploy your first AI-powered web product.
            </p>
          </div>
          <Link
            href="/programs/ai-builder"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-brand hover:underline"
          >
            Explore AI Builder <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-brand/40 bg-brand/5 p-6 space-y-4">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              02 · Want Faster Readiness?
            </span>
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Choose <strong className="text-foreground">Applied AI — Fast-Track (7 Mo)</strong> if you know basic Python and want the full 6-phase engineering stack at PKR 5,000/month.
            </p>
          </div>
          <Link
            href="/programs/applied-ai-engineering-fast-track"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-brand hover:underline"
          >
            Explore 7-Month Fast-Track <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 space-y-4">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
              03 · Want Maximum Depth?
            </span>
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Choose <strong className="text-foreground">Applied AI Engineering (12.5 Mo)</strong> for extended phase duration, deeper statistical/DL rigor, and unhurried mastery.
            </p>
          </div>
          <Link
            href="/programs/applied-ai-engineering"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-foreground hover:underline"
          >
            Explore 12.5-Month Program <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <p className="font-mono text-xs text-muted-foreground text-center">
        Note: AI Builder provides a practical foundation for beginners before moving into either the 7-Month Fast-Track or 12.5-Month Applied AI Engineering track.
      </p>
    </div>
  )
}
