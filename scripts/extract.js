(()=>{const out=[];const root=document.querySelector('#brx-content')||document.body;
const bgi=e=>{const m=getComputedStyle(e).backgroundImage.match(/url\("([^"]+)"\)/);return m?m[1]:null};
function walk(e,d){if(!e||e.nodeType!==1)return;const t=e.tagName.toLowerCase();const cs=getComputedStyle(e);if(cs.display==='none')return;
if(/^(script|style|noscript|svg|form|select)$/.test(t))return;
if(e.matches('.chbs-main,[class*=chbs]')){out.push({k:'BOOKING_WIDGET'});return}
const b=bgi(e);if(b)out.push({k:'bg',src:b,tag:t,id:e.id});
if(/^h[1-6]$/.test(t)){out.push({k:t,text:e.innerText.trim()});return}
if(t==='p'||t==='li'){const x=e.innerText.trim();if(x)out.push({k:t,text:x});return}
if(t==='img'){out.push({k:'img',src:e.currentSrc||e.src,alt:e.alt,w:e.naturalWidth,h:e.naturalHeight});return}
if(t==='a'){const x=e.innerText.trim().replace(/\s+/g,' ');out.push({k:'a',text:x,href:e.getAttribute('href')});e.querySelectorAll('img').forEach(i=>out.push({k:'img',src:i.currentSrc||i.src,alt:i.alt}));return}
if(t==='video'){out.push({k:'video',src:e.currentSrc||e.querySelector('source')?.src});return}
if(t==='section')out.push({k:'SECTION',id:e.id});
if(e.children.length===0){const x=e.innerText?.trim();if(x)out.push({k:t,text:x,cls:e.className.slice(0,40)})}
for(const c of e.children)walk(c,d+1)}
walk(root,0);return JSON.stringify({title:document.title,desc:document.querySelector('meta[name=description]')?.content,out})})()
