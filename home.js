{
 const nav=document.getElementById('nav'),mb=document.querySelector('.mbtn');
 if(mb)mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb&&mb.setAttribute('aria-expanded','false')}));
 const g=document.querySelector('.gal');
 if(g){const im=[...g.querySelectorAll('.slides img')],dt=[...g.querySelectorAll('.dots i')];let i=0;
  const show=n=>{i=(n+im.length)%im.length;im.forEach((x,k)=>x.classList.toggle('on',k===i));dt.forEach((x,k)=>x.classList.toggle('on',k===i))};
  document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(i+1)));
  document.querySelectorAll('[data-prev]').forEach(b=>b.addEventListener('click',()=>show(i-1)));}
 const rl=document.querySelector('.rlist');
 document.querySelectorAll('[data-rv]').forEach(b=>b.addEventListener('click',()=>{const c=rl.querySelector('.rc');rl.scrollBy({left:(+b.dataset.rv)*(c?c.offsetWidth+24:300),behavior:'smooth'})}));
}
