'use client';

export function LanguageSelect({ locale }: { locale: 'en' | 'zh-hans' }) {
  return <select aria-label="Language" value={locale} onChange={(event) => {
    const next = event.target.value;
    const path = window.location.pathname;
    window.location.href = next === 'zh-hans'
      ? (path.startsWith('/zh-hans') ? path : `/zh-hans${path}`)
      : path.replace(/^\/zh-hans/, '') || '/';
  }}><option value="en">English</option><option value="zh-hans">中文（简体）</option></select>;
}
