import {type SiteCopy} from '../data/content';

interface DevelopmentNoteProps {
  copy: SiteCopy;
}

export function DevelopmentNote({copy}: DevelopmentNoteProps) {
  return (
    <section
      id="desenvolvimento"
      className="relative w-full bg-[var(--bg)] py-20 transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto max-w-[820px] px-5 md:px-10">
        <p className="font-display text-[clamp(1.45rem,2.4vw,2rem)] font-normal leading-[1.45] text-[var(--ink-secondary)]">
          {copy.development.text}
        </p>
      </div>
    </section>
  );
}
