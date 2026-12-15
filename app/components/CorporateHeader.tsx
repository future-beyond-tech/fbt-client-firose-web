'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { divisionCatalog, getDivisionPageHref } from '@/app/lib/divisions';
import FiroseMark from '@/app/components/FiroseMark';
import LanguageSwitcher from '@/app/components/LanguageSwitcher';

const NAV_ITEMS = [
  ['/', 'home'],
  ['/about', 'about'],
  ['/leadership', 'leadership'],
  ['/manufacturing-quality', 'manufacturingQuality'],
  ['/business-with-us', 'businessWithUs'],
  ['/brochure', 'brochure'],
  ['/contact', 'contact'],
] as const;

const navLink = 'inline-flex min-h-11 items-center gap-1 rounded-full border border-transparent px-3 text-sm font-semibold text-[#20372c] hover:bg-[#e4e9de] aria-[current=page]:bg-[#20372c] aria-[current=page]:text-[#f8f5ee]';
const listLink = 'flex min-h-11 items-center rounded-lg px-3 py-2 leading-snug text-[#20372c] hover:bg-[#e4e9de] aria-[current=page]:bg-[#20372c] aria-[current=page]:text-[#f8f5ee]';

function Header({ pathname }: { pathname: string }) {
  const t = useTranslations('nav');
  const common = useTranslations('common');
  const [open, setOpen] = useState<'mobile' | 'divisions' | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const divisionsButton = useRef<HTMLButtonElement>(null);
  const active = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href + '/'));

  useEffect(() => {
    if (!open) return;
    function closeOnOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(null);
      (open === 'mobile' ? mobileButton : divisionsButton).current?.focus();
    }
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  function items(from: number, to?: number, mobile = false) {
    return NAV_ITEMS.slice(from, to).map(([href, key]) => (
      <Link key={href} href={href} onClick={() => setOpen(null)}
        aria-current={pathname === href ? 'page' : undefined}
        className={`${mobile ? listLink : navLink} ${active(href) && pathname !== href ? 'bg-[#e4e9de]' : ''} ${key === 'contact' ? 'border-[#20372c]/45' : ''}`}>
        {t(key)}
      </Link>
    ));
  }

  function divisions() {
    return (
      <>
        <Link href="/brands" aria-current={pathname === '/brands' ? 'page' : undefined} className={listLink} onClick={() => setOpen(null)}>
          {t('ourDivisions')}
        </Link>
        {divisionCatalog.map((division) => {
          const href = getDivisionPageHref(division);
          return <Link key={division.id} href={href} aria-current={pathname === href ? 'page' : undefined}
            className={listLink} onClick={() => setOpen(null)}>{division.name}</Link>;
        })}
      </>
    );
  }

  return (
    <header ref={header} className="sticky top-0 z-[60] border-b border-[#20372c24] bg-[#f8f5eef5] backdrop-blur-xl">
      <div className="mx-auto flex min-h-[74px] w-[min(1240px,calc(100%_-_1.25rem))] items-center justify-between gap-2.5 py-2 md:w-[min(1240px,calc(100%_-_2rem))]">
        <Link href="/" onClick={() => setOpen(null)} className="inline-flex shrink-0 items-center gap-2.5 rounded-xl text-[#20372c]">
          <FiroseMark inHeader />
          <span className="grid gap-1 font-semibold uppercase leading-none">
            <span className="text-base tracking-[0.16em]">Firose</span>{' '}
            <span className="text-[10px] tracking-[0.15em]">Enterprises</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 xl:hidden">
          <LanguageSwitcher />
          <button ref={mobileButton} type="button" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[#20372c66] px-2.5 text-sm font-semibold text-[#20372c]"
            aria-expanded={open === 'mobile'} aria-controls="corporate-mobile-nav" aria-label={open === 'mobile' ? t('closeMenu') : t('openMenu')}
            onClick={() => setOpen(open === 'mobile' ? null : 'mobile')}>
            {open === 'mobile' ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span className="hidden sm:inline">{open === 'mobile' ? common('close') : common('menu')}</span>
          </button>
        </div>

        <nav className="hidden flex-wrap items-center justify-end gap-0.5 xl:flex" aria-label={t('primaryNavigation')}>
          {items(0, 2)}
          <div className="relative">
            <button ref={divisionsButton} type="button" className={`${navLink} ${active('/brands') || open === 'divisions' ? 'bg-[#e4e9de]' : ''}`}
              aria-controls="corporate-divisions-menu" aria-expanded={open === 'divisions'}
              onClick={() => setOpen(open === 'divisions' ? null : 'divisions')}>
              {t('ourDivisions')} <ChevronDown size={15} aria-hidden="true" />
            </button>
            <div id="corporate-divisions-menu" hidden={open !== 'divisions'} className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-[#20372c2e] bg-[#fffdf8] p-2 shadow-xl">
              {divisions()}
            </div>
          </div>
          {items(2)}
          <LanguageSwitcher />
        </nav>
      </div>

      <nav id="corporate-mobile-nav" hidden={open !== 'mobile'} className="max-h-[calc(100dvh-74px)] overflow-y-auto overscroll-contain border-t border-[#20372c22] bg-[#fffdf8] shadow-lg xl:hidden" aria-label={t('mobilePrimaryNavigation')}>
        <div className="mx-auto grid max-w-xl gap-1 px-3 py-3">
          {items(0, 2, true)}
          <details className="rounded-xl border border-[#20372c24] bg-[#e4e9de55]" open={active('/brands') || undefined}>
            <summary className="min-h-11 cursor-pointer rounded-xl px-3 py-2.5 font-semibold">{t('ourDivisions')}</summary>
            <div className="grid gap-0.5 px-2 pb-2">{divisions()}</div>
          </details>
          {items(2, undefined, true)}
        </div>
      </nav>
    </header>
  );
}

export default function CorporateHeader() {
  const pathname = usePathname();
  const locale = useLocale();
  return <Header key={locale + pathname} pathname={pathname} />;
}
