import Head from 'next/head';
import {page,routes} from '../src/site.mjs';
import {metadata} from '../src/document.mjs';
export function getStaticPaths(){return {paths:routes.filter(x=>x!=='404').map(x=>({params:{route:x?x.split('/'):[]}})),fallback:false}}
export function getStaticProps({params}){const p=page((params.route||[]).join('/'));return {props:{p,m:metadata(p)}}}
export default function Studio({p,m}){return <><Head><title>{p.title}</title><meta name="description" content={p.desc}/><meta property="og:type" content="website"/><meta property="og:title" content={p.title}/><meta property="og:description" content={p.desc}/><meta property="og:image" content={m.social}/>{m.base&&<link rel="canonical" href={m.url}/>}<link rel="icon" href="/public/icon.svg"/><link rel="stylesheet" href="/public/studio.css"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:m.schema}}/></Head><div dangerouslySetInnerHTML={{__html:p.html}}/><script defer src="/public/studio.js"/></>}
