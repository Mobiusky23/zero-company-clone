import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const projectRoot=process.cwd();
const sourceRoot=path.resolve(projectRoot,'..','Content');
const outputRoot=path.resolve(projectRoot,'content','keywords');
const pages=JSON.parse(await readFile(path.resolve(projectRoot,'data','keyword-pages.json'),'utf8'));

const escapeHtml=(value)=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const splitTableRow=(line,columnCount)=>{
  const cells=line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(cell=>cell.trim());
  if(columnCount && cells.length>columnCount)return [...cells.slice(0,columnCount-1),cells.slice(columnCount-1).join('|')];
  return cells;
};
const convertTables=(markdown)=>{
  const lines=markdown.split('\n');
  const output=[];
  for(let index=0;index<lines.length;index++){
    const next=lines[index+1] ?? '';
    if(/^\s*\|.*\|\s*$/.test(lines[index]) && /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(next)){
      const headers=splitTableRow(lines[index]);
      const rows=[];
      index+=2;
      while(index<lines.length && /^\s*\|.*\|\s*$/.test(lines[index])){rows.push(splitTableRow(lines[index],headers.length));index++;}
      index--;
      output.push('<div className="article-table-wrap">');
      output.push('<table>');
      output.push(`<thead><tr>${headers.map(cell=>`<th scope="col">${escapeHtml(cell)}</th>`).join('')}</tr></thead>`);
      output.push(`<tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody>`);
      output.push('</table>');
      output.push('</div>');
    }else output.push(lines[index]);
  }
  return output.join('\n');
};

const cleanBody=(slug,body)=>{
  let cleaned=body
    .replace(/and a total of 88 achievements/g,'and expanded achievement content')
    .replace(/the rabbit character often identified by players as Sanji/g,'the collected rabbit encounter')
    .replace(/The supplied sources conflict\.[\s\S]*?carrying it to the eastern encounter\./,'The supplied sources disagree about whether the encounter requires one Potato or three. The exact item count is **待确认** for the current version.')
    .replace(/For that reason, this guide recommends the one-item method first\.[\s\S]*?Patch changes can also alter hidden achievement conditions\./,'Verify the prerequisite, Vile Wasteland map, inventory icon, and current patch before retrying the encounter. Do not assume a disputed item count is confirmed.')
    .replace(/has informally expressed hope for a release by the end of September 2026\./,'was reported as hoping for a release by the end of September 2026, but that target is **待确认** and is not a release date.')
    .replace(/\*\*No\. Yet Another Zombie Survivors is not currently listed as included with Xbox Game Pass or PC Game Pass\.\*\*/,'**The checked Xbox listing did not show Game Pass inclusion as of August 25, 2026. Current catalog status should be rechecked; any later inclusion is 待确认.**')
    .replace(/There is no confirmed Game Pass date in the supplied sources\./,'A future Game Pass date is **待确认** because the supplied sources contain no announcement.')
    .replace(/\*\*Currency:\*\* Uncertain/,'**Current compatibility:** 待确认')
    .replace(/Evaluation pending/g,'待确认')
    .replace(/evaluation pending/g,'待确认')
    .replace(/Switch planned shortly after/,'Switch announced; exact date 待确认')
    .replace(/Final performance targets, resolution, frame rate, download size, languages, and eShop price should be confirmed from the Nintendo listing when it becomes available\./,'Final performance targets, resolution, frame rate, download size, languages, and eShop price are **待确认** until an official Nintendo listing is available.')
    .replace(/She is commonly unlocked by surviving \*\*15 minutes in Isolated City\*\*\./,'Collected community sources say Huntress unlocks after surviving **15 minutes in Isolated City**; current official confirmation is **待确认**.')
    .replace(/Ranger was added with version 1\.0 and is unlocked at \*\*Survival Level 175\*\*\./,'Ranger was added with version 1.0. Community sources report an unlock at **Survival Level 175**; current official confirmation is **待确认**.')
    .replace(/\*\*How to unlock Huntress\?\*\* Survive 15 minutes in Isolated City/,'**How to unlock Huntress?** Community sources say survive 15 minutes in Isolated City; official confirmation 待确认')
    .replace(/\*\*How to unlock Ranger\?\*\* Reach Survival Level 175/,'**How to unlock Ranger?** Community sources say reach Survival Level 175; official confirmation 待确认');
  if(slug==='best-team') cleaned=cleaned.replace('For most players, **Tank + Huntress + SWAT** is the most dependable general-purpose team.','The collected community sources recommend **Tank + Huntress + SWAT** as a dependable general-purpose team. This is a sourced starting point, not an official or universal ranking.');
  if(slug==='tier-list') cleaned=cleaned.replace('## Provisional version 1.0 tier list','## Provisional community version 1.0 tier list');
  return cleaned;
};

await rm(outputRoot,{recursive:true,force:true});
await mkdir(outputRoot,{recursive:true});

for(const page of pages){
  const raw=await readFile(path.resolve(sourceRoot,page.source),'utf8');
  const pageContent=raw.split('## Page Content')[1]?.trim();
  if(!pageContent) throw new Error(`Missing Page Content in ${page.source}`);
  const lines=pageContent.split(/\r?\n/);
  const heading=lines.shift().replace(/^#\s+/, '').trim();
  let body=lines.join('\n').trim();
  let reviewed='Sources reviewed August 25, 2026';
  const review=body.match(/^\*([^\n]+)\*\s*/);
  if(review){reviewed=review[1];body=body.slice(review[0].length).trim();}
  body=convertTables(cleanBody(page.slug,body));
  const firstBreak=body.indexOf('\n\n');
  if(firstBreak>0){body=`${body.slice(0,firstBreak)}\n\n<ArticleImage src=${JSON.stringify(page.image)} alt=${JSON.stringify(`${heading} official game visual`)} />\n\n${body.slice(firstBreak+2)}`;}
  const mdx=`import { ArticleShell } from '@/components/article-shell'\nimport { ArticleImage } from '@/components/article-image'\n\n<ArticleShell locale="en" eyebrow=${JSON.stringify(page.category)} title=${JSON.stringify(heading)} date=${JSON.stringify(reviewed)}>\n\n${body}\n\n</ArticleShell>\n`;
  await writeFile(path.resolve(outputRoot,`${page.slug}.mdx`),mdx);
}

console.log(`Generated ${pages.length} keyword MDX pages.`);
