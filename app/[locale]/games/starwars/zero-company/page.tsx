import HomeEn from '@/generated/home/en.mjs';
import HomeZh from '@/generated/home/zh-hans.mjs';
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; return locale==='zh-hans'?<HomeZh/>:<HomeEn/>; }
