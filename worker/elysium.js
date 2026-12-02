import {PROJECT_NETWORK,BASKET_NETWORK,MONTRA} from '../shared/network.js';
import {validateRpc,ADDRESS} from './policy.js';
const identities=new Map(),inflight=new Map();
const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export function projectConfig(env={}){
 const tokenAddress=(env.FOLVANT_TOKEN_ADDRESS||'').trim()||null;
 if(tokenAddress&&(!ADDRESS.test(tokenAddress)||/^0x0{40}$/i.test(tokenAddress)))throw Error('FOLVANT_TOKEN_ADDRESS must be a nonzero Elysium token address.');
 let marketUrl=null;
 if(env.FOLVANT_MONTRA_URL){
  let u;try{u=new URL(env.FOLVANT_MONTRA_URL);}catch{throw Error('FOLVANT_MONTRA_URL is invalid.');}
  if(u.protocol!=='https:'||u.hostname!=='montramarkets.xyz'||u.username||u.password)throw Error('FOLVANT_MONTRA_URL must be an HTTPS Montra market URL.');
  marketUrl=u.href;
 }
 return {project:'folvant',network:PROJECT_NETWORK.name,chainId:PROJECT_NETWORK.chainId,gas:PROJECT_NETWORK.gas,basketNetwork:BASKET_NETWORK.name,basketChainId:BASKET_NETWORK.chainId,basketGas:BASKET_NETWORK.gas,launchpad:MONTRA.name,launchUrl:MONTRA.launchUrl,marketUrl,tokenAddress,addressConfigured:!!tokenAddress,tokenVerified:false,rpcProvider:env.ELYSIUM_RPC_URL?'Dedicated / server proxy':'Public / server proxy'};
}
function endpoint(env){
 let u;try{u=new URL(env.ELYSIUM_RPC_URL||PROJECT_NETWORK.rpcUrl);}catch{throw Error('ELYSIUM_RPC_URL is invalid.');}
 if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['127.0.0.1','localhost'].includes(u.hostname)))throw Error('Elysium RPC requires HTTPS.');
 return u.href;
}
async function post(url,body,fetcher){
 let r;try{r=await fetcher(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)});}catch{throw Error('Elysium project-token RPC could not be reached. Basket sources are independent.');}
 if(!r.ok)throw Object.assign(Error(`Elysium project-token RPC returned HTTP ${r.status}. Basket sources are independent.`),{upstreamStatus:r.status});
 try{return await r.json();}catch{throw Error('Elysium RPC returned unreadable JSON.');}
}
const isChain=value=>typeof value==='string'&&/^0x[0-9a-f]+$/i.test(value)&&BigInt(value)===99901n;
async function identity(url,fetcher){
 if(identities.has(url)&&Date.now()-identities.get(url)<10000)return;
 if(inflight.has(url))return inflight.get(url);
 const p=(async()=>{const d=await post(url,{jsonrpc:'2.0',id:'folvant-project-network',method:'eth_chainId',params:[]},fetcher);if(d.error||!isChain(d.result))throw Error('Project-token RPC chain mismatch. Expected Elysium 99901.');identities.set(url,Date.now());})().finally(()=>inflight.delete(url));
 inflight.set(url,p);return p;
}
// Only these project-token routes use Elysium. Existing basket APIs pass through unchanged.
export async function projectResponse(request,env={},fetcher=globalThis.fetch){
 const url=new URL(request.url),path=url.pathname;
 if(!['/api/project/status','/api/project/check','/api/project/rpc','/api/network-check'].includes(path))return null;
 const rpcRequest=path==='/api/project/rpc';
 if(request.method!==(rpcRequest?'POST':'GET'))return reply({error:rpcRequest?'POST required.':'GET required.'},405);
 let body,account=url.searchParams.get('account');
 if(account&&!ADDRESS.test(account))return reply({error:'Invalid public wallet address.'},400);
 if(rpcRequest){try{const raw=await request.text();if(raw.length>500000)return reply({error:'RPC batch too large.'},413);body=validateRpc(JSON.parse(raw));}catch{return reply({error:'Only supported read-only JSON-RPC requests are allowed.'},400);}}
 try{
  const config=projectConfig(env);
  if(path==='/api/project/status')return reply(config);
  const rpc=endpoint(env);await identity(rpc,fetcher);
  if(!rpcRequest){
   let nativeBalance=null;
   if(account){const d=await post(rpc,{jsonrpc:'2.0',id:'folvant-project-balance',method:'eth_getBalance',params:[account,'latest']},fetcher);if(d.error||typeof d.result!=='string'||!/^0x[0-9a-f]+$/i.test(d.result))throw Error('Elysium HYPE balance could not be read.');nativeBalance=BigInt(d.result).toString();}
   return reply({...config,ok:true,account:account?.toLowerCase()||null,nativeBalance,checkedAt:new Date().toISOString()});
  }
  const data=await post(rpc,body,fetcher),rows=Array.isArray(body)?body:[body],results=Array.isArray(data)?data:[data];
  for(const row of rows.filter(r=>r.method==='eth_chainId')){const result=results.find(r=>r.id===row.id);if(!result?.error&&!isChain(result?.result)){identities.delete(rpc);throw Error('Project-token RPC chain mismatch. Expected Elysium 99901.');}}
  return reply(data);
 }catch(e){return reply({error:e.message,code:'PROJECT_NETWORK_UNAVAILABLE',chainId:99901,basketChainId:4663},e.upstreamStatus===403?403:503);}
}
