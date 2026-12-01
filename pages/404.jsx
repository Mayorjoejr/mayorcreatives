import Studio from './[[...route]]';
import {page} from '../src/site.mjs';
import {metadata} from '../src/document.mjs';
export function getStaticProps(){const p=page('404');return {props:{p,m:metadata(p)}}}
export default Studio;
