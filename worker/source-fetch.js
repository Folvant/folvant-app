export async function sourceJson(url,options={},dependencies={}){
 const fetcher=dependencies.fetcher||globalThis.fetch,delay=dependencies.delay||(ms=>new Promise(r=>setTimeout(r,ms)));
 for(let attempt=0;attempt<2;attempt++){
  let response;
  try{response=await fetcher(url,{...options,signal:AbortSignal.timeout(dependencies.timeoutMs||15000)});}
  catch(error){if(!attempt){await delay(250);continue;}throw Object.assign(Error('The upstream data connection failed. Retry in Data & Network.'),{upstream:502,code:'UPSTREAM_CONNECTION_FAILED',cause:error});}
  if([429,502,503,504].includes(response.status)&&!attempt){await delay(350);continue;}
  if(!response.ok)throw Object.assign(Error('Upstream data service returned HTTP '+response.status+'.'),{upstream:response.status,code:'UPSTREAM_HTTP_ERROR'});
  try{return await response.json();}catch{throw Object.assign(Error('Upstream data service returned invalid JSON.'),{upstream:502,code:'UPSTREAM_INVALID_JSON'});}
 }
}
