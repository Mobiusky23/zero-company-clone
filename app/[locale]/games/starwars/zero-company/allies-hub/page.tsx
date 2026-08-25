import AlliesEn from '@/generated/allies/en.mjs';
import AlliesZh from '@/generated/allies/zh-hans.mjs';
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; return locale==='zh-hans'?<AlliesZh/>:<AlliesEn/>; }
