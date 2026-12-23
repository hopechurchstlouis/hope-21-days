const $=s=>document.querySelector(s)
const dialog=$('dialog'), key='hope-2027-plan-v2'
const names=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
let done=new Set(),week=0,promptEvent
function warn(){$('#save').textContent='Storage unavailable. Your checkmarks may disappear when you leave.'}
function restore(){
 try{done=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(n=>Number.isInteger(n)&&n>=0&&n<21))}
 catch{warn()}
}
restore()
const day=n=>weeks[Math.floor(n/7)]?.days[n%7]
const pending=()=>Array.from({length:21},(_,i)=>i).find(i=>day(i)&&!done.has(i))
if(typeof weeks!=='undefined')week=Math.floor((pending()??0)/7)
function button(label,action,cls=''){
 const b=document.createElement('button')
 b.className=cls;b.textContent=label;b.onclick=action
 return b
}
function render(){
 $('#count').textContent=done.size+' of 21 days'
 $('progress').value=done.size
 const n=pending()
 $('#next').hidden=!weeks.some(Boolean)
 $('#next').replaceChildren(n===undefined?(done.size===21?'All 21 days complete!':'All available studies complete!'):button((done.size?'Continue':'Start')+' day '+(n+1)+'  →',()=>read(n),'primary'))
 $('nav').replaceChildren(...weeks.map((w,i)=>{
 const b=button('Week '+(i+1),()=>{week=i;render();$('nav').children[i].focus()})
 b.setAttribute('aria-pressed',String(i===week));return b
 }))
 const w=weeks[week],plan=$('#plan')
 if(!w){plan.innerHTML='<h3>January '+(4+7*week)+'–'+(10+7*week)+'</h3><p>This week’s family studies are coming soon.</p>';return}
 plan.innerHTML='<h3>'+w.title+'</h3>'
 w.days.forEach(([title,ref],i)=>{
 const id=week*7+i,checked=done.has(id)
 const b=button('',()=>read(id),'row'+(checked?' done':''))
 b.innerHTML='<i aria-hidden="true">'+(checked?'✓':id+1)+'</i><span><em>'+names[i]+' · Jan '+(4+id)+(checked?' · Complete':'')+'</em>'+title+'</span>'
 plan.append(b)
 })
}
function openPanel(content){
 $('#body').innerHTML=content
 dialog.showModal();dialog.scrollTop=0
}
let fastOpened=false
function read(n,archived=false){
 if(!archived&&typeof window!=='undefined'){
   window.unityEvent?.('page_view','21-days/day-'+(n+1),'21 Days · Day '+(n+1))
   if(!done.size&&!fastOpened){fastOpened=true;window.unityEvent?.('fast_start')}
 }
 const [title,ref,act,talk,pray]=archived?december[0].days[n]:day(n)
 const checked=archived?previous().includes(n):done.has(n)
 const chapter=ref.split(':')[0].replace(' ','.').replace('Luke','LUK').replace('Proverbs','PRO').replace('Matthew','MAT')
 openPanel('<small>'+(archived?'DEC '+(14+n)+', 2026':'DAY '+(n+1))+' · '+names[n%7].toUpperCase()+'</small><h2 id="heading">'+title+'</h2><a target="_blank" rel="noopener noreferrer" href="https://www.bible.com/bible/116/'+chapter+'.NLT">Read '+ref+' ↗</a><p>'+act+'</p><h3>Talk together</h3><p>'+talk+'</p><h3>Pray together</h3><p>'+pray+'</p>')
 if(archived)$('#heading').after(serviceLink(studies.find(item=>item[0]==='12.13.2026')))
 $('#body').append(button(checked?'Undo completion':'✓  Mark day '+(n+1)+' complete',()=>{
   if(archived){
     const marked=new Set(previous())
     if(checked)marked.delete(n);else marked.add(n)
     try{localStorage.setItem('hope-2027-family-v1',JSON.stringify([...marked]))}catch{alert('Unable to save progress on this device.');return}
     dialog.close();showStudyDecember(n);return
   }
   if(done.has(n))done.delete(n);else{
    done.add(n)
    if(done.size===21)window.unityEvent?.('fast_finish')
   }
   try{localStorage.setItem(key,JSON.stringify([...done]))}catch{warn()}
   dialog.close();week=Math.floor(n/7);render()
   $('#plan').children[n%7+1].focus({preventScroll:true})
 },'primary'))
}
addEventListener('storage',e=>{if(e.key===key&&!dialog.open){restore();render()}})
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e})
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone
if(installed())$('#install').hidden=true
addEventListener('appinstalled',()=>$('#install').hidden=true)
$('#install').onclick=async()=>{
 if(promptEvent){const e=promptEvent;promptEvent=null;await e.prompt();return}
 openPanel('<h2 id="heading">Install the app</h2><p>Install before starting your plan. Your checkmarks stay in the browser or app where you make them.</p><h3>iPhone or iPad</h3><p>Open this page in Safari.</p><ol><li>Tap the three lines to the left of the address bar, then tap <b>Share</b>. If you already see the Share icon (a square with an up arrow), tap it directly.</li><li>Scroll down and tap <b>Add to Home Screen</b>. If needed, tap <b>More</b> to find it.</li><li>Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.</li></ol><h3>Android</h3><p>Open in Chrome, tap ⋮ and choose Add to Home screen, then Install if offered.</p><h3>Computer</h3><p>Open in Chrome or Edge and use the install option in the address bar or browser menu. You can also bookmark this page.</p>')
}
if(typeof weeks==='undefined')$('#plan').textContent='Studies could not load. Reconnect and refresh this page.'
else render()
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>$('#save').textContent+=' Offline access unavailable.')
