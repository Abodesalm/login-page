'use client';

import { usePathname, useRouter } from 'next/navigation';

export default function Lang() {
  const pathname = usePathname();
  const router = useRouter();

  const locale = usePathname().split("/")[1];


  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  function toggleLang() {
    router.push(`/${nextLocale}${pathname.replace(/^\/(ar|en)/, '')}`);
  }

  return (
    <button onClick={toggleLang} className="flex items-center flex-row-reverse gap-2 text-sm text-black cursor-pointer">
      <span className="text-lg text-acent2">🌐</span>
          <span className="">{nextLocale.toUpperCase()==="AR"?"العربية":"English"}</span>
    </button>
  );
}
