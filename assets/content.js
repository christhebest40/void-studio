
(() => {
 const key=document.body.dataset.project||'index';
 if(new URLSearchParams(location.search).has('preview'))document.body.classList.add('is-preview');
 let current=0;
 const choices=[...document.querySelectorAll('[data-choice-index]')];
 function pick(index){current=index;choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));const selected=choices[index]?.querySelector('span')?.textContent||'';const target=document.querySelector('#selected');if(target)target.textContent=selected;const input=document.querySelector('input[name=selection]');if(input)input.value=selected;}
 choices.forEach((b,i)=>b.addEventListener('click',()=>pick(i)));
 let bag=0;const cart=document.querySelector('#cart-count'),status=document.querySelector('#cart-status');
 document.querySelector('#add-demo')?.addEventListener('click',()=>{bag++;cart.textContent=bag;status.textContent='Added '+document.querySelector('#selected').textContent+' to your demo bag. No order placed.';});
 document.querySelector('#clear-demo')?.addEventListener('click',()=>{bag=0;cart.textContent='0';status.textContent='Your demo bag is empty. No purchase is made.';});
 fetch('./content.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Content not available');return r.json();}).then(all=>{const c=all[key]||{};document.querySelectorAll('[data-edit]').forEach(e=>{if(typeof c[e.dataset.edit]==='string')e.textContent=c[e.dataset.edit];});document.querySelectorAll('[data-list]').forEach(e=>{const value=c[e.dataset.list]?.[Number(e.dataset.index)];if(typeof value==='string')e.textContent=value;});document.querySelectorAll('[data-image]').forEach(e=>{const value=c[e.dataset.image];if(typeof value==='string'&&/^https:\/\//i.test(value)&&e.getAttribute('src')!==value){e.hidden=false;e.src=value;}});if(/^#[0-9a-f]{6}$/i.test(c.accent||'')){document.documentElement.style.setProperty('--accent',c.accent);document.body.style.setProperty('--accent',c.accent);}if(key==='index'){document.querySelectorAll('a.project').forEach(a=>{const project=a.getAttribute('href')?.split('.')[0];const brand=all[project]?.brand;if(typeof brand==='string'){const label=a.querySelector('.preview-name');if(label)label.textContent=brand;const caption=a.querySelector('.project-caption span');if(caption)caption.textContent=brand+' — full website concept';}});const footer=document.querySelector('footer .wordmark');if(footer&&typeof c.brand==='string')footer.textContent=c.brand;}if(choices.length)pick(current);}).catch(()=>{});
})();

document.querySelectorAll('.preview-stage').forEach(stage=>{const frame=stage.querySelector('iframe');const fit=()=>{const scale=stage.clientWidth/1120;frame.style.transform='scale('+scale+')';frame.style.height=Math.max(800,stage.clientHeight/Math.max(.01,scale))+'px';};fit();if('ResizeObserver' in window)new ResizeObserver(fit).observe(stage);else window.addEventListener('resize',fit);});
