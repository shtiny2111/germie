const Tracking = (() => {
 const consentKey='germie-tracking-consent', logKey='germie-tracking-events';
 const fallback={mode:'test',meta:'',ga4:'',ads:'',label:'',conversion:'none'};
 let config=fallback, ready=false, queued=[], googleLoaded=false, metaLoaded=false;
 const read=(key,other)=>{try{return JSON.parse(localStorage.getItem(key))??other;}catch{return other;}};
 const consent=()=>read(consentKey,null);
 const log=()=>read(logKey,[]);
 const remember=entry=>{
  try{localStorage.setItem(logKey,JSON.stringify([entry,...log()].slice(0,30)));}
  catch{}
 };
 const googleEvents={page_view:'page_view',view_item:'view_item',add_to_cart:'add_to_cart',begin_checkout:'begin_checkout'};
 const metaEvents={page_view:'PageView',view_item:'ViewContent',add_to_cart:'AddToCart',begin_checkout:'InitiateCheckout'};
 function script(src){
  const tag=document.createElement('script');tag.async=true;tag.src=src;document.head.append(tag);
 }
 function initialize(){
  if(config.meta&&!metaLoaded){
   const pixel=function(){if(pixel.callMethod)pixel.callMethod.apply(pixel,arguments);else pixel.queue.push(arguments);};
   pixel.push=pixel;pixel.loaded=true;pixel.version='2.0';pixel.queue=[];
   window.fbq=window._fbq=pixel;pixel('init',config.meta);
   script('https://connect.facebook.net/en_US/fbevents.js');metaLoaded=true;
  }
  const googleId=config.ga4||config.ads;
  if(googleId&&!googleLoaded){
   window.dataLayer=window.dataLayer||[];
   window.gtag=function(){window.dataLayer.push(arguments);};
   window.gtag('js',new Date());
   if(config.ga4)window.gtag('config',config.ga4,{send_page_view:false});
   if(config.ads)window.gtag('config',config.ads,{send_page_view:false});
   script('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(googleId));googleLoaded=true;
  }
 }
 function pageLocation(){
  const current=new URL(location.href);
  const measured=new URL(current.origin+current.pathname);
  if(/^#(?:home|lookbook|danh-muc|san-pham|tap-chi|thanh-toan)(?:\/[A-Za-z0-9_%.-]{1,80})?$/.test(current.hash))measured.hash=current.hash;
  for(const key of ['utm_source','utm_medium','utm_campaign','utm_id','utm_content','utm_term','gclid','gbraid','wbraid','fbclid']){
   const value=current.searchParams.get(key);
   if(value&&value.length<=200)measured.searchParams.set(key,value);
  }
  return measured.href;
 }
 function dispatch(name,data){
  const enabled=config.mode==='live'&&consent()===true;
  const demo=name==='purchase_demo';
  const configured=Boolean(config.meta||config.ga4||config.ads);
  const logEvent=enabled&&configured&&!demo;
  remember({name,time:Date.now(),outcome:demo?'Đơn mô phỏng · chỉ ghi nội bộ':config.mode==='test'?'Chế độ kiểm thử':!enabled?'Chờ đồng ý hoặc đã từ chối':configured?'Đã đưa vào hàng đợi thẻ':'Chưa cấu hình mã',value:data.value,itemCount:data.items?.reduce((n,i)=>n+i.quantity,0)});
  if(!logEvent)return;
  initialize();
  const items=data.items||[];
  const money=typeof data.value==='number'?{value:data.value,currency:'VND'}:{};
  if(googleLoaded){
   const details=name==='page_view'?{page_location:pageLocation(),page_title:document.title}:{...money,items};
   if(config.ga4)window.gtag('event',googleEvents[name],{...details,send_to:config.ga4});
   if(config.ads&&name==='page_view')window.gtag('event','page_view',{...details,send_to:config.ads});
   if(config.ads&&config.label&&name===config.conversion)window.gtag('event','conversion',{...money,send_to:config.ads+'/'+config.label});
  }
  if(metaLoaded)window.fbq('track',metaEvents[name],name==='page_view'?{}:{...money,content_type:'product',content_ids:items.map(i=>i.item_id),contents:items.map(i=>({id:i.item_id,quantity:i.quantity,item_price:i.price})),num_items:items.reduce((n,i)=>n+i.quantity,0)});
 }
 function track(name,data={}){
  if(!ready){queued.push([name,data]);return;}
  dispatch(name,data);
 }
 function showPreferences(){
  const element=document.querySelector('#tracking-options');
  if(element.open)return;
  element.showModal();
 }
 async function start(){
  if(!document.querySelector('#tracking-options'))return;
  try{
   const response=await fetch('/api/tracking',{cache:'no-store'});
   if(response.ok)config={...fallback,...await response.json()};
  }catch{}
  ready=true;
  queued.forEach(([n,d])=>dispatch(n,d));queued=[];
  const banner=document.querySelector('#tracking-notice');
  if(config.mode==='live'&&(config.meta||config.ga4||config.ads)&&consent()===null)banner.hidden=false;
 }
 document.addEventListener('click',event=>{
  const link=event.target.closest('[data-tracking-menu]');
  if(link)showPreferences();
  const button=event.target.closest('[data-tracking-choice]');
  if(!button)return;
  const allow=button.dataset.trackingChoice==='yes';
  localStorage.setItem(consentKey,JSON.stringify(allow));
  document.querySelector('#tracking-notice').hidden=true;
  const dialog=document.querySelector('#tracking-options');
  if(dialog.open)dialog.close();
  if(!allow&&(googleLoaded||metaLoaded))location.reload();
  if(allow&&ready&&config.mode==='live')dispatch('page_view',{});
 });
 window.addEventListener('storage',e=>{
  if(e.key===consentKey&&consent()!==true&&(googleLoaded||metaLoaded))location.reload();
 });
 return {start,track,log,clear:()=>localStorage.removeItem(logKey)};
})();
