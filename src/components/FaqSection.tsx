import {Plus} from 'lucide-react';
import {useState} from 'react';
import {type SiteCopy} from '../data/content';

interface FaqSectionProps {
  copy: SiteCopy;
}

export function FaqSection({copy}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(copy.faq.items[0]?.id ?? null);

  return (
    <section
      id="perguntas"
      className="relative w-full bg-[var(--surface)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:px-16">
        <div className="lg:col-span-4">
          <h2 className="text-balance font-display text-[clamp(2.3rem,4.2vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[var(--ink)]">
            {copy.faq.title}
          </h2>
        </div>

        <div className="space-y-4 lg:col-span-8">
          {copy.faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[var(--bg)] transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left sm:gap-6 sm:px-6 sm:py-6 md:px-8 md:py-7"
                >
                  <span className="font-display text-[21px] font-medium leading-[1.2] text-[var(--ink)] sm:text-[24px] md:text-[28px]">
                    {item.question}
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-[var(--crimson)] transition-transform duration-200 dark:text-[#A62A3E] ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  hidden={!isOpen}
                  className="px-6 pb-7 md:px-8 md:pb-8"
                >
                  <p className="max-w-[660px] font-body text-[16px] leading-[1.72] text-[var(--ink-secondary)]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
