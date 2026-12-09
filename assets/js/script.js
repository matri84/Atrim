(() => {
 const sidebar=document.getElementById('sidebar'), overlay=document.getElementById('overlay');
 const close=()=>{sidebar.classList.remove('open');overlay.classList.remove('show')};
 document.getElementById('open')?.addEventListener('click',()=>{sidebar.classList.add('open');overlay.classList.add('show')});
 document.getElementById('close')?.addEventListener('click',close);overlay?.addEventListener('click',close);
 document.querySelectorAll('.group-title').forEach(btn=>btn.addEventListener('click',()=>{
   const box=btn.nextElementSibling,hide=!box.hidden;box.hidden=hide;btn.querySelector('span').textContent=hide?'›':'⌄';
 }));
 const nav=document.getElementById('nav'),search=document.getElementById('search'),crumb=document.getElementById('crumb');
 nav.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const t=document.querySelector(a.getAttribute('href'));if(t)crumb.textContent=t.querySelector('h1,h2')?.textContent||a.textContent.trim();close()}));
 const sections=[...document.querySelectorAll('.doc-section')];
 if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;nav.querySelectorAll('.nav-link').forEach(a=>{const active=a.hash==='#'+e.target.id;a.classList.toggle('active',active);if(active)crumb.textContent=a.textContent.trim()})}),{rootMargin:'-18% 0px -72% 0px'});sections.forEach(s=>obs.observe(s))}
 search?.addEventListener('input',()=>{const q=search.value.trim().toLocaleLowerCase('fa');nav.querySelectorAll('.nav-link').forEach(a=>a.hidden=!a.textContent.toLocaleLowerCase('fa').includes(q));nav.querySelectorAll('.nav-group').forEach(g=>{const found=[...g.querySelectorAll('.nav-link')].some(a=>!a.hidden);g.hidden=!!q&&!found;if(q&&found)g.querySelector('.children').hidden=false})});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();search.focus()}if(e.key==='Escape')close()});
 document.querySelectorAll('.copy-code').forEach(btn=>btn.addEventListener('click',async()=>{const text=btn.closest('.code-block')?.querySelector('pre')?.innerText||'',old=btn.textContent;try{await navigator.clipboard.writeText(text);btn.textContent='کپی شد ✓'}catch{const area=document.createElement('textarea');area.value=text;document.body.appendChild(area);area.select();try{document.execCommand('copy');btn.textContent='کپی شد ✓'}catch{btn.textContent='کپی نشد'}area.remove()}setTimeout(()=>btn.textContent=old,1500)}));
})();