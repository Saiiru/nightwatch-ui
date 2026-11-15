import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.json':'application/json','.md':'text/plain; charset=utf-8'};
const server=createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const relative=decodeURIComponent(url.pathname);
  const path=resolve(root, '.'+relative, relative.endsWith('/')?'index.html':'');
  if (path!==root && !path.startsWith(root+sep)) {res.writeHead(403).end();return;}
  const f=await stat(path);
  if (!f.isFile()) {res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
  res.end(await readFile(path));
 } catch {res.writeHead(404).end('Not found');}
});
const port=Number(process.env.PORT||4173);
server.listen(port,'127.0.0.1',()=>console.log(`NIGHTWATCH UI em http://127.0.0.1:${port}`));
