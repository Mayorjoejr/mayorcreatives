import {mkdirSync,writeFileSync} from 'node:fs';
import {page,routes} from '../src/site.mjs';
import {documentHTML} from '../src/document.mjs';
for(const path of routes){const dir=path&&path!=='404'?path:'.';mkdirSync(dir,{recursive:true});writeFileSync(path==='404'?'404.html':dir+'/index.html',documentHTML(page(path)))}
