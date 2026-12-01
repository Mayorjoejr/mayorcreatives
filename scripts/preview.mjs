import {createServer} from 'node:http';
import {createReadStream,existsSync,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const root=resolve('.');
const types={'.html':'text/html; charset=UTF-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4'};
const args=process.argv.slice(2);const port=Number(process.env.PORT||args[args.indexOf('--port')+1]||3000);
createServer((req,res)=>{const url=new URL(req.url,'http://localhost');if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);return res.end()}let path=resolve(root,'.'+url.pathname);if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);return res.end()}if(existsSync(path)&&statSync(path).isDirectory())path=resolve(path,'index.html');if(!existsSync(path)||!types[extname(path)]||(!path.startsWith(root+'/public/')&&extname(path)!=='.html')){path=resolve(root,'404.html');res.statusCode=404}res.setHeader('Content-Type',types[extname(path)]);createReadStream(path).pipe(res)}).listen(port,'0.0.0.0');
