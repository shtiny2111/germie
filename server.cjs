const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const seo=require('./seo.cjs');
const commerce=require('./commerce.cjs');
const navigation=require('./navigation.cjs');
const crypto = require('node:crypto');

const root = path.join(__dirname, 'dist');
const hosted=process.env.RENDER==='true';
const dataDir=path.resolve(process.env.GERMIE_DATA_DIR||path.join(__dirname,'.local'));
const diskConfigured=process.env.GERMIE_DATA_DIR;
if(hosted&&(!diskConfigured||!path.isAbsolute(diskConfigured)||!fs.statSync(dataDir,{throwIfNoEntry:false})?.isDirectory()))throw Error('Germie requires a mounted persistent disk configured as GERMIE_DATA_DIR.');
const serviceUrl=hosted?new URL(process.env.RENDER_EXTERNAL_URL):null;
const canonicalUrl=hosted&&process.env.GERMIE_PUBLIC_ORIGIN?new URL(process.env.GERMIE_PUBLIC_ORIGIN):serviceUrl;
if(hosted&&[serviceUrl,canonicalUrl].some(u=>u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash))throw Error('Germie requires valid HTTPS origins.');
const allowedOrigins=new Map(hosted?[serviceUrl,canonicalUrl].map(u=>[u.host,u.origin]):[]);
const secureCookie=hosted?'; Secure':'';
const uploadDir=path.join(dataDir,'uploads');
const imageLimit=8*1024*1024;
const uploadPath=/^\/uploads\/([a-f0-9]{32}\.(?:jpg|png|webp))$/;
const trackingFile=path.join(dataDir,'tracking.json');
const trackingDefault={mode:'test',meta:'',ga4:'',ads:'',label:'',conversion:'none'};
const accountFile = path.join(dataDir, 'admin.json');
const port = Number(hosted?process.env.PORT||10000:process.env.GERMIE_PORT||4173);
const cookieName = 'germie_admin_session';
const sessionLifetime = 8 * 60 * 60 * 1000;
const sessions = new Map();
const attempts = new Map();
const mime = {'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};

function hash(password, salt) {
 return crypto.scryptSync(password, salt, 64);
}
function createAccount() {
 fs.mkdirSync(dataDir, {recursive:true});
 const password = hosted?process.env.GERMIE_ADMIN_PASSWORD:crypto.randomBytes(16).toString('base64url');
 if(typeof password!=='string'||password.length<16||password.length>255)throw Error('Set GERMIE_ADMIN_PASSWORD to 16–255 characters before starting Germie.');
 const salt = crypto.randomBytes(16).toString('hex');
 const credential = {username:'admin', salt, hash:hash(password,salt).toString('hex')};
 fs.writeFileSync(accountFile, JSON.stringify(credential), {flag:'wx',mode:0o600});
 return password;
}
if (!fs.existsSync(accountFile)) {
 const password = createAccount();
 console.log('Tài khoản quản trị: admin');
 if(!hosted)console.log('Mật khẩu: '+password);
} else if (process.argv.includes('--init')) {
 console.log('Tài khoản admin đã tồn tại.');
}
if (process.argv.includes('--init')) process.exit(0);

function readAccount() { return JSON.parse(fs.readFileSync(accountFile,'utf8')); }
function matchPassword(password, account) {
 return typeof password==='string' && password.length<256 &&
  crypto.timingSafeEqual(hash(password,account.salt),Buffer.from(account.hash,'hex'));
}
function sessionId(req) {
 return (req.headers.cookie || '').match(/(?:^|;\s*)germie_admin_session=([a-f0-9]{64})(?:;|$)/)?.[1];
}
function authenticated(req) {
 const id = sessionId(req), expiry=sessions.get(id);
 if (!expiry) return false;
 if (expiry<=Date.now()) { sessions.delete(id); return false; }
 return true;
}
function resetCookie() {
 return cookieName+'=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0'+secureCookie;
}
function signIn(res) {
 for (const [id,expiry] of sessions) if (expiry<=Date.now()) sessions.delete(id);
 const id = crypto.randomBytes(32).toString('hex');
 sessions.set(id,Date.now()+sessionLifetime);
 res.setHeader('Set-Cookie',cookieName+'='+id+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+sessionLifetime/1000+secureCookie);
 redirect(res,'/admin');
}
function redirect(res,location) {
 res.writeHead(303,{'Location':location,'Cache-Control':'no-store'}).end();
}
function html(res, status, body){
 res.writeHead(status,{'Content-Type':mime['.html'],'Cache-Control':'no-store'}).end(body);
}
function formPage(kind, message=''){
 const change=kind==='password';
 return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+
 (change?'Đổi mật khẩu Germie':'Đăng nhập quản trị Germie')+
 '</title><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/admin.css"></head>'+
 '<body class="local-auth"><main class="box"><a class="brand" href="/"><img src="/assets/wordmark.png" alt="Germie"></a><h1>'+
 (change?'Đổi mật khẩu':'Quản trị Germie')+
 '</h1><p>'+(change?'Đổi mật khẩu cho tài khoản admin trên máy này.':'Đăng nhập bằng tài khoản quản trị trên máy này.')+'</p>'+
 '<form class="form-grid" method="post" action="/admin/'+kind+'">'+
 (change?'<label>Mật khẩu hiện tại<input name="password" type="password" autocomplete="current-password" required maxlength="255"></label><label>Mật khẩu mới<input name="newPassword" type="password" autocomplete="new-password" required minlength="12" maxlength="255"></label>':
 '<label>Tài khoản<input name="username" autocomplete="username" required maxlength="64" autofocus></label><label>Mật khẩu<input name="password" type="password" autocomplete="current-password" required maxlength="255"></label>')+
 (message?'<p class="price" role="alert">'+message+'</p>':'')+
 '<div class="actions"><button class="btn primary">'+(change?'Đổi mật khẩu':'Đăng nhập')+'</button><a class="btn" href="'+(change?'/admin':'/')+'">'+(change?'Về quản trị':'Về cửa hàng')+'</a></div></form></main></body></html>';
}
async function readForm(req) {
 if (!(req.headers['content-type']||'').startsWith('application/x-www-form-urlencoded')) return null;
 let body='';
 for await (const chunk of req) {
  body+=chunk;
  if (body.length>8192) return null;
 }
 return new URLSearchParams(body);
}
function getTracking(){
 try{return {...trackingDefault,...JSON.parse(fs.readFileSync(trackingFile,'utf8'))};}
 catch(error){if(error.code!=='ENOENT')throw error;return trackingDefault;}
}
function json(res,status,value){
 res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}).end(JSON.stringify(value));
}
function saveTracking(form){
 if(!form)return 'Biểu mẫu không hợp lệ.';
 const read=key=>(form.get(key)||'').trim();
 const meta=read('meta'), ga4=read('ga4').toUpperCase(), ads=read('ads').toUpperCase(), label=read('label');
 const mode=read('mode'), conversion=read('conversion');
 if(!['test','live'].includes(mode)||!['none','add_to_cart','begin_checkout'].includes(conversion))return 'Chế độ hoặc sự kiện không hợp lệ.';
 if(meta&&!/^\d{5,25}$/.test(meta))return 'Meta Pixel ID chỉ gồm chữ số.';
 if(ga4&&!/^G-[A-Z0-9]{4,24}$/.test(ga4))return 'Mã đo lường GA4 phải có dạng G-…';
 if(ads&&!/^AW-\d{5,20}$/.test(ads))return 'Google Ads ID phải có dạng AW-…';
 if(label&&!/^[A-Za-z0-9_-]{1,100}$/.test(label))return 'Nhãn chuyển đổi Google Ads không hợp lệ.';
 if(conversion!=='none'&&(!ads||!label))return 'Nhập Google Ads ID và nhãn chuyển đổi để chọn sự kiện.';
 if(mode==='live'&&!meta&&!ga4&&!ads)return 'Nhập ít nhất một mã theo dõi trước khi bật gửi.';
 const temp=trackingFile+'.tmp';
 fs.writeFileSync(temp,JSON.stringify({mode,meta,ga4,ads,label,conversion}),{mode:0o600});
 fs.renameSync(temp,trackingFile);
 return '';
}
async function readOrderPayload(req){
 if(!(req.headers['content-type']||'').startsWith('application/json'))throw Error('Dữ liệu yêu cầu không hợp lệ.');
 let size=0;const chunks=[];
 for await(const chunk of req.iterator({destroyOnReturn:false})){
  size+=chunk.length;
  if(size>64*1024){req.resume();throw Error('Dữ liệu yêu cầu quá lớn.');}
  chunks.push(chunk);
 }
 try{return JSON.parse(Buffer.concat(chunks,size).toString('utf8'));}
 catch{throw Error('Dữ liệu yêu cầu không hợp lệ.');}
}
const lookupLimits=new Map();
async function lookupOrder(req,res){
 const key=req.socket.remoteAddress, now=Date.now();
 let entry=lookupLimits.get(key);
 if(!entry||now-entry.start>=600000){entry={start:now,count:0};lookupLimits.set(key,entry);}
 if(++entry.count>12){res.setHeader('Retry-After',String(Math.ceil((entry.start+600000-now)/1000)));json(res,429,{error:'Bạn đã thử nhiều lần. Vui lòng đợi và thử lại.'});return;}
 let input;
 try{input=await readOrderPayload(req);}catch{json(res,400,{error:'Vui lòng kiểm tra thông tin tra cứu.'});return;}
 const order=commerce.lookup(input);
 if(!order){json(res,404,{error:'Không tìm thấy đơn phù hợp. Kiểm tra mã đơn và số điện thoại đã đặt.'});return;}
 json(res,200,order);
}
async function commercePost(req,res,pathname,loggedIn){
 if(pathname==='/api/orders/lookup'){await lookupOrder(req,res);return;}
 if(pathname!=='/api/orders'&&!loggedIn){json(res,401,{error:'Vui lòng đăng nhập quản trị.'});return;}
 try{
  if(pathname==='/api/orders'){
   const result=commerce.place(await readOrderPayload(req));
   json(res,201,result.receipt);
   if(result.notify)commerce.notify(result.notify).catch(()=>{});
   return;
  }
  if(pathname==='/api/commerce/admin'){json(res,200,commerce.save(await readOrderPayload(req)));return;}
  if(pathname==='/api/commerce/telegram-test'){await commerce.test();json(res,200,{ok:true});return;}
  const order=pathname.match(/^\/api\/orders\/(GE[A-F0-9]{12})(\/telegram)?$/);
  if(order){
   if(order[2]){const status=await commerce.notify(order[1]);json(res,200,{status:status||'Đã gửi hoặc đang xử lý'});}
   else json(res,200,commerce.update(order[1],await readOrderPayload(req)));
   return;
  }
  json(res,404,{error:'Không tìm thấy.'});
 }catch(error){
  if(error.code)throw error;
  json(res,400,{error:error.message});
 }
}
async function publishCatalog(req,res){
 const chunks=[];
 let size=0;
 for await (const chunk of req.iterator({destroyOnReturn:false})){
  size+=chunk.length;
  if(size>4*1024*1024){req.resume();json(res,413,{error:'Danh mục vượt 4 MB.'});return;}
  chunks.push(chunk);
 }
 try{const count=seo.publish(JSON.parse(Buffer.concat(chunks,size).toString('utf8')));json(res,200,{count});}
 catch(error){if(error.code)throw error;json(res,400,{error:error.message});}
}
async function uploadImage(req,res){
 const allowed={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
 const mimeType=req.headers['content-type'];
 if(!Object.hasOwn(allowed,mimeType)){json(res,415,{error:'Chỉ hỗ trợ JPEG, PNG và WebP.'});return;}
 if(Number(req.headers['content-length'])>imageLimit){json(res,413,{error:'Mỗi ảnh tối đa 8 MB.'});return;}
 const chunks=[];
 let size=0;
 for await (const chunk of req.iterator({destroyOnReturn:false})){
  size+=chunk.length;
  if(size>imageLimit){req.resume();json(res,413,{error:'Mỗi ảnh tối đa 8 MB.'});return;}
  chunks.push(chunk);
 }
 const body=Buffer.concat(chunks,size);
 const actual=body.length<16?'':body[0]===255&&body[1]===216&&body[2]===255?'jpg':
 body.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))?'png':
 body.toString('ascii',0,4)==='RIFF'&&body.toString('ascii',8,12)==='WEBP'?'webp':'';
 if(actual!==allowed[mimeType]){json(res,415,{error:'Nội dung ảnh không khớp định dạng.'});return;}
 fs.mkdirSync(uploadDir,{recursive:true});
 const filename=crypto.createHash('sha256').update(body).digest('hex').slice(0,32)+'.'+actual;
 try{fs.writeFileSync(path.join(uploadDir,filename),body,{flag:'wx',mode:0o600});}
 catch(error){if(error.code!=='EEXIST')throw error;}
 json(res,201,{url:'/uploads/'+filename});
}
function serveUpload(res,filename){
 fs.readFile(path.join(uploadDir,filename),(error,body)=>{
  if(error){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(filename)],'Cache-Control':'public, max-age=31536000, immutable'}).end(body);
 });
}
function serve(res, name, privatePage=false){
 const file=path.resolve(root,name);
 if (!file.startsWith(root+path.sep)||!mime[path.extname(file)]) {res.writeHead(404).end();return;}
 fs.readFile(file,(err,body)=>{
  if (err){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Cache-Control':privatePage?'no-store':'no-cache'}).end(body);
 });
}
const server=http.createServer(async (req,res)=>{
 try {
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Referrer-Policy','same-origin');
  if(req.url==='/healthz'&&(req.method==='GET'||req.method==='HEAD')){
   res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store'}).end('ok');return;
  }
  const host=req.headers.host;
  const requestOrigin=hosted?allowedOrigins.get(host):['localhost:'+port,'127.0.0.1:'+port].includes(host)?'http://'+host:null;
  if(!requestOrigin){res.writeHead(403).end();return;}
  if(!req.url?.startsWith('/')||req.url.startsWith('//')){res.writeHead(400).end();return;}
  const route=new URL(req.url,requestOrigin);
  const pathname=decodeURIComponent(route.pathname);
  const loggedIn=authenticated(req);
  if (req.method==='POST') {
   const origin=req.headers.origin;
   if (origin!==requestOrigin) {res.writeHead(403).end();return;}
   if(pathname==='/api/orders'||pathname.startsWith('/api/orders/')||pathname.startsWith('/api/commerce/')){
    await commercePost(req,res,pathname,loggedIn);return;
   }
   if(pathname==='/api/navigation'){
    if(!loggedIn){json(res,401,{error:'Vui lòng đăng nhập quản trị.'});return;}
    try{json(res,200,navigation.save(await readOrderPayload(req)));}
    catch(error){if(error.code)throw error;json(res,400,{error:error.message});}
    return;
   }
   if(pathname==='/api/seo-catalog'){
    if(!loggedIn){json(res,401,{error:'Vui lòng đăng nhập quản trị.'});return;}
    await publishCatalog(req,res);return;
   }
   if(pathname==='/api/product-visibility'){
    if(!loggedIn){json(res,401,{error:'Vui lòng đăng nhập quản trị.'});return;}
    try{
     const {id,hidden}=await readOrderPayload(req)??{};
     if(typeof id!=='string'||typeof hidden!=='boolean'){
      json(res,400,{error:'Trạng thái sản phẩm không hợp lệ.'});return;
     }
     const product=seo.setVisibility(id,hidden);
     if(!product){json(res,404,{error:'Sản phẩm không còn trong danh mục.'});return;}
     json(res,200,{id:product.id,hidden:Boolean(product.hidden)});
    }catch(error){if(error.code)throw error;json(res,400,{error:error.message});}
    return;
   }
   if(pathname==='/api/product-images'){
    if(!loggedIn){json(res,401,{error:'Vui lòng đăng nhập quản trị.'});return;}
    await uploadImage(req,res);return;
   }
   if(pathname==='/api/tracking'){
    if(!loggedIn){json(res,401,{error:'Vui lòng đăng nhập quản trị.'});return;}
    const error=saveTracking(await readForm(req));
    if(error)json(res,400,{error});else json(res,200,getTracking());
    return;
   }
   if (pathname==='/admin/logout') {
    sessions.delete(sessionId(req));res.setHeader('Set-Cookie',resetCookie());redirect(res,'/');return;
   }
   if (pathname!=='/admin/login'&&pathname!=='/admin/password'){res.writeHead(404).end();return;}
   const change=pathname.endsWith('/password');
   if (change&&!loggedIn){redirect(res,'/admin/login');return;}
   const attemptKey = req.socket.remoteAddress;
   let entry=attempts.get(attemptKey);
   if (!entry||entry.until<=Date.now()) {entry={count:0,until:Date.now()+60_000};attempts.set(attemptKey,entry);}
   const kind=change?'password':'login';
   if (entry.count>=8){html(res,429,formPage(kind,'Đã thử quá nhiều lần. Vui lòng đợi một phút.'));return;}
   const form=await readForm(req), account=readAccount();
   if (!form||(!change&&form.get('username')!==account.username)||!matchPassword(form.get('password'),account)){
    entry.count++;
    html(res,401,formPage(kind,change?'Mật khẩu hiện tại chưa đúng.':'Tài khoản hoặc mật khẩu chưa đúng.'));
    return;
   }
   if (change) {
    const value=form.get('newPassword')||'';
    if(value.length<12||value.length>255||value===form.get('password')){
     html(res,400,formPage(kind,'Dùng mật khẩu mới khác mật khẩu hiện tại, từ 12 đến 255 ký tự.'));return;
    }
    const salt=crypto.randomBytes(16).toString('hex');
    fs.writeFileSync(accountFile,JSON.stringify({username:account.username,salt,hash:hash(value,salt).toString('hex')}),{mode:0o600});
    sessions.clear();
   } else if (loggedIn) sessions.delete(sessionId(req));
   attempts.delete(attemptKey);signIn(res);return;
  }
  if (req.method!=='GET'){res.writeHead(405).end();return;}
  if(pathname==='/api/tracking'){json(res,200,getTracking());return;}
  if(pathname==='/api/navigation'){json(res,200,navigation.read());return;}
  if(pathname==='/api/commerce'){json(res,200,commerce.config());return;}
  if(pathname==='/api/orders'||pathname==='/api/commerce/admin'){
   if(!loggedIn){json(res,401,{error:'Vui lòng đăng nhập quản trị.'});return;}
   json(res,200,pathname==='/api/orders'?commerce.list():commerce.config(true));return;
  }
  if (pathname==='/admin/login') {
   if(loggedIn)redirect(res,'/admin');else html(res,200,formPage('login'));
   return;
  }
  if (pathname==='/admin/password'){
   if(loggedIn)html(res,200,formPage('password'));else redirect(res,'/admin/login');
   return;
  }
  if (pathname==='/admin'||pathname==='/admin.html'||pathname==='/admin/'){
   if(!loggedIn){redirect(res,'/admin/login');return;}
   if(pathname!=='/admin'){redirect(res,'/admin');return;}
   html(res,200,seo.withCatalog(fs.readFileSync(path.join(root,'admin.html'),'utf8')));return;
  }
  if (pathname.toLowerCase()==='/admin.js'){
   if(!loggedIn){res.writeHead(401).end();return;}
   serve(res,'admin.js',true);return;
  }
  if(pathname==='/index.html'){redirect(res,'/'+route.search);return;}
  if(pathname==='/robots.txt'||pathname==='/sitemap.xml'){
   const xml=pathname.endsWith('.xml');
   res.writeHead(200,{'Content-Type':xml?'application/xml; charset=utf-8':'text/plain; charset=utf-8','Cache-Control':'no-cache'}).end(xml?seo.sitemap(host):seo.robots(host));return;
  }
  if(pathname==='/catalog.json'){json(res,200,seo.feed(host));return;}
  if(pathname==='/'||/^\/(?:danh-muc|san-pham)(?:\/.*)?$/.test(pathname)){
   const product=pathname.match(/^\/san-pham\/([A-Za-z0-9_-]{1,24})\/?$/);
   if(product&&pathname!=='/san-pham/'+product[1].toLowerCase()){
    res.writeHead(308,{'Location':'/san-pham/'+product[1].toLowerCase()+route.search}).end();return;
   }
   const page=seo.page(pathname,host,commerce.shelf());html(res,page.status,page.html);return;
  }
  const upload=pathname.match(uploadPath);
  if(upload){serveUpload(res,upload[1]);return;}
  const publicAsset = /^\/(?:assets\/[a-z0-9._-]+|index\.html|style\.css|admin\.css|app\.js|products\.js|catalog\.js|store\.js|navigation\.js|tracking\.js)$/;
  if(pathname==='/'||publicAsset.test(pathname))serve(res,pathname==='/'?'index.html':pathname.slice(1));
  else res.writeHead(404).end();
 } catch {
  if(!res.headersSent)res.writeHead(500,{'Cache-Control':'no-store'});
  res.end('Lỗi máy chủ.');
 }
});
server.listen(port,hosted?'0.0.0.0':'127.0.0.1',()=>console.log('Germie đang chạy tại '+(serviceUrl?.origin||'http://localhost:'+port)));
