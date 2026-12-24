import {type SiteCopy} from '../data/content';
import {getActiveStrataCount} from '../utils/logic';
import {EvolithMark} from './EvolithMark';

interface MonolithProgressProps {
  progress: number;
  copy: SiteCopy;
  isDark: boolean;
  reducedMotion: boolean;
}

export function MonolithProgress({
  progress,
  copy,
  isDark,
  reducedMotion,
}: MonolithProgressProps) {
  const activeStrata = getActiveStrataCount(progress);
  const percent = Math.round(progress * 100);

  const handleBackToTop = () => {
    window.scrollTo({top: 0, behavior: reducedMotion ? 'auto' : 'smooth'});
  };

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      aria-label={`${copy.nav.progressLabel} ${percent}%. ${copy.nav.backToTopAria}`}
      title={`${copy.nav.progressLabel}: ${percent}%`}
      className="fixed bottom-5 right-5 z-30 hidden cursor-pointer flex-col items-center gap-2 bg-[var(--header-bg)] p-2.5 transition-opacity duration-300 hover:opacity-100 sm:flex"
      style={{opacity: progress > 0.03 ? 0.96 : 0.82}}
    >
      <EvolithMark size={28} tone={isDark ? 'dark' : 'light'} />
      <div className="flex w-7 flex-col gap-[3px]" aria-hidden="true">
        {[4, 3, 2, 1].map((layer) => (
          <span
            key={layer}
            className="block h-[2px] w-full transition-colors duration-300"
            style={{
              backgroundColor:
                layer <= activeStrata ? '#8E2233' : 'var(--line-soft)',
            }}
          />
        ))}
      </div>
      <span className="font-mono-label text-[10px] tracking-[0.14em] tabular-nums text-[var(--ink-secondary)]">
        {percent}%
      </span>
    </button>
  );
}
