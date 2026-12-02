import {MONTRA,switchElysium} from '../shared/network.js';
import {short,units} from './finance.js';
export function createProjectTokenUI({state,esc,btn,heading,api,render,route,modal,close}){
 const model={config:null,loading:false,error:'',verified:false,balance:null,account:null,checkedAt:null};let generation=0;
 const visible=()=>['data','project'].includes(route());
 async function refresh(){
  const current=++generation,account=state.account;model.loading=true;model.error='';model.verified=false;model.balance=null;model.account=null;if(visible())render();
  try{
   model.config=await api('project/status');
   const data=await api('project/check'+(account?'?account='+encodeURIComponent(account):''));
   if(current!==generation||account!==state.account)return;
   if(data.chainId!==99901||data.basketChainId!==4663||data.ok!==true)throw Error('Project network identity did not match Elysium.');
   model.config=data;model.verified=true;model.account=account;model.balance=data.nativeBalance===null?null:BigInt(data.nativeBalance);model.checkedAt=data.checkedAt;
  }catch(e){if(current===generation){model.error=e.message;model.verified=false;model.balance=null;}}
  finally{if(current===generation){model.loading=false;if(visible())render();}}
 }
 function panel(){
  const c=model.config,ca=c?.tokenAddress,balance=model.account===state.account?model.balance:null;
  const rows=[['Project token network','Elysium Kinetiq / 99901'],['Gas currency','HYPE'],['Launch platform','Montra'],['Contract address',ca||'Awaiting launch address'],['Elysium RPC',model.loading?'Checking…':model.verified?'Verified chain 99901':'Not verified'],['Connected wallet',state.account?short(state.account):'Not connected'],['HYPE on Elysium',balance===null?'Not read':units(balance,18,8)+' HYPE']];
  return `<section class="panel project-token-panel" id="project-token-panel"><div class="panel-heading"><h2>FOLVANT PROJECT TOKEN.</h2><span class="badge">ELYSIUM / HYPE</span></div><p>Launch the project token on Montra. Your basket workspace, saved mixes and existing positions stay separate.</p>${rows.map(([k,v])=>`<div class="meta-pair"><span>${k}</span><strong>${esc(v)}</strong></div>`).join('')}${ca?'<p class="footnote">This address is configured by the project owner. Configuration alone is not proof of a verified token or launch.</p>':''}<div class="button-row">${state.account?btn(state.chain===99901?'ELYSIUM CONNECTED':'SWITCH TO ELYSIUM','project-switch','', '',state.chain===99901||model.loading):btn('CONNECT WALLET','project-connect')}${btn(model.loading?'CHECKING ELYSIUM…':'CHECK ELYSIUM','project-refresh','','',model.loading)}<a class="btn primary" href="${MONTRA.launchUrl}" target="_blank" rel="noopener noreferrer">OPEN MONTRA LAUNCH</a>${c?.marketUrl?`<a class="btn" href="${esc(c.marketUrl)}" target="_blank" rel="noopener noreferrer">OPEN TOKEN MARKET</a>`:''}</div>${model.error?`<p class="form-error" role="status">${esc(model.error)}</p>`:''}<p class="footnote">The project token is separate from basket shares. Holding it does not give ownership of basket assets. Launching is completed on Montra through your wallet.</p><div class="notice"><b>YOUR BASKET WORKSPACE</b><p>Existing Stock Token contracts and basket transactions use Robinhood Chain 4663 / ETH. The original data and execution checks are retained. Switch to that network when a basket action requires it.</p><a href="#portfolio">Open basket portfolio</a> · <a href="#tokens">Open Stock Token market</a></div></section>`;
 }
 function connectDialog(){
  if(state.account){modal('YOUR PROJECT WALLET',`<p>${esc(state.account)}</p><p>Wallet chain ${state.chain}. Project token: Elysium 99901 / HYPE. Basket transactions: Robinhood 4663 / ETH.</p><div class="button-row">${state.chain!==99901?btn('SWITCH TO ELYSIUM','project-switch','primary'):btn('REFRESH HYPE BALANCE','project-refresh')}${btn('DISCONNECT','disconnect')}</div>`);return;}
  const options=state.wallets.map((w,i)=>btn(esc(w.info.name),'choose-wallet','wide',`data-index="${i}"`)).join('');
  modal('CONNECT YOUR WALLET',`<p>Connect to view your address on Elysium and in your existing basket workspace. Connection does not deploy a token or request a transaction.</p>${options||'<p>No browser wallet detected. Open FOLVANT in a wallet browser or with MetaMask or Rabby.</p>'}`);
 }
 async function action(name){
  if(name==='project-connect'){connectDialog();return;}
  if(name==='project-refresh'){close();await refresh();return;}
  if(name==='project-switch'){
   if(!state.provider){connectDialog();return;}
   state.chain=await switchElysium(state.provider);close();await refresh();
  }
 }
 return {panel,page:()=>heading('FOLVANT ON ELYSIUM.','Project token launch on Montra. Your basket workspace stays intact.','PROJECT TOKEN / 99901')+panel(),refresh,action,connectDialog,model};
}
