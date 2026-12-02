const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const seo=require('./seo.cjs');
const dir=path.resolve(process.env.GERMIE_DATA_DIR||path.join(__dirname,'.local'));
const settingsFile=path.join(dir,'commerce.json'), ordersFile=path.join(dir,'orders.json');
const defaults={cod:true,qr:false,bin:'',account:'',holder:'',shipping:30000,express:50000,telegram:false,chat:'',token:''};
const statuses=['Mới','Đang chuẩn bị','Đang giao','Hoàn tất','Đã hủy'];
const paymentStatuses=['Chờ thanh toán','Đã thanh toán','Đã hoàn tiền'];
const sending=new Set();
const read=(file,fallback)=>{
 try{return JSON.parse(fs.readFileSync(file,'utf8'));}
 catch(error){if(error.code!=='ENOENT')throw error;return fallback;}
};
function write(file,data){
 fs.mkdirSync(dir,{recursive:true});
 const draft=file+'.tmp';
 fs.writeFileSync(draft,JSON.stringify(data),{mode:0o600});
 fs.renameSync(draft,file);
}
function settings(){return {...defaults,...read(settingsFile,{})};}
function list(){return read(ordersFile,[]);}
const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const fail=message=>{throw new Error(message);};
function config(admin=false){
 const c=settings();
 if(!admin)return {cod:c.cod,qr:c.qr,shipping:c.shipping,express:c.express};
 const {token,...safe}=c;
 return {...safe,hasToken:Boolean(token)};
}
function save(input){
 const old=settings();
 const c={cod:input.cod===true,qr:input.qr===true,bin:clean(input.bin,20),account:clean(input.account,40),holder:clean(input.holder,100),
  shipping:input.shipping,express:input.express,telegram:input.telegram===true,chat:clean(input.chat,100),token:input.clearToken===true?'':clean(input.token,200)||old.token};
 if(!c.cod&&!c.qr)fail('Cần bật ít nhất một phương thức thanh toán.');
 if(![c.shipping,c.express].every(f=>Number.isInteger(f)&&f>=0&&f<=1000000))fail('Phí giao hàng không hợp lệ.');
 if(c.qr&&(!/^\d{6}$/.test(c.bin)||!/^\d{5,30}$/.test(c.account)||!c.holder))fail('Nhập BIN ngân hàng 6 số, số tài khoản và tên chủ tài khoản.');
 if(c.token&&!/^\d{5,20}:[A-Za-z0-9_-]{20,100}$/.test(c.token))fail('Bot token không đúng định dạng.');
 if(c.telegram&&(!c.token||! /^-?\d{3,22}$/.test(c.chat)))fail('Nhập bot token và Chat ID dạng số.');
 write(settingsFile,c);
 return config(true);
}
function qrFor(order){
 if(!order.bank)return null;
 const {bin,account,holder}=order.bank;
 const url=new URL('https://img.vietqr.io/image/'+bin+'-'+account+'-compact2.svg');
 url.search=new URLSearchParams({amount:String(order.total),addInfo:order.id,accountName:holder}).toString();
 return {...order.bank,url:url.href,reference:order.id};
}
function receipt(order){return {id:order.id,total:order.total,payment:order.payment,bank:qrFor(order)};}
const variantKey=(id,size)=>JSON.stringify([id,size]);
function reservations(orders,byVariant=false){
 const counts=new Map();
 for(const order of orders){
  if(order.status==='Đã hủy')continue;
  for(const line of order.lines){
   const key=byVariant?variantKey(line.id,line.size):line.id;
   counts.set(key,(counts.get(key)||0)+line.qty);
  }
 }
 return counts;
}
function shelf(){
 const orders=list(), counted=reservations(orders), byVariant=reservations(orders,true);
 return seo.catalog().map(p=>{
  if(p.variants?.length){
   const variants=p.variants.map(v=>({...v,stock:Math.max(0,v.stock-(byVariant.get(variantKey(p.id,v.name))||0))}));
   return {...p,variants,stock:variants.reduce((sum,v)=>sum+v.stock,0)};
  }
  return p.stock==null?p:{...p,stock:Math.max(0,p.stock-(counted.get(p.id)||0))};
 });
}
function place(input){
 if(!input||typeof input!=='object'||!/^[0-9a-f-]{20,48}$/i.test(input.requestId||''))fail('Phiên đặt hàng không hợp lệ. Vui lòng tải lại giỏ hàng.');
 const all=list(), existing=all.find(o=>o.requestId===input.requestId);
 if(existing)return {receipt:receipt(existing)};
 const c=settings();
 const customer=clean(input.customer,100), phone=clean(input.phone,20), email=clean(input.email,254), address=clean(input.address,350);
 if(!customer||!/^[+\d(). -]{9,20}$/.test(phone)||phone.replace(/\D/g,'').length<9||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!address)fail('Kiểm tra tên, số điện thoại, email và địa chỉ giao hàng.');
 if(!Array.isArray(input.lines)||input.lines.length<1||input.lines.length>50)fail('Giỏ hàng không hợp lệ.');
 if(!['standard','express'].includes(input.shipping))fail('Chọn phương thức giao hàng.');
 if(!((input.payment==='COD'&&c.cod)||(input.payment==='QR'&&c.qr)))fail('Phương thức thanh toán đã thay đổi. Vui lòng tải lại trang.');
 const catalog=new Map(shelf().map(p=>[p.id,p])), requested=new Map();
 const lines=input.lines.map(line=>{
  const p=catalog.get(line?.id);
  if(!p||!p.sizes.includes(line.size)||!p.colors.includes(line.color)||!Number.isInteger(line.qty)||line.qty<1||line.qty>50)fail('Một sản phẩm hoặc phân loại trong giỏ không còn khả dụng.');
  const option=p.variants?.find(v=>v.name===line.size);
  const key=option?variantKey(p.id,line.size):p.id;
  const qty=(requested.get(key)||0)+line.qty, stock=option?.stock??p.stock;
  if(stock!=null&&qty>stock)fail('Sản phẩm '+p.name+' không còn đủ hàng.');
  requested.set(key,qty);
  return {id:p.id,name:p.name,size:line.size,color:line.color,qty:line.qty,price:option?.price??p.price};
 });
 const express=input.shipping==='express', shipping=express?c.express:c.shipping;
 const total=lines.reduce((sum,l)=>sum+l.qty*l.price,shipping);
 if(!Number.isSafeInteger(total)||total<=0)fail('Tổng tiền đơn hàng không hợp lệ.');
 if(input.expectedTotal!==total)fail('Giá hoặc phí giao hàng đã thay đổi. Tải lại trang để xem tổng mới.');
 let id;
 do{id='GE'+crypto.randomBytes(6).toString('hex').toUpperCase();}while(all.some(o=>o.id===id));
 const order={id,requestId:input.requestId,created:Date.now(),customer,phone,email,address,shipping,shippingLabel:express?'Giao nhanh':'Tiêu chuẩn',lines,total,
  payment:input.payment,status:'Mới',paymentStatus:'Chờ thanh toán',telegramStatus:c.telegram?'Chờ gửi':'Chưa bật',
  bank:input.payment==='QR'?{bin:c.bin,account:c.account,holder:c.holder}:null};
 write(ordersFile,[order,...all]);
 return {receipt:receipt(order),notify:c.telegram?id:null};
}
function lookup(input){
 const id=clean(input?.id,32).toUpperCase(), raw=clean(input?.phone,24);
 const phoneKey=value=>String(value).replace(/\D/g,'').replace(/^84(?=\d{9}$)/,'0');
 if(!/^GE[A-F0-9]{12}$/.test(id)||!/^\+?[0-9(). -]{9,24}$/.test(raw))return null;
 const phone=phoneKey(raw);
 if(phone.length<9||phone.length>15)return null;
 const order=list().find(o=>o.id===id&&phoneKey(o.phone)===phone);
 if(!order)return null;
 const result=receipt(order);
 return {...result,bank:order.status==='Đã hủy'||order.paymentStatus!=='Chờ thanh toán'?null:result.bank,
  status:order.status,paymentStatus:order.paymentStatus,shippingLabel:order.shippingLabel};
}
function update(id,input){
 const all=list(), order=all.find(o=>o.id===id);
 if(!order)fail('Không tìm thấy đơn.');
 if(!statuses.includes(input.status)||!paymentStatuses.includes(input.paymentStatus))fail('Trạng thái không hợp lệ.');
 if(order.status==='Đã hủy'&&input.status!=='Đã hủy')fail('Đơn đã hủy cần tạo lại để giữ đúng tồn kho.');
 order.status=input.status;order.paymentStatus=input.paymentStatus;order.note=clean(input.note,1500);
 write(ordersFile,all);
 return order;
}
async function telegram(text){
 const c=settings();
 if(!c.telegram||!c.token||!c.chat)fail('Telegram chưa được bật hoặc chưa đủ cấu hình.');
 try{
  const r=await fetch('https://api.telegram.org/bot'+c.token+'/sendMessage',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({chat_id:c.chat,text}),signal:AbortSignal.timeout(8000)});
  const result=await r.json();
  if(!r.ok||!result.ok)fail('Telegram từ chối gửi. Kiểm tra token, Chat ID và quyền của bot.');
 }catch(error){if(error.name==='TimeoutError'||error.name==='TypeError')fail('Không kết nối được Telegram.');throw error;}
}
async function notify(id){
 if(sending.has(id))return;
 const order=list().find(o=>o.id===id);
 if(!order||order.telegramStatus==='Đã gửi')return;
 sending.add(id);
 let status='Đã gửi';
 try{
  const VND=new Intl.NumberFormat('vi-VN').format(order.total);
  await telegram('Germie · Đơn mới '+order.id+'\nTổng tiền: '+VND+' VND\nThanh toán: '+(order.payment==='QR'?'QR ngân hàng':'COD')+'\nMở mục Đơn hàng trong trang quản trị để xử lý.');
 }catch{status='Gửi lỗi';}
 finally{sending.delete(id);}
 const all=list(), current=all.find(o=>o.id===id);
 if(current){current.telegramStatus=status;write(ordersFile,all);}
 return status;
}
module.exports={config,save,list,shelf,place,lookup,update,notify,test:()=>telegram('Germie · Kết nối Telegram thành công.')};
