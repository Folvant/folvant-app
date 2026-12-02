import test from 'node:test';
import assert from 'node:assert/strict';
import {projectResponse,projectConfig} from '../worker/elysium.js';
import {api} from '../worker/api.js';
import {switchElysium,walletNetwork} from '../shared/network.js';
import {createProjectTokenUI} from '../client/project-token-ui.js';
const req=(path,body)=>new Request('https://folvant.example/api/'+path,body?{method:'POST',body:JSON.stringify(body)}:{});
test('project token is Elysium while every existing basket API is left intact',async()=>{
 let calls=0;
 for(const path of ['status','assets','prices','history','catalogue','rpc','swap/quote'])assert.equal(await projectResponse(req(path),{},async()=>{calls++;}),null);
 assert.equal(calls,0);
 const project=await projectResponse(req('project/status')).then(r=>r.json());
 assert.equal(project.chainId,99901);assert.equal(project.gas,'HYPE');assert.equal(project.basketChainId,4663);assert.equal(project.addressConfigured,false);assert.equal(project.tokenVerified,false);
 assert.equal(project.launchUrl,'https://montramarkets.xyz/launch');
 const basket=await api(req('status'),{ELYSIUM_RPC_URL:'https://unavailable.invalid',FOLVANT_TOKEN_ADDRESS:'invalid'}).then(r=>r.json());
 assert.equal(basket.chainId,4663);assert.equal(basket.projectChainId,99901);assert.equal(basket.swapConfigured,true);
});
test('Elysium project reads reject wrong-chain endpoints, writes, and denied sources without changing basket status',async()=>{
 const rpc={jsonrpc:'2.0',id:4,method:'eth_chainId',params:[]};let calls=0;
 const write=await projectResponse(req('project/rpc',{...rpc,method:'eth_sendTransaction'}),{},async()=>{calls++;});assert.equal(write.status,400);assert.equal(calls,0);
 const wrong=await projectResponse(req('project/rpc',rpc),{ELYSIUM_RPC_URL:'https://wrong-project.invalid'},async()=>Response.json({...rpc,result:'0x1237'}));assert.equal(wrong.status,503);
 const denied=await projectResponse(req('project/check'),{ELYSIUM_RPC_URL:'https://denied.invalid/secret-key'},async()=>new Response('',{status:403}));assert.equal(denied.status,403);assert.doesNotMatch(JSON.stringify(await denied.json()),/secret-key/);
 const status=await api(req('status'),{}).then(r=>r.json());assert.equal(status.chainId,4663);assert.equal(status.swapProvider,'OpenOcean');
});
test('Montra connection adds HYPE 99901 only for unknown networks; declining cannot request an add or transaction',async()=>{
 const calls=[];let unknown=true;
 const provider={request:async r=>{calls.push(r);if(r.method==='wallet_switchEthereumChain'&&unknown){unknown=false;throw Object.assign(Error('unknown'),{code:4902});}if(r.method==='eth_chainId')return '0x1863d';}};
 assert.equal(await switchElysium(provider),99901);assert.deepEqual(walletNetwork().rpcUrls,['https://rpc.montramarkets.xyz']);assert.equal(calls[1].params[0].nativeCurrency.symbol,'HYPE');assert.ok(!calls.some(r=>/send|sign/i.test(r.method)));
 let deniedCalls=0;await assert.rejects(switchElysium({request:async()=>{deniedCalls++;throw Object.assign(Error('declined'),{code:4001});}}),/declined/);assert.equal(deniedCalls,1);
});
test('token settings cannot claim a launch or inject an untrusted market link',()=>{
 assert.throws(()=>projectConfig({FOLVANT_TOKEN_ADDRESS:'0x'+'0'.repeat(40)}),/nonzero/);
 for(const url of ['javascript:alert(1)','https://evil.example/','https://montramarkets.xyz.evil.example/','https://user:secret@montramarkets.xyz/'])assert.throws(()=>projectConfig({FOLVANT_MONTRA_URL:url}),/Montra/);
 const c=projectConfig({FOLVANT_TOKEN_ADDRESS:'0x'+'1'.repeat(40),FOLVANT_MONTRA_URL:'https://montramarkets.xyz/'});assert.equal(c.addressConfigured,true);assert.equal(c.tokenVerified,false);
});
test('project refresh neither changes saved basket state nor displays a HYPE balance for a previous wallet',async()=>{
 const oldAccount='0x'+'1'.repeat(40),state={account:oldAccount,chain:4663,prices:{NVDA:{ok:true}},vaults:{saved:{owned:7n}},eth:9n},before={prices:state.prices,vaults:state.vaults,eth:state.eth};let resolve;
 const pending=new Promise(r=>resolve=r);
 const ui=createProjectTokenUI({state,esc:String,btn:()=>'',heading:()=>'',api:async p=>p==='project/status'?projectConfig():pending,render(){},route:()=> 'project',modal(){},close(){},refreshBasket(){}});
 const task=ui.refresh();await Promise.resolve();state.account='0x'+'2'.repeat(40);resolve({...projectConfig(),ok:true,nativeBalance:'100',account:oldAccount});await task;
 assert.equal(ui.model.balance,null);assert.equal(state.prices,before.prices);assert.equal(state.vaults,before.vaults);assert.equal(state.eth,before.eth);
});
