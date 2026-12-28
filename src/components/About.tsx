import { stats } from '../data/portfolio';
import SectionLabel from './ui/SectionLabel';
import Reveal from './ui/Reveal';

const STATEMENT =
  'I analyse operational data, investigate quality gaps and build clear reports around the measures that matter — so teams can understand performance and decide what to improve.';

export default function About() {
  return (
    <section id="about" className="px-4 py-20 md:px-8 md:py-28" aria-labelledby="about-title">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <SectionLabel index="01">About</SectionLabel>
          <span className="font-mono text-[9px] tracking-[0.15em] text-muted uppercase">A little about my work</span>
        </div>
        <div className="grid gap-10 py-12 md:grid-cols-[.48fr_1fr] md:gap-16 md:py-16">
          <h2 id="about-title" className="text-[clamp(1.8rem,3vw,2.6rem)] leading-tight tracking-[-0.045em]">
            Curious about the detail. Focused on the decision.
          </h2>
          <p className="max-w-[68ch] text-[clamp(1.15rem,1.8vw,1.55rem)] leading-[1.6] tracking-[-0.02em] text-muted">
            {STATEMENT}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <div className="rounded-xl border border-line bg-surface px-6 py-6 sm:px-8">
                <p className="text-[clamp(2.4rem,4vw,3.6rem)] leading-none font-medium tracking-[-0.065em]">{stat.value.toFixed(stat.decimals)}{stat.suffix}</p>
                <p className="mt-3 text-sm text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
