const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const make=(value='')=>({value,textContent:'',hidden:true,selectedOptions:[{textContent:'Starter'}],attrs:{},handlers:{},classList:{state:false,toggle(){return this.state=!this.state},remove(){this.state=false},contains(){return this.state}},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k];delete this[k]},addEventListener(k,f){this.handlers[k]=f},focus(){this.focused=true},scrollIntoView(){},querySelectorAll(){return []},reportValidity(){return this.valid}});
const ids=Object.fromEntries(['menu','nav','service','scope','price','scopeInfo','selectedSummary','brief','name','email','message','download','status','estimate'].map(k=>[k,make()]));
ids.service.value='Strategy';ids.scope.value='1';ids.brief.valid=true;
const services=['Strategy','Operations','Digital'].map(s=>Object.assign(make(),{dataset:{service:s}}));
let blobs=[],revoked=[];let keys={};const context={Intl,Blob,URL:{createObjectURL(b){blobs.push(b);return 'blob:test-'+blobs.length},revokeObjectURL(x){revoked.push(x)}},document:{getElementById:k=>ids[k],querySelectorAll:()=>services,addEventListener:(k,f)=>keys[k]=f}};
vm.runInNewContext(fs.readFileSync(__dirname+'/app.js','utf8'),context);
assert.match(ids.price.textContent,/15,000/);console.log('PASS initial INR estimate');
for(const [s,n] of Object.entries({Strategy:15000,Operations:20000,Digital:25000})){for(let i=1;i<=3;i++){ids.service.value=s;ids.scope.value=String(i);ids.scope.selectedOptions=[{textContent:['Starter','Growth','Comprehensive'][i-1]}];ids.scope.handlers.change();assert.equal(ids.price.textContent,new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n*i))}}
console.log('PASS all nine price combinations');
ids.menu.handlers.click();assert.equal(ids.menu.attrs['aria-expanded'],'true');keys.keydown({key:'Escape'});assert.equal(ids.menu.attrs['aria-expanded'],'false');assert(ids.menu.focused);console.log('PASS navigation state and Escape');
services[2].handlers.click();assert.equal(ids.service.value,'Digital');assert(ids.service.focused);console.log('PASS service selection');
ids.name.value='Demo Person';ids.email.value='demo@example.com';ids.message.value='Example goals';
ids.brief.valid=false;ids.brief.handlers.submit({preventDefault(){}});assert.equal(blobs.length,0);
ids.brief.valid=true;ids.brief.handlers.submit({preventDefault(){}});assert.equal(blobs.length,1);assert.equal(ids.download.hidden,false);assert.match(ids.status.textContent,/Nothing has been sent/);console.log('PASS validation guard and local brief generation');
ids.service.value='Operations';ids.service.handlers.change();assert.equal(ids.download.hidden,true);assert.equal(revoked.length,1);ids.brief.handlers.submit({preventDefault(){}});ids.brief.handlers.input();assert.equal(ids.download.hidden,true);assert.equal(revoked.length,2);console.log('PASS stale brief invalidation');
(async()=>{let t=await blobs[0].text();assert.match(t,/Demo Person/);assert.match(t,/Example goals/);assert.match(t,/Digital/);assert.match(t,/Not sent/);console.log('PASS generated file content')})().catch(e=>{console.error(e);process.exitCode=1});
