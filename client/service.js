const SOURCES={'project/status':'project token settings','project/check':'Elysium project network','project/rpc':'Elysium chain reads',status:'connection status',assets:'asset registry',prices:'asset prices',history:'historical prices',rpc:'chain reads',catalogue:'basket catalogue'};
export async function requestService(path,body,options={}){
 const fetcher=options.fetcher||globalThis.fetch,delay=options.delay||(ms=>new Promise(r=>setTimeout(r,ms)));
 const source=SOURCES[path.split('?')[0]]||'requested data';
 const attempts=body?1:2;
 for(let attempt=0;attempt<attempts;attempt++){
  let response;
  try{response=await fetcher('/api/'+path,{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(options.timeout||40000),...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});}
  catch(error){if(attempt+1<attempts){await delay(250);continue;}throw Object.assign(Error('Could not reach '+source+'. Check your connection and retry.'),{code:'SERVICE_NETWORK_ERROR',source,cause:error});}
  if([429,502,503,504].includes(response.status)&&attempt+1<attempts){await delay(350);continue;}
  let data;try{data=await response.json();}catch{throw Object.assign(Error('The '+source+' service returned an unreadable response. Retry or check Data & Network.'),{code:'SERVICE_INVALID_RESPONSE',source});}
  if(!response.ok)throw Object.assign(Error((typeof data.error==='string'?data.error:null)||'The '+source+' service is unavailable ('+response.status+').'),{code:data.code||'SERVICE_HTTP_ERROR',source,status:response.status});
  return data;
 }
}
