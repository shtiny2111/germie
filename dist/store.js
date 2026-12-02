const Germie = (() => {
 const key = 'germie-management-v1';
 const defaults = {products:null,orders:[],members:[],posts:[],payments:[
 {id:'COD',active:true,note:'Thanh toán khi nhận hàng'},
 {id:'Chuyển khoản',active:true,note:'Chuyển khoản ngân hàng'},
 {id:'MoMo',active:true,note:'Ví điện tử MoMo'},
 {id:'VNPay',active:true,note:'Cổng thanh toán VNPay'}
 ],settings:{name:'Germie Clothing',hero:'Mềm mại.|Đầy bản sắc.',tagline:'Design for you…',notice:'GERMIE CLOTHING · THỜI TRANG NỮ',email:'',shipping:30000,express:50000}};
 function read(){
  try{const saved=JSON.parse(localStorage.getItem(key));return {...structuredClone(defaults),...saved,settings:{...defaults.settings,...saved?.settings}};}
  catch{return structuredClone(defaults);}
 }
 const write = state => localStorage.setItem(key,JSON.stringify(state));
 const update = fn => {const state=read();fn(state);write(state);return state;};
 const id = prefix => prefix+'-'+(globalThis.crypto?.randomUUID?.().slice(0,8) || Date.now().toString(36)).toUpperCase();
 const text = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function url(value, fallback=''){
  const s=String(value??'').trim();
  if(/^\/uploads\/[a-f0-9]{32}\.(?:jpg|png|webp)$/.test(s)||/^assets\/[a-z0-9._-]+$/i.test(s)||/^https:\/\//i.test(s))return s;
  return fallback;
 }
 return {read,write,update,id,text,url};
})();

