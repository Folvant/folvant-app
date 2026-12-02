import test from 'node:test';import assert from 'node:assert/strict';
import http from 'node:http';import {spawn} from 'node:child_process';import {mkdtempSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import path from 'node:path';import {DatabaseSync} from 'node:sqlite';
test('production app keeps both RPCs separate, basket APIs available and pre-existing database rows intact',async()=>{
 const calls={basket:[],project:[]};let wrongProject=false;
 async function rpcServer(role,chain){const s=http.createServer(async(req,res)=>{let raw='';for await(const c of req)raw+=c;const body=JSON.parse(raw),rows=Array.isArray(body)?body:[body];const result=rows.map(r=>{calls[role].push(r.method);return {jsonrpc:'2.0',id:r.id,result:r.method==='eth_chainId'?(role==='project'&&wrongProject?'0x1237':chain):r.method==='eth_getBalance'?'0xde0b6b3a7640000':'0x1'};});res.setHeader('content-type','application/json');res.end(JSON.stringify(Array.isArray(body)?result:result[0]));});await new Promise(r=>s.listen(0,'127.0.0.1',r));return s;}
 const basket=await rpcServer('basket','0x1237'),project=await rpcServer('project','0x1863d'),dir=mkdtempSync(path.join(tmpdir(),'folvant-network-preserve-')),file=path.join(dir,'history.sqlite');
 let db=new DatabaseSync(file);db.exec("CREATE TABLE qa_preserved (id INTEGER PRIMARY KEY, value TEXT); INSERT INTO qa_preserved VALUES (1, 'existing-basket-data')");db.close();
 const base='http://127.0.0.1:19476',proc=spawn(process.execPath,['server.mjs'],{env:{...process.env,HOST:'127.0.0.1',PORT:'19476',DATA_DIR:dir,RH_RPC_URL:'http://127.0.0.1:'+basket.address().port,ELYSIUM_RPC_URL:'http://127.0.0.1:'+project.address().port},stdio:'pipe'});let errors='';proc.stderr.on('data',b=>errors+=b);
 try{
  let ready=false;for(let n=0;n<80;n++){try{if((await fetch(base+'/api/health')).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,100));}assert.ok(ready,errors);
  const h=await fetch(base+'/api/health').then(r=>r.json());assert.equal(h.projectChainId,99901);assert.equal(h.basketChainId,4663);assert.equal(h.gas,'HYPE');
  const status=await fetch(base+'/api/status').then(r=>r.json());assert.equal(status.chainId,4663);assert.equal(status.swapConfigured,true);
  const config=await fetch(base+'/api/project/status').then(r=>r.json());assert.equal(config.chainId,99901);assert.equal(config.tokenAddress,null);
  const call=(route,method='eth_chainId')=>fetch(base+'/api/'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params:[]})});
  assert.equal((await call('rpc').then(r=>r.json())).result,'0x1237');assert.equal((await call('project/rpc').then(r=>r.json())).result,'0x1863d');
  const check=await fetch(base+'/api/project/check?account=0x'+'1'.repeat(40)).then(r=>r.json());assert.equal(check.nativeBalance,'1000000000000000000');assert.equal(check.gas,'HYPE');
  assert.equal((await call('project/rpc','eth_sendTransaction')).status,400);
  assert.equal((await fetch(base+'/api/project/check',{headers:{origin:'https://evil.example'}})).status,403);
  wrongProject=true;assert.equal((await call('project/rpc')).status,503);assert.equal((await call('rpc').then(r=>r.json())).result,'0x1237');
  assert.equal((await fetch(base+'/api/status').then(r=>r.json())).swapConfigured,true);
  assert.deepEqual(calls.basket,['eth_chainId','eth_chainId']);assert.ok(calls.project.includes('eth_getBalance'));assert.ok(!calls.project.includes('eth_sendTransaction'));
 }finally{
  const done=new Promise(r=>proc.once('close',r));proc.kill('SIGTERM');await done;
  db=new DatabaseSync(file);assert.equal(db.prepare('SELECT value FROM qa_preserved WHERE id=1').get().value,'existing-basket-data');db.close();
  await Promise.all([new Promise(r=>basket.close(r)),new Promise(r=>project.close(r))]);rmSync(dir,{recursive:true,force:true});
 }
});
