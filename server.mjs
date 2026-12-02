import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import worker from './dist/server/index.js';
import {localD1} from './scripts/local-d1.mjs';
const version=JSON.parse(fs.readFileSync(new URL('./package.json',import.meta.url))).version;
const arg=k=>{const i=process.argv.indexOf(k);return i>=0?process.argv[i+1]:undefined;};
const port=Number(arg('--port')||process.env.PORT||3140),host=arg('--host')||process.env.HOST||'127.0.0.1';
if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid PORT');
const origin=process.env.APP_ORIGIN?new URL(process.env.APP_ORIGIN).origin:null;
const db=localD1(path.resolve(process.env.DATA_DIR||'data','history.sqlite'));
const blocked=/^\/(mcp$|api\/(agents|agent-mcp|orders-status)(\/|$))/;
export const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1:'+port);
  if(url.pathname==='/api/health'){
   if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
   res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});
   return res.end(req.method==='HEAD'?undefined:JSON.stringify({ok:true,project:'folvant',version,database:'ready',chainId:99901,projectChainId:99901,gas:'HYPE',basketChainId:4663,basketGas:'ETH',networkMode:'project-and-baskets'}));
  }
  if(blocked.test(url.pathname)||(url.pathname==='/api/status'&&url.searchParams.get('section')==='orders')){
   res.writeHead(503,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:'Upstream paid-token services are not enabled in FOLVANT.'}));
  }
  const chunks=[];let size=0;
  for await(const chunk of req){size+=chunk.length;if(size>500000){res.writeHead(413);return res.end('Request too large');}chunks.push(chunk);}
  const canonical=origin||'http://'+(req.headers.host||host+':'+port);
  const body=Buffer.concat(chunks),headers=new Headers();
  for(const [key,value]of Object.entries(req.headers))if(value!==undefined&&!['host','connection','content-length','transfer-encoding'].includes(key))headers.set(key,Array.isArray(value)?value.join(','):value);
  const request=new Request(new URL(req.url,canonical),{method:req.method,headers,...(body.length?{body,duplex:'half'}:{})});
  const response=await worker.fetch(request,{RH_RPC_URL:process.env.RH_RPC_URL||undefined,ELYSIUM_RPC_URL:process.env.ELYSIUM_RPC_URL||undefined,FOLVANT_TOKEN_ADDRESS:process.env.FOLVANT_TOKEN_ADDRESS||undefined,FOLVANT_MONTRA_URL:process.env.FOLVANT_MONTRA_URL||undefined,HISTORY_DB:db},{});
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 }catch(e){console.error(new Date().toISOString(),'request failed:',e.message);if(!res.headersSent)res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Server request failed. Check server logs.'}));}
});
server.requestTimeout=30000;server.headersTimeout=15000;
server.listen(port,host,()=>console.log(`FOLVANT ${version} listening on http://${host}:${port}`));
let stopping=false;function stop(){if(stopping)return;stopping=true;server.close(()=>{db.close();process.exit(0);});setTimeout(()=>process.exit(1),10000).unref();}process.on('SIGTERM',stop);process.on('SIGINT',stop);
