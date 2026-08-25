import { notFound } from 'next/navigation';
import { keywordPageBySlug, keywordPages } from '@/data/keyword-pages';
import { keywordComponents } from '@/data/keyword-components';

export function generateStaticParams(){return keywordPages.map(page=>({slug:page.slug}));}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const page=keywordPageBySlug[slug];
  if(!page)return{};
  return {title:page.title,description:page.description,keywords:[page.keyword],openGraph:{title:page.title,description:page.description,images:[page.image]},twitter:{card:'summary_large_image',title:page.title,description:page.description,images:[page.image]}};
}

export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const Component=keywordComponents[slug as keyof typeof keywordComponents];
  if(!Component)notFound();
  return <Component/>;
}
