import {cpSync,rmSync,writeFileSync} from 'node:fs';
import {routes} from '../src/site.mjs';
import {metadata} from '../src/document.mjs';
const base=metadata({path:'',share:'',title:'',desc:''}).base;
cpSync('public','out/public',{recursive:true});
rmSync('out/media',{recursive:true,force:true});
writeFileSync('out/robots.txt','User-agent: *\nAllow: /\n'+(base?'Sitemap: '+base+'/sitemap.xml\n':''));
if(base)writeFileSync('out/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.filter(x=>x!=='404').map(x=>'<url><loc>'+base+'/'+(x?x+'/':'')+'</loc></url>').join('')+'</urlset>');
