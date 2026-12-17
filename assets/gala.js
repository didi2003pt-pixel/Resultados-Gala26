'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const q=$('#q'),group=$('#group'),cls=$('#class'),entries=all('article');
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
const idx=entries.map(a=>normalize(a.innerText+' '+a.parentElement.dataset.group));
function filter(){
 const term=normalize(q.value);
 let n=0;
 entries.forEach((a,i)=>{
  a.hidden=!(idx[i].includes(term)&&(!group.value||group.value===a.parentElement.dataset.group)&&(!cls.value||cls.value===a.dataset.class));
  if(!a.hidden)n++;
 });
 all('section').forEach(s=>s.hidden=!s.querySelector('article:not([hidden])'));
 $('.status').hidden=!(term||group.value||cls.value);
 $('#empty').hidden=!!n;
 $('#count').textContent=n+(n===1?' resultado':' resultados');
}
function reset(){q.value=group.value=cls.value='';filter()}
q.addEventListener('input',filter);
[group,cls].forEach(el=>el.addEventListener('change',filter));
$('#clear').onclick=()=>{reset();q.focus()};
$('.print').onclick=()=>window.print();
let timer;
all('.share').forEach(a=>a.addEventListener('click',async ev=>{
 ev.preventDefault();
 try{
  await navigator.clipboard.writeText(a.href);
  clearTimeout(timer);
  $('#toast').textContent='Ligação copiada';
  timer=setTimeout(()=>$('#toast').textContent='',2400);
 }catch{
  const d=$('dialog'),f=$('dialog input'); f.value=a.href;d.showModal();f.select();
 }
}));
function target(){
 const el=document.getElementById(location.hash.slice(1));
 if(el&&el.tagName==='ARTICLE'){if(el.hidden)reset();el.scrollIntoView();}
}
window.addEventListener('hashchange',target);
window.addEventListener('pageshow',()=>{filter();target()});
document.body.classList.add('ready');
