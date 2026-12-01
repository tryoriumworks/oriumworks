'use strict';
const dialog=document.querySelector('#ca-dialog');
let trigger;
document.querySelectorAll('[data-ca]').forEach(b=>b.addEventListener('click',()=>{trigger=b;dialog.showModal()}));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>dialog.close()));
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog?.addEventListener('close',()=>trigger?.focus());
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
async function copy(text,button){const label=button.textContent;try{await navigator.clipboard.writeText(text);button.textContent='Copied'}catch{const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();button.textContent=ok?'Copied':'Copy unavailable'}setTimeout(()=>button.textContent=label,1800)}
// Orium Works contract address (provided by project owner).
const contractAddress = '0xc2d254920d2cf314cba056a1aae2c45eed8900d5';
if (dialog) {
 const description=dialog.querySelector('p');
 if(description) description.textContent='Official $ORIUM contract address.';
 const pending=dialog.querySelector('.pending');
 if(pending) {
  pending.textContent=contractAddress;
  pending.style.overflowWrap='anywhere';
  pending.style.wordBreak='break-all';
  pending.style.userSelect='all';
  pending.style.fontFamily='monospace';
  pending.style.fontSize='14px';
  const copyAddress=document.createElement('button');
  copyAddress.type='button';
  copyAddress.className='btn lime full';
  copyAddress.textContent='Copy Address';
  copyAddress.style.marginBottom='10px';
  copyAddress.addEventListener('click',()=>copy(contractAddress,copyAddress));
  pending.after(copyAddress);
 }
}
document.querySelectorAll('[data-copy-target]').forEach(b=>b.addEventListener('click',()=>{const el=document.getElementById(b.dataset.copyTarget);if(el)copy(el.textContent,b)}));
const search=document.querySelector('#doc-search');search?.addEventListener('input',()=>{let count=0;document.querySelectorAll('[data-doc]').forEach(s=>{s.hidden=!s.textContent.toLowerCase().includes(search.value.trim().toLowerCase());if(!s.hidden)count++});document.querySelector('#no-docs').hidden=count>0});
const form=document.querySelector('#workspace-form');if(form){
 const E=window.OriumEngine,$=id=>document.getElementById(id),f=name=>form.elements.namedItem(name);let current=null,history=[];
 const notify=s=>{$('workspace-message').textContent=s;};const store=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}};const read=key=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 const saved=read('orium.history.v2');if(Array.isArray(saved))history=saved.filter(x=>x&&x.type==='local-demo'&&typeof x.id==='string'&&Array.isArray(x.checks)).slice(0,50);
 function policy(){return E.normalizePolicy({maxSpend:f('maxSpend').valueAsNumber,minOutput:f('minOutput').valueAsNumber,maxSlippage:f('maxSlippage').valueAsNumber,requireAllowlist:f('requireAllowlist').checked,expiresAt:f('expiresAt').value?new Date(f('expiresAt').value).toISOString():''})}
 function localDate(value){const d=new Date(value);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,19)}
 function setPolicy(p){p=E.normalizePolicy(p);for(const k of ['maxSpend','minOutput','maxSlippage'])f(k).value=p[k];f('requireAllowlist').checked=p.requireAllowlist;f('expiresAt').value=p.expiresAt?localDate(p.expiresAt):'';}
 function setTx(t){for(const k of ['spend','output','slippage'])f(k).value=t[k];f('allowlisted').checked=t.allowlisted;}
 function clearResult(){$('result').hidden=true;$('placeholder').hidden=false;current=null;}
 function render(r){current=r;const pass=r.status==='policy-passed';$('resulthead').textContent=pass?'POLICY PASSED':'POLICY FAILED';$('resulthead').classList.toggle('fail',!pass);$('result-description').textContent=(pass?'All configured conditions passed.':'One or more conditions failed.')+' No transaction was submitted.';$('checks').replaceChildren();for(const c of r.checks){const li=document.createElement('li'),a=document.createElement('span'),b=document.createElement('strong');a.textContent=c.rule;b.textContent=c.passed?'PASS':'FAIL';b.style.color=c.passed?'var(--lime)':'#ff91c7';li.append(a,b);$('checks').append(li)}$('receipt').textContent=JSON.stringify(r,null,2);$('result').hidden=false;$('placeholder').hidden=true;}
 function download(data,name){const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
 function tab(name){$('evaluate-panel').hidden=name!=='evaluate';$('history-panel').hidden=name!=='history';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===name)));if(name==='history')renderHistory();}
 function renderHistory(){const el=$('history-list');el.replaceChildren();if(!history.length){el.textContent='No local receipts yet.';return;}history.forEach(r=>{const row=document.createElement('div');row.className='historyentry';const desc=document.createElement('div'),title=document.createElement('strong'),time=document.createElement('small');title.textContent=r.status==='policy-passed'?'Policy passed':'Policy failed';title.style.color=r.status==='policy-passed'?'var(--lime)':'#ff91c7';time.textContent=' • '+r.timestamp;desc.append(title,time);const btn=document.createElement('button');btn.className='btn outline';btn.textContent='Inspect receipt';btn.addEventListener('click',()=>{tab('evaluate');setPolicy(r.policy);setTx(r.transaction);$('scenario').value='custom';render(r)});row.append(desc,btn);el.append(row)})}
 $('scenario').addEventListener('change',()=>{const name=$('scenario').value;if(name==='custom')return;setPolicy(E.defaultPolicy());setTx(E.scenario(name));if(name==='expired')f('expiresAt').value=localDate(Date.now()-3600000);clearResult();notify('Scenario loaded.');});
 form.addEventListener('input',e=>{if(e.target.name){$('scenario').value='custom';clearResult();}});
 form.addEventListener('submit',e=>{e.preventDefault();try{const r=E.evaluate(policy(),{spend:f('spend').valueAsNumber,output:f('output').valueAsNumber,slippage:f('slippage').valueAsNumber,allowlisted:f('allowlisted').checked});render(r);history.unshift(r);history=history.slice(0,50);notify(store('orium.history.v2',history)?'Local receipt recorded.':'Receipt recorded in this session only.')}catch(err){notify(err.message)}});
 form.addEventListener('reset',()=>{clearResult();notify('');});
 $('save-policy').onclick=()=>{try{notify(store('orium.policy.v2',policy())?'Policy saved locally.':'Browser storage unavailable.')}catch(e){notify(e.message)}};
 $('load-policy').onclick=()=>{try{const p=read('orium.policy.v2');if(!p)return notify('No saved policy.');setPolicy(p);$('scenario').value='custom';clearResult();notify('Saved policy loaded.')}catch(e){notify(e.message)}};
 $('export-policy').onclick=()=>{try{download(policy(),'orium-policy.json')}catch(e){notify(e.message)}};
 $('import-policy').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>100000)throw Error('Policy file is too large.');setPolicy(JSON.parse(await file.text()));$('scenario').value='custom';clearResult();notify('Policy imported.')}catch(err){notify('Import failed: '+err.message)}finally{e.target.value=''}};
 $('copy-receipt').onclick=e=>{if(current)copy(JSON.stringify(current,null,2),e.currentTarget)};$('export-receipt').onclick=()=>{if(current)download(current,'orium-receipt.json')};$('export-history').onclick=()=>download(history,'orium-history.json');$('clear-history').onclick=()=>{if(confirm('Clear all local evaluation history?')){history=[];store('orium.history.v2',history);renderHistory()}};document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));tab('evaluate');
}
