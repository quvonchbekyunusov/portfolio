'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { ChangeEvent } from 'react';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function onSelectChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value;
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div className="relative inline-flex items-center">
      <Globe className="absolute left-2 h-4 w-4 text-gray-400 pointer-events-none" />
      <select
        defaultValue={locale}
        onChange={onSelectChange}
        className="appearance-none bg-transparent hover:bg-white/5 border border-white/10 text-sm rounded-md py-1.5 pl-8 pr-6 text-gray-200 cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
      >
        <option value="en" className="bg-background text-foreground">EN</option>
        <option value="ru" className="bg-background text-foreground">RU</option>
        <option value="uz" className="bg-background text-foreground">UZ</option>
      </select>
      <div className="absolute right-2 pointer-events-none text-gray-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </div>
    </div>
  );
}
