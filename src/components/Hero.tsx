import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolio';

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: profile.timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h12',
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{time} IST</span>;
}

function FeaturedPreview() {
  return (
    <aside className="rounded-2xl border border-line bg-surface p-5 sm:p-7" aria-label="Featured airline operations analysis preview">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Featured analysis · 01</span>
        <span className="rounded-full bg-bg px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-accent">2026</span>
      </div>
      <div className="mt-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">U.S. airline on-time operations</p>
          <p className="mt-2 text-[3.5rem] leading-none font-medium tracking-[-0.07em]">79.8<span className="text-[1.5rem] text-muted">%</span></p>
          <p className="mt-2 text-xs text-muted">October 2026 · published BTS data</p>
        </div>
        <div className="pb-1 text-right">
          <p className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">vs. September</p>
          <p className="mt-1 text-lg font-medium text-accent">+3.2 pp</p>
        </div>
      </div>
      <div className="mt-7 overflow-hidden rounded-xl border border-line bg-bg px-3 pt-4 pb-2">
        <svg viewBox="0 0 420 112" className="h-auto w-full" role="img" aria-label="Monthly on-time arrival trend from January to October 2026">
          <path d="M 6 82 H 414 M 6 48 H 414 M 6 14 H 414" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 5" fill="none" />
          <path d="M 8 65 L 52 48 L 96 78 L 140 44 L 184 55 L 228 80 L 272 102 L 316 86 L 360 59 L 410 36 L 410 108 L 8 108 Z" fill="var(--glow)" />
          <path d="M 8 65 L 52 48 L 96 78 L 140 44 L 184 55 L 228 80 L 272 102 L 316 86 L 360 59 L 410 36" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="410" cy="36" r="4.5" fill="var(--accent)" />
          <circle cx="410" cy="36" r="8" fill="none" stroke="var(--accent)" strokeOpacity=".24" />
        </svg>
        <div className="mt-1 flex justify-between px-1 font-mono text-[9px] tracking-[0.12em] text-faint">
          <span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>OCT</span>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 divide-x divide-line border-t border-line pt-4">
        <div className="pr-4">
          <p className="text-xl font-medium tracking-[-0.04em]">16.18 pp</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">Punctuality gap across carrier networks</p>
        </div>
        <div className="pl-4">
          <p className="text-xl font-medium tracking-[-0.04em]">44.99%</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">Delay minutes attributed to late aircraft</p>
        </div>
      </div>
    </aside>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative px-4 pb-10 pt-28 sm:pt-32 md:px-8 md:pt-36" aria-label="Introduction">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.08fr_.82fr] lg:gap-20">
        <div className="py-4">
          <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>OPEN TO DATA ANALYST OPPORTUNITIES</span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span>{profile.location}</span>
          </div>

          <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">Venkat Ramana Nemani</p>
          <h1 className="mt-5 max-w-[780px] text-[clamp(3.6rem,8vw,7.2rem)] leading-[0.92] font-medium tracking-[-0.075em]">
            Data, made <span className="font-serif font-normal italic tracking-[-0.045em]">clear.</span>
          </h1>
          <p className="mt-7 max-w-[47ch] text-[clamp(1.05rem,1.45vw,1.2rem)] leading-[1.7] text-muted">
            I work across <span className="text-fg">data quality, KPI reporting and operations analytics</span> — making complex information easier to understand and act on.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">
              View featured work <ArrowDownRight size={15}/>
            </a>
            <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent">
              Download résumé <ArrowUpRight size={14}/>
            </a>
          </div>

          <div className="mt-14 border-t border-line pt-5">
            <p className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase">Working toolkit</p>
            <p className="mt-2 text-sm tracking-wide">SQL <span className="px-1 text-faint">/</span> Python <span className="px-1 text-faint">/</span> Excel <span className="px-1 text-faint">/</span> Power BI</p>
          </div>
        </div>

        <FeaturedPreview />
      </div>

      <div className="mx-auto mt-12 flex max-w-[1180px] flex-wrap items-center justify-between gap-3 border-t border-line pt-4 font-mono text-[9px] tracking-[0.16em] text-muted uppercase">
        <span>Business analysis · Reporting · Data quality</span>
        <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Hyderabad local time <LocalTime /></span>
      </div>
    </section>
  );
}
