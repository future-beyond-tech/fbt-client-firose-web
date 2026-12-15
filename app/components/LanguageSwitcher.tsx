'use client';

import { ChevronDown, Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { locales, localeNames, type Locale } from '@/i18n/routing';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('nav');

  return (
    <label className="relative inline-flex min-h-11 max-w-full items-center rounded-full border border-[#20372c33] bg-[#fffdf8] text-[#20372c]">
      <Languages size={16} aria-hidden="true" className="pointer-events-none absolute left-2.5" />
      <select
        aria-label={t('selectLanguage')}
        value={locale}
        onChange={(event) => {
          const nextLocale = event.target.value as Locale;
          const { search, hash } = window.location;
          router.replace(pathname + search + hash, { locale: nextLocale });
        }}
        className="min-h-11 max-w-[7rem] cursor-pointer appearance-none rounded-full py-1 pl-8 pr-6 text-xs font-semibold"
      >
        {locales.map((loc) => <option key={loc} value={loc} lang={loc}>{localeNames[loc]}</option>)}
      </select>
      <ChevronDown size={13} aria-hidden="true" className="pointer-events-none absolute right-2" />
    </label>
  );
}
