import { mkdir, cp, copyFile } from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const file of ['index.html','about.html','artwork.html','artwork.css','artwork.js','portfolio.css','portfolio.js','design-sprints.html','sprint-1.html','sprint-2.html','sprint-3.html','sprint-4.html','manifesto.html','hci.css','hci-tokens.css','hci-base.css']) await copyFile(file,`dist/${file}`);
for(const dir of ['trails-skeleton','assets','nc-dollar-general','vr-design-sprint-3']) await cp(dir,`dist/${dir}`,{recursive:true});
console.log('Static portfolio built with About page, portrait, and NC explorer.');
