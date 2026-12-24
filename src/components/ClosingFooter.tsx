import {type FormEvent, useRef, useState} from 'react';
import {ASSETS, SOCIAL_LINKS, type SiteCopy} from '../data/content';
import {useSectionViewportProgress} from '../hooks/useScrollHooks';
import {validateEmail} from '../utils/logic';
import {EvolithLockup} from './EvolithMark';

interface ClosingFooterProps {
  copy: SiteCopy;
  isDark: boolean;
  reducedMotion: boolean;
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[20px] w-[20px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" />
      <path d="M8 10.5V16.5" />
      <circle cx="8" cy="7.5" r="0.95" fill="currentColor" stroke="none" />
      <path d="M12 16.5V10.5" />
      <path d="M12 12.6c0-1.4 1-2.3 2.3-2.3s2.2.9 2.2 2.4v3.8" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[20px] w-[20px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 6.5L12 13l9-6.5" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[20px] w-[20px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M4.5 4h3.6l11.4 16h-3.6L4.5 4z" />
      <path d="M19.5 4L4.5 20" />
    </svg>
  );
}

export function ClosingFooter({copy, isDark, reducedMotion}: ClosingFooterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progress = useSectionViewportProgress(sectionRef);
  const [email, setEmail] = useState('');
  const [errorKey, setErrorKey] = useState<'empty' | 'invalid' | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const bgOffset = reducedMotion ? 0 : (progress - 0.5) * -42;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const status = validateEmail(email);
    if (status === 'empty') {
      setErrorKey('empty');
      return;
    }
    if (status === 'invalid') {
      setErrorKey('invalid');
      return;
    }
    setErrorKey(null);
    setSubmittedEmail(email.trim());
  };

  const iconLinkClass =
    'inline-flex h-11 w-11 shrink-0 items-center justify-center text-[#120A10] transition-colors duration-200 hover:text-[#8E2233] focus-visible:text-[#8E2233] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2233] dark:text-[#EDE6DA] dark:hover:text-[#A62A3E] dark:focus-visible:text-[#A62A3E] dark:focus-visible:outline-[#A62A3E]';

  const contactLinks = [
    {
      id: 'linkedin',
      href: SOCIAL_LINKS.linkedin,
      label: copy.footer.linkedinAria,
      external: true,
      icon: <LinkedInIcon />,
    },
    {
      id: 'email',
      href: SOCIAL_LINKS.email,
      label: copy.footer.emailAria,
      external: false,
      icon: <EmailIcon />,
    },
    {
      id: 'github',
      href: SOCIAL_LINKS.github,
      label: copy.footer.githubAria,
      external: true,
      icon: <GitHubIcon />,
    },
    {
      id: 'x',
      href: SOCIAL_LINKS.x,
      label: copy.footer.xAria,
      external: true,
      icon: <XIcon />,
    },
  ];

  return (
    <section
      id="acompanhar"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#EDE6DA] text-[#120A10] transition-colors duration-300 dark:bg-[#120A10] dark:text-[#EDE6DA]"
    >
      <img
        src={ASSETS.previewEclipse}
        alt={copy.closing.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        className="pointer-events-none absolute inset-x-0 -top-12 -bottom-12 h-[calc(100%+6rem)] w-full object-cover object-[center_26%] will-change-transform"
        style={{
          transform: `translate3d(0, ${bgOffset.toFixed(2)}px, 0)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(18,10,16,0.4) 0%, rgba(18,10,16,0.2) 36%, rgba(18,10,16,0.72) 60%, rgba(18,10,16,0.93) 80%, #120A10 96%)'
            : 'linear-gradient(180deg, rgba(237,230,218,0.82) 0%, rgba(237,230,218,0.68) 36%, rgba(237,230,218,0.94) 66%, #EDE6DA 84%, #EDE6DA 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[96svh] max-w-[1440px] flex-col justify-between px-5 pt-28 pb-16 md:px-10 md:pt-52 md:pb-16 lg:px-16">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="text-balance font-display text-[clamp(2.4rem,9.5vw,5.4rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[#120A10] dark:text-[#EDE6DA]">
            {copy.closing.titleLead}
            <em className="italic font-normal">{copy.closing.titleItalic}</em>
          </h2>

          <p className="mx-auto mt-6 max-w-[460px] font-body text-[17px] leading-[1.68] text-[#47373E] dark:text-[#B9A7AC]">
            {copy.closing.body}
          </p>

          <div className="mx-auto mt-10 max-w-[520px]">
            {submittedEmail ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#E7DFD3] px-7 py-7 text-center dark:bg-[#1B1018]"
              >
                <p className="font-display text-[28px] italic font-medium text-[#120A10] dark:text-[#EDE6DA]">
                  {copy.closing.confirmationTitle}
                </p>
                <p className="mt-3 font-body text-[15px] leading-[1.7] text-[#47373E] dark:text-[#B9A7AC]">
                  {copy.closing.confirmationBody}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedEmail(null);
                    setEmail('');
                  }}
                  className="mt-6 min-h-[40px] cursor-pointer font-mono-label text-[11px] tracking-[0.16em] text-[#120A10] underline decoration-[#8E2233] decoration-[2px] underline-offset-4 transition-opacity hover:opacity-80 dark:text-[#EDE6DA]"
                >
                  {copy.closing.changeEmail}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-4 sm:flex-row sm:items-stretch"
              >
                <label htmlFor="preview-email" className="sr-only">
                  {copy.closing.emailLabel}
                </label>
                <input
                  id="preview-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errorKey) setErrorKey(null);
                  }}
                  placeholder={copy.closing.emailPlaceholder}
                  aria-invalid={errorKey !== null}
                  aria-describedby={errorKey ? 'preview-email-error' : undefined}
                  className="min-h-[52px] flex-1 border-b border-[#120A10]/35 bg-[#E7DFD3] px-5 font-body text-[15px] text-[#120A10] placeholder:text-[#6C5A61] focus:border-[#8E2233] focus:outline-none dark:border-[#EDE6DA]/40 dark:bg-[#1B1018] dark:text-[#EDE6DA] dark:placeholder:text-[#B9A7AC]/70"
                />
                <button
                  type="submit"
                  className="min-h-[52px] shrink-0 cursor-pointer bg-[#8E2233] px-8 font-body text-[14px] font-medium tracking-[0.02em] text-[#EDE6DA] transition-colors duration-200 hover:bg-[#A62A3E]"
                >
                  {copy.closing.submit}
                </button>
              </form>
            )}

            {errorKey && (
              <p
                id="preview-email-error"
                role="alert"
                className="mt-3 text-left font-body text-[13px] text-[#8E2233] dark:text-[#EDE6DA]"
              >
                {errorKey === 'empty'
                  ? copy.closing.errorEmpty
                  : copy.closing.errorInvalid}
              </p>
            )}
          </div>
        </div>

        {/* Footer with official Google Flow horizontal lockup PNG (transparent bg) */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-8 pb-4 sm:mt-28 sm:flex-row sm:items-end sm:pb-0">
          <div className="flex flex-col gap-3">
            <EvolithLockup alt={copy.footer.lockupAlt} tone={isDark ? 'dark' : 'light'} />
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
              <p className="font-display text-[22px] italic text-[#47373E] dark:text-[#B9A7AC]">
                {copy.footer.signature}
              </p>
              <p className="font-mono-label text-[11px] tracking-[0.12em] text-[#6C5A61] dark:text-[#B9A7AC]/80">
                {copy.footer.credit}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end sm:pr-20">
            <nav
              aria-label={copy.footer.socialLabel}
              className="-ml-3 flex items-center gap-1 sm:ml-0 sm:gap-2"
            >
              {contactLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  data-contact-link={item.id}
                  className={iconLinkClass}
                >
                  {item.icon}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </section>
  );
}
