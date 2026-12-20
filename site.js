{
 const num='917003196240';
 const msg={
  en:'Hello, I would like to book a physiotherapy session. My problem: ',
  bn:'নমস্কার, আমি একটি ফিজিওথেরাপি সেশন বুক করতে চাই। আমার সমস্যা: ',
  enc:'Hello, I would like to know the current yoga and Zumba class timings.',
  bnc:'নমস্কার, যোগ ও জুম্বা ক্লাসের বর্তমান সময় জানতে চাই।',
  encup:'Hello, I would like to know about dry cupping therapy.',
  bncup:'নমস্কার, ড্রাই কাপিং থেরাপি সম্পর্কে জানতে চাই।',
  enyoga:'Hello, I would like to know the current yoga batch timings and fee.',
  bnyoga:'নমস্কার, যোগ ক্লাসের বর্তমান ব্যাচের সময় ও ফি জানতে চাই।',
  enzumba:'Hello, I would like to know the current Zumba batch timings and fee.',
  bnzumba:'নমস্কার, জুম্বা ক্লাসের বর্তমান ব্যাচের সময় ও ফি জানতে চাই।'
 };
 const wam={
  back:['Hello, I would like to book a physiotherapy session for back or neck pain.','নমস্কার, কোমর বা ঘাড়ের ব্যথার জন্য ফিজিওথেরাপি সেশন বুক করতে চাই।'],
  knee:['Hello, I would like to book a physiotherapy session for knee pain.','নমস্কার, হাঁটুর ব্যথার জন্য ফিজিওথেরাপি সেশন বুক করতে চাই।'],
  stroke:['Hello, I would like to ask about physiotherapy after a stroke.','নমস্কার, স্ট্রোকের পর ফিজিওথেরাপি সম্পর্কে জানতে চাই।'],
  surgery:['Hello, I would like to ask about physiotherapy after an operation.','নমস্কার, অপারেশনের পর ফিজিওথেরাপি সম্পর্কে জানতে চাই।'],
  home:['Hello, I would like to book a home visit. My area: ','নমস্কার, হোম ভিজিট বুক করতে চাই। আমার এলাকা: ']
 };
 const wa=(sel,en,bn,l)=>document.querySelectorAll(sel).forEach(a=>a.href='https://wa.me/'+num+'?text='+encodeURIComponent(l==='bn'?bn:en));
 const setLang=l=>{
  document.body.classList.toggle('bn',l==='bn');
  document.documentElement.lang=l==='bn'?'bn':'en';
  document.getElementById('l-en').setAttribute('aria-pressed',l!=='bn');
  document.getElementById('l-bn').setAttribute('aria-pressed',l==='bn');
  document.querySelectorAll('.js-wa').forEach(a=>a.href='https://wa.me/'+num+'?text='+encodeURIComponent(l==='bn'?msg.bn:msg.en));
  document.querySelectorAll('.js-wa-class').forEach(a=>a.href='https://wa.me/'+num+'?text='+encodeURIComponent(l==='bn'?msg.bnc:msg.enc));
  wa('.js-wa-cup',msg.encup,msg.bncup,l);
  wa('.js-wa-yoga',msg.enyoga,msg.bnyoga,l);
  wa('.js-wa-zumba',msg.enzumba,msg.bnzumba,l);
  document.querySelectorAll('.js-wam').forEach(a=>{const m=wam[a.dataset.k];if(m)a.href='https://wa.me/'+num+'?text='+encodeURIComponent(l==='bn'?m[1]:m[0])});
  try{localStorage.setItem('lang',l)}catch(e){}
 };
 let start='en';
 try{start=localStorage.getItem('lang')||(navigator.language||'').startsWith('bn')&&'bn'||'en'}catch(e){}
 document.getElementById('l-en').addEventListener('click',()=>setLang('en'));
 document.getElementById('l-bn').addEventListener('click',()=>setLang('bn'));
 setLang(start);
}
