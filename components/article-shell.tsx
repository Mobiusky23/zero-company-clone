import type { ReactNode } from 'react';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';

export function ArticleShell({locale='zh-hans',eyebrow,title,date,children}:{locale?:'en'|'zh-hans';eyebrow:string;title:string;date:string;children:ReactNode}){
  return <main id="top"><SiteHeader locale={locale}/><article className="article-page"><header className="article-head"><div className="article-tags"><span>{locale==='zh-hans'?'星球大战 零号连队™':'Star Wars Zero Company™'}</span><span>{eyebrow}</span></div><h1>{title}</h1><div className="article-meta"><time>{date}</time><button aria-label={locale==='zh-hans'?'分享链接':'Share link'}>↗</button></div></header><div className="article-body">{children}</div></article><SiteFooter locale={locale}/></main>
}
