import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { profile, projects } from '../data/portfolio';
import { lockScroll } from '../lib/scroll';
import SectionLabel from './ui/SectionLabel';

function AirlinePreview() {
  return (
    <div className="flex h-full min-h-[340px] flex-col justify-between bg-surface p-6 sm:p-8 lg:p-10">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[9px] tracking-[0.17em] text-muted uppercase">Operations overview</span>
        <span className="font-mono text-[9px] tracking-[0.13em] text-accent">OCT 2026</span>
      </div>
      <div className="mt-8">
        <p className="text-sm text-muted">National on-time operations</p>
        <p className="mt-2 text-[clamp(3.5rem,7vw,5.7rem)] leading-none font-medium tracking-[-0.075em]">79.8<span className="text-[2rem] text-muted">%</span></p>
        <p className="mt-3 text-sm text-accent">+3.2 percentage points from September</p>
      </div>
      <div className="mt-8 rounded-xl border border-line bg-bg px-4 pt-4 pb-3">
        <svg viewBox="0 0 440 120" className="h-auto w-full" role="img" aria-label="Monthly national on-time operations trend from January through October 2026">
          <path d="M 4 92 H 436 M 4 58 H 436 M 4 24 H 436" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 6" fill="none" />
          <path d="M 8 71 L 55 50 L 102 82 L 149 45 L 196 57 L 243 84 L 290 109 L 337 93 L 384 65 L 432 39" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="432" cy="39" r="4" fill="var(--accent)" />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[9px] tracking-[0.1em] text-faint">
          <span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>OCT</span>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
        <div>
          <p className="text-2xl font-medium tracking-[-0.05em]">16.18 pp</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">Carrier punctuality spread</p>
        </div>
        <div>
          <p className="text-2xl font-medium tracking-[-0.05em]">44.99%</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">Delay minutes linked to late aircraft</p>
        </div>
      </div>
    </div>
  );
}

function CaseStudy({ onClose }: { onClose: () => void }) {
  const project = projects[0];
  useEffect(() => {
    lockScroll(true);
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/45 p-0 sm:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" onClick={onClose} aria-label="Close case study" className="absolute inset-0 cursor-default" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        className="relative max-h-[94svh] w-full max-w-[980px] overflow-y-auto rounded-t-2xl border border-line bg-bg p-5 shadow-[var(--shadow)] sm:rounded-2xl sm:p-9"
        initial={{ y: 28 }}
        animate={{ y: 0 }}
        exit={{ y: 20 }}
        transition={{ duration: 0.25 }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="font-mono text-[9px] tracking-[0.17em] text-accent uppercase">Featured case study · 2026</p>
            <h2 id="case-title" className="mt-2 max-w-[740px] text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.06em]">{project.title}</h2>
          </div>
          <button ref={(node) => node?.focus()} type="button" onClick={onClose} aria-label="Close case study" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line">
            <X size={16}/>
          </button>
        </div>
        <p className="mt-6 max-w-[72ch] leading-relaxed text-muted">{project.summary}</p>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="bg-surface p-4 sm:p-5">
              <dd className="text-2xl font-medium tracking-[-0.05em]">{metric.value}</dd>
              <dt className="mt-2 text-xs leading-relaxed text-muted">{metric.label}</dt>
            </div>
          ))}
        </dl>
        <div className="mt-9 grid gap-8 md:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase">Tools used</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tool) => <li key={tool} className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted">{tool}</li>)}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase">Analysis work</p>
            <ul className="mt-3 space-y-3">
              {project.contribution.map((item, index) => (
                <li key={item} className="flex gap-3 border-t border-line pt-3 text-sm leading-relaxed">
                  <span className="font-mono text-[10px] text-accent">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-line pt-6">
          <p className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase">Scope note</p>
          <p className="mt-2 max-w-[75ch] text-sm leading-relaxed text-muted">This case study uses published aggregate BTS / U.S. DOT tables for reportable U.S. domestic operations through October 2026. Delay attribution is descriptive, not proof of causation. The repository documents source coverage and limitations.</p>
        </div>
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg">
          <Github size={15}/> View GitHub profile <ArrowUpRight size={14}/>
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(false);
  const project = projects[0];
  if (!project) return null;

  return (
    <section id="projects" className="px-4 py-20 md:px-8 md:py-28" aria-labelledby="projects-title">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <SectionLabel index="03">Featured project</SectionLabel>
          <span className="font-mono text-[9px] tracking-[0.15em] text-muted uppercase">One focused case study</span>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-line bg-bg lg:grid-cols-[.9fr_1.1fr]">
          <AirlinePreview />
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="font-mono text-[9px] tracking-[0.16em] text-accent uppercase">{project.kind}</p>
            <h2 id="projects-title" className="mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.06em]">{project.title}</h2>
            <p className="mt-5 max-w-[58ch] text-sm leading-[1.8] text-muted">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tool) => <span key={tool} className="rounded-full border border-line px-3 py-1.5 text-[10px] text-muted">{tool}</span>)}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a href="/?view=airline-project" className="inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-medium transition-colors hover:text-accent">
                View project visuals <ArrowUpRight size={14}/>
              </a>
              <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
                Read project notes
              </button>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
                <Github size={14}/> GitHub profile
              </a>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>{open && <CaseStudy onClose={() => setOpen(false)}/>}</AnimatePresence>
    </section>
  );
}
