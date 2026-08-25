import rawPages from './keyword-pages.json';

export type KeywordPage = {
  slug:string; keyword:string; category:'Guide'|'Platform and Release'|'Cheats and Mods'|'Keys and Pricing';
  title:string; description:string; source:string; image:string;
};

export const keywordPages = rawPages as KeywordPage[];
export const keywordPageBySlug = Object.fromEntries(keywordPages.map(page=>[page.slug,page])) as Record<string,KeywordPage>;
