(()=>{const $=(s,c=document)=>c.querySelector(s),n=$('#nav'),b=$('.nav-toggle');
const set=o=>{n.classList.toggle('open-menu',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''};
b.onclick=()=>set(!n.classList.contains('open-menu'));$('.nav-links').onclick=e=>{if(e.target.closest('a'))set(false)};
addEventListener('keydown',e=>{if(e.key=='Escape'&&n.classList.contains('open-menu')){set(false);b.focus()}});
/* call bar: in once the opening starts, away for the form and for anything being typed */
const bar=$('.bar'),go=$('#go');if(bar){const f=()=>{const a=document.activeElement,t=a&&/INPUT|TEXTAREA/.test(a.tagName);bar.classList.toggle('off',t||scrollY<innerHeight*.35||!!go&&go.getBoundingClientRect().top<innerHeight*.75)};addEventListener('scroll',f,{passive:true});addEventListener('focusin',f);addEventListener('focusout',()=>setTimeout(f,60));f()}
/* open or closed, by their posted hours, Pacific time */
const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date).map(x=>[x.type,x.value])),d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),m=+p.hour*60+ +p.minute,wk=d>0&&d<6;
const say=wk&&m>=480&&m<990?'Open now, until 4:30 pm.':wk&&m<480?'Closed now. Opens today at 8 am.':'Closed now. Opens '+(d>4||d==0&&0?'Monday':d==0?'tomorrow':'tomorrow')+' at 8 am.';
document.querySelectorAll('.now').forEach(e=>e.textContent=say+' '+e.textContent);
const f=$('form');if(f)f.addEventListener('submit',e=>{e.preventDefault();$('.note',f).textContent='This is a preview, so the form is not connected yet. Call (509) 943-6399.'});
})();
