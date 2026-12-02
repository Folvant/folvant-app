// Project-token identity is independent of the existing Stock Token basket chain.
export const PROJECT_NETWORK=Object.freeze({name:'Elysium Kinetiq',chainId:99901,chainIdHex:'0x1863d',gas:'HYPE',rpcUrl:'https://rpc.elysium.kinetiq.xyz',nativeCurrency:{name:'HYPE',symbol:'HYPE',decimals:18}});
export const BASKET_NETWORK=Object.freeze({name:'Robinhood Chain',chainId:4663,gas:'ETH'});
export const MONTRA=Object.freeze({name:'Montra',url:'https://montramarkets.xyz/',launchUrl:'https://montramarkets.xyz/launch',walletRpc:'https://rpc.montramarkets.xyz'});
export function walletNetwork(){return {chainId:PROJECT_NETWORK.chainIdHex,chainName:PROJECT_NETWORK.name,nativeCurrency:PROJECT_NETWORK.nativeCurrency,rpcUrls:[MONTRA.walletRpc]};}
export async function switchElysium(provider){
 try{await provider.request({method:'wallet_switchEthereumChain',params:[{chainId:PROJECT_NETWORK.chainIdHex}]});}
 catch(e){if(Number(e.code)!==4902)throw e;await provider.request({method:'wallet_addEthereumChain',params:[walletNetwork()]});await provider.request({method:'wallet_switchEthereumChain',params:[{chainId:PROJECT_NETWORK.chainIdHex}]});}
 const chain=Number(BigInt(await provider.request({method:'eth_chainId'})));
 if(chain!==PROJECT_NETWORK.chainId)throw Error('Wallet did not switch to Elysium 99901.');
 return chain;
}
