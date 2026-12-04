import { useEffect, useState } from 'react';

export type Lang = 'en' | 'zh';

export function useLang(): Lang {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const read = (): Lang =>
      document.documentElement.dataset.lang === 'zh' ? 'zh' : 'en';

    setLang(read());

    const obs = new MutationObserver(() => {
      setLang(read());
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-lang'],
    });

    return () => obs.disconnect();
  }, []);

  return lang;
}
