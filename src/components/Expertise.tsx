import { skillCategories } from '../data/portfolio';
import SectionLabel from './ui/SectionLabel';

export default function Expertise() {
  return (
    <section id="expertise" className="px-4 py-20 md:px-8 md:py-28" aria-labelledby="expertise-title">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <SectionLabel index="02">Expertise</SectionLabel>
          <span className="font-mono text-[9px] tracking-[0.15em] text-muted uppercase">Tools &amp; methods</span>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
          {skillCategories.map((category) => (
            <article key={category.id} className="border-t border-line pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-medium tracking-[-0.03em]">{category.title}</h3>
                <span className="font-mono text-[10px] text-faint">{category.index}</span>
              </div>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-muted">{category.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted">{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
