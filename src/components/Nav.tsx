import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock3, Moon, Sun } from 'lucide-react';
import { navItems, profile } from '../data/portfolio';
import { scrollToId, lockScroll } from '../lib/scroll';
import { useActiveSection } from '../lib/useActiveSection';
import { setAutoTheme, useTheme, useThemeMode } from '../lib/theme';

export default function Nav() {
  const active = useActiveSection();
  const theme = useTheme();
  const mode = useThemeMode();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    lockScroll(open);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 180 : 0);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[65] border-b border-line/70 bg-bg/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-5 px-4 py-4 pr-24 md:px-8 md:py-5 md:pr-36">
          <a href="#home" onClick={go('home')} aria-label="Venkat Ramana Nemani — home" className="flex items-center gap-3">
            <span className="font-serif text-[1.55rem] leading-none tracking-[-0.06em]">VN<span className="text-accent">.</span></span>
            <span className="hidden text-sm font-medium text-muted sm:block">Venkat Ramana Nemani</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={active === item.id ? 'page' : undefined}
                    className={`relative py-2 text-[13px] transition-colors hover:text-fg after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent after:transition-transform ${active === item.id ? 'text-fg after:scale-x-100' : 'text-muted after:scale-x-0'}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {mode === 'auto' ? (
              <span className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[9px] tracking-[0.14em] text-muted sm:inline-flex" title="Theme follows Hyderabad local time">
                <Clock3 size={12} /> AUTO
              </span>
            ) : (
              <button
                type="button"
                onClick={setAutoTheme}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12px] text-muted transition-colors hover:border-accent hover:text-fg"
                title="Return to automatic day and night theme"
              >
                <Clock3 size={13} /> <span className="hidden sm:inline">Use auto</span><span className="sm:hidden">Auto</span>
              </button>
            )}
            <span className="hidden h-4 w-px bg-line md:block" />
            <span className="hidden items-center gap-1.5 text-[11px] text-muted md:flex" aria-label={`Current theme: ${theme}`}>
              {theme === 'light' ? <Sun size={13} /> : <Moon size={13} />}
            </span>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-fg md:hidden"
            >
              <span className="relative h-3.5 w-4">
                <span className={`absolute left-0 h-px w-4 bg-current transition-all ${open ? 'top-[7px] rotate-45' : 'top-[4px]'}`} />
                <span className={`absolute left-0 h-px w-4 bg-current transition-all ${open ? 'top-[7px] -rotate-45' : 'top-[10px]'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[64] flex flex-col justify-center bg-bg px-6 pb-10 pt-24 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-line border-y border-line">
                {navItems.map((item, index) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} onClick={go(item.id)} className="flex items-center justify-between py-4 text-2xl tracking-[-0.04em]">
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] tracking-normal text-muted">0{index + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5">{profile.email}<ArrowUpRight size={13}/></a>
              {mode !== 'auto' && <button type="button" onClick={() => { setAutoTheme(); setOpen(false); }} className="underline underline-offset-4">Return to automatic theme</button>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
