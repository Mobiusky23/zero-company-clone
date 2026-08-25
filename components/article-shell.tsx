import type { ReactNode } from 'react';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import type { Locale } from '@/data/site-content';

export function ArticleShell({locale='en',eyebrow,title,date,children}:{locale?:Locale;eyebrow:string;title:string;date:string;children:ReactNode}){
  return <main id="top"><SiteHeader locale={locale}/><article className="article-page"><header className="article-head"><div className="article-tags"><span>Yet Another Zombie Survivors</span><span>{eyebrow}</span></div><h1>{title}</h1><div className="article-meta"><time>{date}</time></div></header><div className="article-body">{children}</div></article><SiteFooter locale={locale}/></main>;
}
