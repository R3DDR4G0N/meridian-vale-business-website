'use strict';
const $=id=>document.getElementById(id);
const menu=$('menu'),nav=$('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
const base={Strategy:15000,Operations:20000,Digital:25000};
const scopeDescriptions={'1':'A focused introductory engagement.','2':'A broader engagement with an actionable plan.','3':'An extended, multi-stage engagement.'};
let url;
function invalidate(){if(url){URL.revokeObjectURL(url);url=undefined;$('download').removeAttribute('href');$('download').hidden=true;$('status').textContent='Details changed. Generate a new brief.'}}
function update(){invalidate();const amount=base[$('service').value]*Number($('scope').value);const price=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(amount);$('price').textContent=price;$('scopeInfo').textContent=scopeDescriptions[$('scope').value];$('selectedSummary').textContent=$('service').value+' · '+$('scope').selectedOptions[0].textContent+' · '+price}
$('service').addEventListener('change',update);$('scope').addEventListener('change',update);update();
document.querySelectorAll('.service').forEach(b=>b.addEventListener('click',()=>{$('service').value=b.dataset.service;update();$('estimate').scrollIntoView();$('service').focus({preventScroll:true})}));
$('brief').addEventListener('submit',e=>{e.preventDefault();if(!$('brief').reportValidity())return;if(url)URL.revokeObjectURL(url);const content=['MERIDIAN & VALE — FICTIONAL DEMO BRIEF','Not sent or submitted to any business.',`Name: ${$('name').value}`,`Email: ${$('email').value}`,`Service: ${$('service').value}`,`Scope: ${$('scope').selectedOptions[0].textContent}`,`Illustrative estimate: ${$('price').textContent}`,`Goals: ${$('message').value}`].join('\n');url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));$('download').href=url;$('download').hidden=false;$('status').textContent='Brief generated locally. Nothing has been sent.'});
$('brief').addEventListener('input',invalidate);
