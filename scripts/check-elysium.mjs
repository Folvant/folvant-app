import {PROJECT_NETWORK} from '../shared/network.js';
import {validateRpc} from '../worker/policy.js';
export async function checkElysium(endpoint,fetcher=globalThis.fetch){
 if(!endpoint)throw Error('ELYSIUM_RPC_URL is missing. Set an authorized Elysium HTTP RPC in .env.');
 let parsed;try{parsed=new URL(endpoint);}catch{throw Error('ELYSIUM_RPC_URL is not a valid URL.');}
 if(parsed.protocol!=='https:'&&!(parsed.protocol==='http:'&&['localhost','127.0.0.1'].includes(parsed.hostname)))throw Error('Use HTTPS for a production Elysium RPC.');
 const body=validateRpc({jsonrpc:'2.0',id:1,method:'eth_chainId',params:[]});
 let response;try{response=await fetcher(endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(15000)});}catch{throw Error('Elysium RPC could not be reached. Check endpoint permissions and connectivity.');}
 if(!response.ok)throw Error('Elysium RPC returned HTTP '+response.status+'.');
 let data;try{data=await response.json();}catch{throw Error('Elysium RPC returned unreadable JSON.');}
 if(data.error||typeof data.result!=='string'||!/^0x[0-9a-f]+$/i.test(data.result))throw Error('Elysium RPC did not return a valid chain ID.');
 const chainId=Number(BigInt(data.result));if(chainId!==99901)throw Error('RPC chain mismatch: expected 99901, received '+chainId+'.');
 return {ok:true,chainId,network:'Elysium Kinetiq',gas:'HYPE',contractsVerified:false};
}
if(process.argv[1]?.endsWith('/check-elysium.mjs')){
 try{console.log(JSON.stringify(await checkElysium(process.env.ELYSIUM_RPC_URL||PROJECT_NETWORK.rpcUrl)));}
 catch(error){console.error(JSON.stringify({ok:false,error:error.message}));process.exitCode=1;}
}
