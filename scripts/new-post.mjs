// Шинэ нийтлэл үүсгэнэ:  npm run new "Миний гарчиг"
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Гарчгаа бичнэ үү. Жишээ:  npm run new "Өнөөдрийн бодол"');
  process.exit(1);
}

const map = {
  а:'a',б:'b',в:'v',г:'g',д:'d',е:'ye',ё:'yo',ж:'j',з:'z',и:'i',й:'i',к:'k',л:'l',м:'m',
  н:'n',о:'o',ө:'u',п:'p',р:'r',с:'s',т:'t',у:'u',ү:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',
  щ:'sh',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',
};
const slug = [...title.toLowerCase()].map((c) => map[c] ?? c).join('')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'niitlel';

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

let file = join('src/content/posts', `${slug}.md`);
for (let i = 2; existsSync(file); i++) file = join('src/content/posts', `${slug}-${i}.md`);

writeFileSync(file, `---
title: "${title.replace(/"/g, '\\"')}"
date: ${date}
summary: ""
tags: []
draft: true
---

Энд бичиж эхэл.
`);

console.log(`Үүслээ: ${file}`);
console.log('Бичиж дуусаад "draft: true"-г "draft: false" болговол сайт дээр гарна.');
