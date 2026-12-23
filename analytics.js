(()=>{
 const id='G-3N6709T232'
 const choice='unity-metrics-v1'
 const base=location.origin+'/hope-21-days/'
 const status=document.getElementById('metricsStatus')
 const box=document.getElementById('metrics')
 let active=false,loaded=false
 function tag(){window.dataLayer.push(arguments)}
 function mode(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone?'installed':'browser'}
 function track(event,path='',title='Hope Church UNITY App'){
  if(!active)return
  tag('event',event,{send_to:id,page_location:base+path,page_title:title,page_referrer:'',access_mode:mode()})
 }
 window.unityEvent=track
 function enable(){
  if(active||!/^G-[A-Z0-9]+$/.test(id)||location.hostname!=='hopechurchstlouis.github.io')return
  active=true
  window['ga-disable-'+id]=false
  window.dataLayer=window.dataLayer||[]
  if(!loaded){
   loaded=true
   tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
   tag('js',new Date())
   tag('config',id,{send_page_view:false,cookie_prefix:'unity',cookie_domain:'none',cookie_path:'/hope-21-days/',allow_google_signals:false,allow_ad_personalization_signals:false,page_location:base,page_referrer:''})
   const script=document.createElement('script')
   script.async=true;script.referrerPolicy='no-referrer'
   script.src='https://www.googletagmanager.com/gtag/js?id='+id
   document.head.append(script)
  }
  track('page_view')
  track(mode()+'_open')
 }
 function set(value){
  try{localStorage.setItem(choice,value)}catch{}
  box.hidden=true
  if(value==='yes')enable()
  else{
   active=false
   window['ga-disable-'+id]=true
   for(const pair of document.cookie.split(';')){
    const name=pair.trim().split('=')[0]
    if(/^unity_+ga(?:_|$)/.test(name))for(const path of ['/hope-21-days/','/hope-21-days','/'])document.cookie=name+'=; Max-Age=0; Path='+path+'; Secure'
   }
   if(loaded)location.reload()
  }
  status.textContent=value==='yes'?'Analytics allowed':'Analytics off'
 }
 document.getElementById('allowMetrics').onclick=()=>set('yes')
 document.getElementById('denyMetrics').onclick=()=>set('no')
 document.getElementById('privacy').onclick=()=>{box.hidden=false;box.focus()}
 let pref
 try{pref=localStorage.getItem(choice)}catch{}
 if(pref==='yes'||pref==='no')set(pref)
 else box.hidden=false
 addEventListener('storage',e=>{if(e.key===choice&&e.newValue!=='yes'&&active)location.reload()})
})()
