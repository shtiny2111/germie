const $ = (s,root=document) => root.querySelector(s);
const screen = $('#admin-main'), editor=$('#editor'), e=Germie.text;
const format = n => new Intl.NumberFormat('vi-VN').format(n)+' ₫';
const date = value => new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short'}).format(new Date(value));
const routes = {'tong-quan':'Tổng quan','san-pham':'Sản phẩm','don-hang':'Đơn hàng','thanh-toan':'Thanh toán','hoi-vien':'Hội viên','bai-viet':'Bài viết','cai-dat':'Cài đặt website','menu':'Menu và mạng xã hội','theo-doi':'Theo dõi quảng cáo','seo':'SEO và tìm kiếm AI'};
const types = ['Váy','Áo','Quần','Set','Phụ kiện'];
const orderStatuses = ['Mới','Đang chuẩn bị','Đang giao','Hoàn tất','Đã hủy'];
const paymentStatuses = ['Chờ thanh toán','Đã thanh toán','Đã hoàn tiền'];
const maxImages=10, maxImageSize=8*1024*1024;
const imageTypes=['image/jpeg','image/png','image/webp'];
let imageDraft=[], savingProduct=false;
const fallbackImage='assets/hero.jpg';
let page, selected, observerSearch, messageTimer;
let serverOrders=[], ordersLoaded=false, ordersError=false;
const catalog = db => publicCatalog ?? db.products ?? seedProducts;
const btn = (label,data='',primary=false) => `<button type="button" class="btn ${primary?'primary':''}" ${data}>${label}</button>`;
const editButton = (kind,id) => btn('Sửa',`data-edit="${kind}" data-id="${e(id)}"`);
const pill = text => `<span class="pill">${e(text)}</span>`;
const table = (headers,rows,empty='Chưa có dữ liệu.') => rows.length?`<div class="table-panel" tabindex="0" aria-label="Bảng dữ liệu"><table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:`<div class="box empty">${empty}</div>`;
const toolbar = label => `<div class="toolbar"><input type="search" id="admin-search" aria-label="${label}" placeholder="${label}"></div><div id="rows" aria-live="polite"></div>`;
const input = (label,name,value='',attributes='',classes='') => `<label class="${classes}">${label}<input name="${name}" value="${e(value)}" ${attributes}></label>`;
const area = (label,name,value='',required=false) => `<label class="span">${label}<textarea name="${name}" ${required?'required':''}>${e(value)}</textarea></label>`;
const options = (label,name,values,current) => `<label>${label}<select name="${name}">${values.map(v=>`<option ${v===current?'selected':''}>${e(v)}</option>`).join('')}</select></label>`;
const check = (label,name,value,checked) => `<label><input type="checkbox" name="${name}" value="${e(value)}" ${checked?'checked':''}> ${e(label)}</label>`;
const formButtons = `<div class="actions span"><button class="btn primary">Lưu thay đổi</button>${btn('Hủy','data-close')}</div>`;
const normalize = s => String(s??'').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/đ/g,'d');
const matching = (items,term,keys) => items.filter(item => keys.some(k=>normalize(item[k]).includes(normalize(term))));
function toast(message){
 const n=$('#toast');n.textContent=message;n.classList.add('show');
 clearTimeout(messageTimer);messageTimer=setTimeout(()=>n.classList.remove('show'),2600);
}
function modal(title,body){
 editor.innerHTML=`<div class="dialog-inner"><div class="dialog-header"><h2 id="editor-title">${title}</h2>${btn('Đóng','data-close')}</div>${body}</div>`;
 if(!editor.open)editor.showModal();
}
function form(title,body){
 modal(title,`<form id="editor-form" class="form-grid form-cols">${body}${formButtons}<p class="span pending" role="status"></p></form>`);
}
function heading(title,desc,action=''){
 screen.innerHTML=`<div class="section-head"><div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`;
}
function showRows(build){
 observerSearch=build;
 $('#rows').innerHTML=build('');
}
async function api(url,data){
 const response=await fetch(url,data===undefined?{cache:'no-store'}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const result=await response.json();
 if(!response.ok)throw Error(result.error||'Không thể kết nối máy chủ.');
 return result;
}
async function loadOrders(){
 try{
  const next=await api('/api/orders');
  const changed=!ordersLoaded||ordersError||JSON.stringify(next)!==JSON.stringify(serverOrders);
  serverOrders=next;ordersLoaded=true;ordersError=false;
  if(changed&&['tong-quan','don-hang'].includes(page)&&!editor.open){
   const term=$('#admin-search')?.value;
   render();
   if(term&&$('#admin-search')){$('#admin-search').value=term;$('#rows').innerHTML=observerSearch(term);}
  }
 }catch{if(!ordersError){ordersError=true;if(['tong-quan','don-hang'].includes(page)&&!editor.open)render();}}
}
async function paymentSettings(){
 heading('Thanh toán và thông báo','Cài đặt COD, QR chuyển khoản, phí giao hàng và thông báo đơn mới qua Telegram.');
 screen.insertAdjacentHTML('beforeend','<p id="commerce-load" role="status">Đang tải cài đặt…</p>');
 const loading=$('#commerce-load');
 try{
  const c=await api('/api/commerce/admin');
  if(!loading.isConnected)return;
  loading.remove();
  screen.insertAdjacentHTML('beforeend',`<form id="commerce-form" class="box form-grid form-cols">
   <h3 class="span">Thanh toán</h3>${check('Bật thanh toán khi nhận hàng (COD)','cod','yes',c.cod)}${check('Bật QR chuyển khoản','qr','yes',c.qr)}
   ${input('BIN ngân hàng (6 số)','bin',c.bin,'inputmode="numeric" maxlength="6" placeholder="Mã BIN VietQR"')}
   ${input('Số tài khoản nhận tiền','account',c.account,'inputmode="numeric" maxlength="30"')}
   ${input('Tên chủ tài khoản','holder',c.holder,'maxlength="100"','span')}
   <p class="hint span">Mã VietQR được tạo theo số tiền và mã đơn. Xác nhận giao dịch thực nhận trong Đơn hàng sau khi đối soát.</p>
   ${input('Giao tiêu chuẩn (₫)','shipping',c.shipping,'type="number" min="0" max="1000000" required')}
   ${input('Giao nhanh (₫)','express',c.express,'type="number" min="0" max="1000000" required')}
   <hr class="span"><h3 class="span">Telegram</h3>${check('Bật báo đơn mới','telegram','yes',c.telegram)}
   ${input('Chat ID nhận đơn','chat',c.chat,'maxlength="24"')}
   ${input('Bot token','token','','type="password" autocomplete="new-password" maxlength="200" placeholder="'+(c.hasToken?'Đã lưu, để trống để giữ nguyên':'Token từ BotFather')+'"','span')}
   ${check('Xóa token đã lưu','clearToken','yes',false)}
   <p class="hint span">Tin nhắn gồm mã đơn, tổng tiền và phương thức thanh toán. Chi tiết giao hàng xem trong quản trị.</p>
   <div class="actions span"><button class="btn primary">Lưu cài đặt</button>${btn('Gửi tin thử','data-telegram-test')}</div><p class="hint span" role="status"></p>
  </form>`);
 }catch(error){if(loading.isConnected)loading.textContent=error.message;}
}
async function saveCommerce(form){
 const f=new FormData(form), status=$('[role=status]',form);
 const data=Object.fromEntries(f);
 for(const key of ['cod','qr','telegram','clearToken'])data[key]=f.has(key);
 data.shipping=Number(data.shipping);data.express=Number(data.express);
 try{
  const saved=await api('/api/commerce/admin',data);
  const token=$('[name=token]',form);
  token.value='';token.placeholder=saved.hasToken?'Đã lưu, để trống để giữ nguyên':'Token từ BotFather';
  $('[name=clearToken]',form).checked=false;
  status.textContent='Đã lưu cài đặt.';
 }catch(error){status.textContent=error.message;}
}
function orderTable(orders){
 return table(['Mã đơn','Khách hàng','Tổng cộng','Thanh toán','Trạng thái','Telegram',''],orders.map(o=>[
 `<strong>${e(o.id)}</strong><br><small>${date(o.created)}</small>`,e(o.customer),format(o.total),pill(o.payment+' · '+o.paymentStatus),pill(o.status),pill(o.telegramStatus),editButton('order',o.id)
 ]),'Chưa có đơn hàng.');
}
const trackingNames={page_view:'Xem trang',view_item:'Xem sản phẩm',add_to_cart:'Thêm vào giỏ',begin_checkout:'Bắt đầu thanh toán',purchase_demo:'Đặt đơn mô phỏng'};
function showTrackingLog(){
 const target=$('#tracking-log');
 if(!target)return;
 target.innerHTML=table(['Thời điểm','Sự kiện','Giá trị','Trạng thái'],Tracking.log().map(row=>[
  date(row.time),e(trackingNames[row.name]||row.name),typeof row.value==='number'?format(row.value):'—',pill(row.outcome)
 ]),'Chưa có sự kiện. Mở cửa hàng trên cùng trình duyệt để thử.');
}
async function trackingSettings(){
 heading('Theo dõi quảng cáo','Cài đặt Meta Pixel, Google Analytics 4 và Google Ads cho cửa hàng.');
 screen.insertAdjacentHTML('beforeend','<p id="tracking-loading" role="status">Đang tải cấu hình…</p>');
 const loading=$('#tracking-loading');
 try{
  const response=await fetch('/api/tracking',{cache:'no-store'});
  if(!response.ok)throw Error();
  const c=await response.json();
  if(!loading.isConnected)return;
  loading.remove();
  const choices=(current,values)=>values.map(([id,label])=>`<option value="${id}" ${current===id?'selected':''}>${label}</option>`).join('');
  screen.insertAdjacentHTML('beforeend',`<form id="tracking-form" class="box form-grid form-cols">
  ${input('Meta Pixel ID','meta',c.meta,'inputmode="numeric" maxlength="25" placeholder="Ví dụ: 123456789012345"')}
  ${input('Google Analytics 4','ga4',c.ga4,'maxlength="26" placeholder="G-XXXXXXXXXX"')}
  ${input('Google Ads ID','ads',c.ads,'maxlength="23" placeholder="AW-123456789"')}
  ${input('Nhãn chuyển đổi Google Ads','label',c.label,'maxlength="100" placeholder="Nhãn của hành động chuyển đổi"')}
  <label>Chế độ<select name="mode">${choices(c.mode,[['test','Kiểm thử nội bộ'],['live','Gửi sau khi khách đồng ý']])}</select></label>
  <label>Chuyển đổi Google Ads<select name="conversion">${choices(c.conversion,[['none','Chưa chọn chuyển đổi'],['add_to_cart','Thêm vào giỏ'],['begin_checkout','Bắt đầu thanh toán']])}</select></label>
  <p class="hint span">Kiểm thử nội bộ ghi nhật ký trên trình duyệt và không tải thẻ bên ngoài. Đơn mô phỏng không được gửi dưới dạng giao dịch mua.</p>
  <div class="actions span"><button class="btn primary">Lưu cấu hình</button><a class="btn" href="/" target="_blank" rel="noopener">Mở cửa hàng để thử ↗</a></div>
  <p class="span" role="status"></p></form>
  <br><form id="utm-form" class="box form-grid form-cols">
  <div class="span"><h3>Tạo liên kết UTM</h3><p class="hint">Dùng địa chỉ website trực tuyến khi tạo liên kết chạy quảng cáo.</p></div>
  ${input('Địa chỉ đích','destination','','type="url" required placeholder="https://…"','span')}
  ${input('Nguồn','source','','required maxlength="80" placeholder="facebook"')}
  ${input('Kênh','medium','','required maxlength="80" placeholder="paid_social"')}
  ${input('Chiến dịch','campaign','','required maxlength="100" placeholder="lookbook-thang-12"','span')}
  <div class="actions span"><button class="btn">Tạo liên kết</button></div>
  <label class="span" hidden>Liên kết quảng cáo<input id="utm-result" readonly></label>
  <p class="hint span" role="status"></p></form>
  <br><div class="section-head"><div><h3>Nhật ký kiểm thử</h3><p class="hint">30 sự kiện gần nhất trên trình duyệt này.</p></div>${btn('Xóa nhật ký','data-clear-tracking')}</div><div id="tracking-log"></div>`);
  showTrackingLog();
 }catch{if(loading.isConnected)loading.textContent='Không tải được cấu hình. Kiểm tra lại máy chủ localhost.';}
}
async function saveTracking(form){
 const status=form.querySelector('[role=status]'), submit=form.querySelector('button[type=submit],button:not([type])');
 submit.disabled=true;status.textContent='Đang lưu…';
 try{
  const response=await fetch('/api/tracking',{method:'POST',body:new URLSearchParams(new FormData(form))});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Chưa thể lưu cấu hình.');
  status.textContent='Đã lưu. Tải lại tab cửa hàng để áp dụng cấu hình mới.';
 }catch(error){status.textContent=error.message;}
 finally{submit.disabled=false;}
}
function seoSettings(db){
 heading('SEO và tìm kiếm AI','Quản lý dữ liệu sản phẩm mà công cụ tìm kiếm có thể đọc từ máy chủ.');
 const local=catalog(db).filter(p=>!p.hidden).length;
 screen.insertAdjacentHTML('beforeend',`<section class="box">
 <h3>Danh mục công khai</h3><p class="hint">Đồng bộ tên, giá tham khảo, ảnh và mô tả của ${local} sản phẩm đang hiển thị trong quản trị. Sản phẩm ẩn được loại khỏi danh mục. Dữ liệu đơn hàng và hội viên nằm ngoài danh mục này.</p>
 <form id="seo-form"><div class="actions"><button class="btn primary">Đồng bộ danh mục cho bot</button><a class="btn" href="/danh-muc" target="_blank" rel="noopener">Xem danh mục ↗</a></div><p class="hint" role="status"></p></form>
 </section><br><section class="box"><h3>Tệp cho công cụ tìm kiếm</h3><div class="actions"><a class="btn" href="/sitemap.xml" target="_blank" rel="noopener">Sitemap XML ↗</a><a class="btn" href="/robots.txt" target="_blank" rel="noopener">Robots.txt ↗</a><a class="btn" href="/catalog.json" target="_blank" rel="noopener">Danh mục JSON ↗</a></div><p class="hint">Localhost chỉ dùng để kiểm tra. Bot bên ngoài cần truy cập được website qua tên miền HTTPS công khai.</p></section>`);
}
async function syncSeo(form){
 const status=form.querySelector('[role=status]'),button=form.querySelector('button');
 status.textContent='Đang đồng bộ…';button.disabled=true;
 try{
  const response=await fetch('/api/seo-catalog',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(catalog(Germie.read()))});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Chưa thể đồng bộ.');
  status.textContent='Đã đồng bộ '+result.count+' sản phẩm trên máy chủ localhost.';
 }catch(error){status.textContent=error.message;}
 finally{button.disabled=false;}
}
function menuRow(item={label:'',url:''}){
 return `<div class="menu-editor-row"><label>Tên mục con<input name="menu-label" maxlength="60" required value="${e(item.label)}"></label><label>Liên kết<input name="menu-url" maxlength="500" required value="${e(item.url)}" placeholder="/danh-muc hoặc https://…"></label><div class="actions">${btn('Lên','data-menu-move="-1" aria-label="Đưa mục lên"')}${btn('Xuống','data-menu-move="1" aria-label="Đưa mục xuống"')}${btn('Gỡ','data-menu-remove aria-label="Gỡ mục con"')}</div></div>`;
}
async function menuSettings(){
 heading('Menu và mạng xã hội','Chỉnh tên, liên kết và thứ tự các mục con trên thanh điều hướng.');
 screen.insertAdjacentHTML('beforeend','<p id="menu-loading" role="status">Đang tải menu…</p>');
 const loading=$('#menu-loading');
 try{
  const config=await api('/api/navigation');
  if(!loading.isConnected)return;
  loading.remove();
  screen.insertAdjacentHTML('beforeend',`<form id="menu-form" class="form-grid">
   ${Object.entries(navigationLabels).map(([key,label],i)=>`<details class="box menu-admin-group" ${i===0?'open':''}><summary>${label}</summary><div data-menu-group="${key}">${(config.menus[key]||[]).map(menuRow).join('')}</div>${btn('Thêm mục con','data-menu-add="'+key+'"')}</details>`).join('')}
   <section class="box form-grid form-cols"><div class="span"><h3>Kênh mạng xã hội</h3><p class="hint">Dán URL chính thức. Kênh để trống sẽ được ẩn khỏi cửa hàng.</p></div>
   ${Object.entries(socialLabels).map(([key,label])=>input(label,'social-'+key,config.socials[key],'type="url" maxlength="500" placeholder="https://…"')).join('')}</section>
   <div class="actions"><button class="btn primary">Lưu menu và liên kết</button><a class="btn" href="/" target="_blank" rel="noopener">Xem cửa hàng ↗</a></div><p class="hint" role="status"></p></form>`);
 }catch(error){if(loading.isConnected)loading.textContent=error.message;}
}
async function saveMenu(form){
 const status=$('[role=status]',form), button=$('button[type=submit],button:not([type])',form);
 const menus=Object.fromEntries(Object.keys(navigationLabels).map(key=>[key,[...form.querySelectorAll('[data-menu-group="'+key+'"] .menu-editor-row')].map(row=>({label:$('[name=menu-label]',row).value,url:$('[name=menu-url]',row).value}))]));
 const socials=Object.fromEntries(Object.keys(socialLabels).map(key=>[key,$('[name="social-'+key+'"]',form).value]));
 button.disabled=true;status.textContent='Đang lưu…';
 try{await api('/api/navigation',{menus,socials});status.textContent='Đã lưu menu. Tải lại tab cửa hàng để xem thay đổi.';}
 catch(error){status.textContent=error.message;}
 finally{button.disabled=false;}
}
function render(){
 const db={...Germie.read(),orders:serverOrders};
 page=location.hash.slice(1);
 if(!Object.hasOwn(routes,page))page='tong-quan';
 observerSearch=null;
 $('#admin-nav').innerHTML=Object.entries(routes).map(([route,label])=>`<a href="#${route}" ${page===route?'aria-current="page"':''}>${label}</a>`).join('');
 if(page==='menu'){menuSettings();return;}
 if(page==='seo'){seoSettings(db);return;}
 if(page==='theo-doi'){trackingSettings();return;}
 if(page==='tong-quan'){
  heading('Tổng quan','Theo dõi danh mục và hoạt động của cửa hàng.');
  const figures=[['Sản phẩm',catalog(db).length],['Đơn chờ xử lý',db.orders.filter(o=>o.status==='Mới').length],['Hội viên',db.members.length],['Đã xác nhận thu',format(db.orders.filter(o=>o.paymentStatus==='Đã thanh toán'&&o.status!=='Đã hủy').reduce((sum,o)=>sum+o.total,0))]];
  screen.insertAdjacentHTML('beforeend',`<div class="metrics">${figures.map(([label,value])=>`<article class="box metric"><span>${label}</span><strong>${value}</strong></article>`).join('')}</div><div class="section-head"><h3>Đơn gần đây</h3><a class="under" href="#don-hang">Tất cả đơn →</a></div>${orderTable(db.orders.slice(0,5))}`);
 }
 if(page==='san-pham'){
  heading('Sản phẩm','Thêm, chỉnh sửa, ẩn hoặc xóa sản phẩm khỏi danh mục.',btn('Thêm sản phẩm','data-edit="product"',true));
  screen.insertAdjacentHTML('beforeend',toolbar('Tìm theo tên, mã, loại'));
  showRows(term=>table(['Sản phẩm','Danh mục','Giá','Tồn kho','Hiển thị',''],matching(catalog(db),term,['name','id','type']).map(p=>[
   `<div class="row-name"><img src="${e(Germie.url(p.images[0],fallbackImage))}" alt=""><div><strong>${e(p.name)}</strong><br><small>${e(p.id)}</small></div></div>`,e(p.type),format(p.price),p.stock==null?'—':p.stock,
   `<div class="actions">${pill(p.hidden?'Đang ẩn':'Đang hiện')}${btn(p.hidden?'Hiện':'Ẩn',`data-product-visibility="${e(p.id)}" data-hidden="${Boolean(p.hidden)}" aria-label="${p.hidden?'Hiện':'Ẩn'} ${e(p.name)}"`)}</div>`,editButton('product',p.id)]),'Không tìm thấy sản phẩm.'));
 }
 if(page==='don-hang'){
  heading('Đơn hàng','Xem đơn từ cửa hàng, cập nhật giao hàng và xác nhận thanh toán.',btn('Làm mới','data-orders-refresh'));
  if(!ordersLoaded||ordersError)screen.insertAdjacentHTML('beforeend',ordersError?'<p role="status">Chưa kết nối được máy chủ đơn hàng.</p>':'<p role="status">Đang tải đơn hàng…</p>');
  screen.insertAdjacentHTML('beforeend',toolbar('Tìm theo mã, tên hoặc trạng thái'));
  showRows(term=>orderTable(matching(db.orders,term,['id','customer','status'])));
 }
 if(page==='thanh-toan'){paymentSettings();return;}
 if(page==='hoi-vien'){
  heading('Hội viên','Quản lý thông tin liên hệ, hạng và trạng thái hội viên.',btn('Thêm hội viên','data-edit="member"',true));
  const mailList=JSON.parse(localStorage.getItem('germie-newsletter')||'[]');
  screen.insertAdjacentHTML('beforeend',toolbar('Tìm tên, email hoặc số điện thoại'));
  showRows(term=>table(['Hội viên','Liên hệ','Hạng','Trạng thái',''],matching(db.members,term,['name','email','phone']).map(m=>[e(m.name),`${e(m.email)}<br><small>${e(m.phone)}</small>`,pill(m.tier),pill(m.status),editButton('member',m.id)]),'Chưa có hội viên phù hợp.'));
  screen.insertAdjacentHTML('beforeend',`<br><details><summary>Đăng ký nhận tin (${mailList.length})</summary><ul>${mailList.map(m=>`<li>${e(m)}</li>`).join('')}</ul></details>`);
 }
 if(page==='bai-viet'){
  heading('Bài viết','Soạn bài, lưu nháp hoặc xuất bản vào mục Tạp chí.',btn('Viết bài','data-edit="post"',true));
  screen.insertAdjacentHTML('beforeend',toolbar('Tìm theo tiêu đề hoặc trạng thái'));
  showRows(term=>table(['Tiêu đề','Trạng thái','Cập nhật',''],matching(db.posts,term,['title','status']).map(p=>[e(p.title),pill(p.status),date(p.updated),editButton('post',p.id)]),'Chưa có bài viết.'));
 }
 if(page==='cai-dat'){
  heading('Cài đặt website','Thay đổi nội dung đầu trang, liên hệ và biểu phí giao hàng.');
  const s=db.settings;
  screen.insertAdjacentHTML('beforeend',`<form class="box form-grid form-cols" id="settings-form">${input('Tên cửa hàng','name',s.name,'required maxlength="70"')}${input('Email liên hệ','email',s.email,'type="email"')}${input('Dòng thông báo','notice',s.notice,'maxlength="100"','span')}${input('Tiêu đề hero','hero',s.hero,'required maxlength="100"','span')}<p class="hint span">Dùng dấu | để tách hai dòng tiêu đề.</p>${input('Tagline','tagline',s.tagline,'maxlength="75"','span')}<p class="hint span">Phí giao hàng được chỉnh ở mục <a class="under" href="#thanh-toan">Thanh toán</a>.</p><div class="span"><button class="btn primary">Lưu cài đặt</button></div></form>`);
 }
}
function releaseDraft(){
 for(const item of imageDraft)if(item.preview)URL.revokeObjectURL(item.preview);
 imageDraft=[];
}
function imageEditor(){
 return `<fieldset class="span product-media-editor"><legend>Ảnh sản phẩm</legend>
 <label for="product-images">Chọn ảnh từ máy</label><input id="product-images" type="file" accept="image/jpeg,image/png,image/webp" multiple aria-describedby="image-help image-feedback">
 <p class="hint" id="image-help">Tối đa 10 ảnh. JPEG, PNG hoặc WebP, tối đa 8 MB mỗi ảnh. Ảnh đầu tiên là ảnh bìa.</p>
 <p id="image-feedback" class="hint" aria-live="polite"></p><ol class="media-list" id="media-list"></ol></fieldset>`;
}
function renderImageDraft(message=''){
 const list=$('#media-list',editor);
 if(!list)return;
 $('#image-feedback',editor).textContent=(message?message+' ':'')+imageDraft.length+'/'+maxImages+' ảnh.';
 $('#product-images',editor).disabled=imageDraft.length>=maxImages;
 list.innerHTML=imageDraft.map((item,i)=>`<li><img src="${e(item.preview||item.url)}" alt="Ảnh sản phẩm ${i+1}"><span>${i===0?'Ảnh bìa':'Ảnh '+(i+1)}</span><div class="actions">${i>0?btn('Đặt làm bìa',`data-image-cover="${i}"`):''}${btn('Gỡ ảnh',`data-image-remove="${i}" aria-label="Gỡ ảnh ${i+1}"`)}</div></li>`).join('');
}
async function uploadDraft(){
 for(const item of imageDraft){
  if(!item.file||item.url)continue;
  const response=await fetch('/api/product-images',{method:'POST',headers:{'Content-Type':item.file.type},body:item.file});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Không tải được ảnh.');
  item.url=Germie.url(result.url);
  if(!item.url)throw Error('Máy chủ trả về ảnh không hợp lệ.');
 }
 return imageDraft.map(item=>item.url);
}
function edit(kind,id){
 const db=Germie.read();
 selected={kind,id};
 const del = id&&kind!=='order'?`<div class="span">${btn('Xóa','data-remove')}</div>`:'';
 if(kind==='product'){
  const p=catalog(db).find(x=>x.id===id) ?? {images:[],colors:['Kem'],sizes:['S','M','L','XL']};
  releaseDraft();
  imageDraft=p.images.slice(0,maxImages).map(url=>({url:Germie.url(url,fallbackImage)}));
  form(id?'Chỉnh sửa sản phẩm':'Thêm sản phẩm',
   input('Mã sản phẩm','id',id??'',`required maxlength="24" pattern="[A-Za-z0-9_\\-]+" ${id?'readonly':''}`)+input('Tên sản phẩm','name',p.name,'required maxlength="120"')+
   options('Danh mục','type',types,p.type)+(p.variants?.length?
   `<fieldset class="span"><legend>Giá và tồn kho theo phân loại</legend>${p.variants.map((v,i)=>`<div><strong>${e(v.name)}</strong> ${e(v.sku)}${input('Giá bán (₫)','variant-price-'+i,v.price,'required type="number" min="1" max="100000000"')}${input('Tồn kho','variant-stock-'+i,v.stock,'required type="number" min="0" max="1000000"')}</div>`).join('')}</fieldset>`:
   input('Giá bán (₫)','price',p.price,'required type="number" min="0" max="100000000"')+
   input('Tồn kho','stock',p.stock,'type="number" min="0" max="1000000"'))+
   imageEditor()+
   area('Mô tả & chất liệu','fabric',p.fabric)+input('Tiêu đề SEO','seoTitle',p.seoTitle,'maxlength="65"','span')+input('Mô tả SEO','seoDescription',p.seoDescription,'maxlength="160"','span')+
   (p.variants?.length?'':`<fieldset class="span"><legend>Màu</legend>${Object.keys(shades).map(x=>check(x,'colors',x,p.colors.includes(x))).join('')}</fieldset><fieldset class="span"><legend>Size</legend>${sizes.map(x=>check(x,'sizes',x,p.sizes.includes(x))).join('')}</fieldset>`)+`<div class="span">${check('Ẩn khỏi cửa hàng','hidden','yes',p.hidden)}</div>`+del);
  renderImageDraft();
 }
 if(kind==='member'){
  const m=db.members.find(x=>x.id===id)??{};
  form(id?'Chỉnh sửa hội viên':'Thêm hội viên',input('Họ tên','name',m.name,'required maxlength="100"')+input('Email','email',m.email,'type="email" required')+input('Số điện thoại','phone',m.phone,'type="tel"')+options('Hạng','tier',['Thành viên','Bạc','Vàng','VIP'],m.tier)+options('Trạng thái','status',['Hoạt động','Tạm khóa'],m.status)+area('Ghi chú nội bộ','note',m.note)+del);
 }
 if(kind==='post'){
  const p=db.posts.find(x=>x.id===id)??{};
  form(id?'Chỉnh sửa bài viết':'Viết bài',input('Tiêu đề','title',p.title,'required maxlength="125"','span')+options('Trạng thái','status',['Bản nháp','Đã xuất bản'],p.status)+area('Tóm tắt','excerpt',p.excerpt)+area('Nội dung','body',p.body,true)+del);
 }
 if(kind==='order'){
  const o=serverOrders.find(x=>x.id===id);if(!o)return;
  form(e(o.id),`<div class="span"><strong>${e(o.customer)}</strong><br><small>${e(o.email)} · ${e(o.phone)}</small><p>${e(o.address)}</p><p>${e(o.shippingLabel)} · ${e(o.payment)} · Telegram: ${e(o.telegramStatus)}</p>${o.telegramStatus==="Gửi lỗi"||o.telegramStatus==="Chờ gửi"?btn("Gửi lại Telegram",`data-telegram-retry="${e(o.id)}"`):""}<hr>${o.lines.map(l=>`<p class="summaryline"><span>${e(l.name)} · ${e(l.size)} × ${l.qty}${l.id?`<br><small>Mã sản phẩm ${e(l.id)}</small>`:""}</span><strong>${format(l.price*l.qty)}</strong></p>`).join('')}<p class="summaryline"><strong>Tổng (gồm phí giao)</strong><strong>${format(o.total)}</strong></p></div>`+options('Trạng thái đơn','status',orderStatuses,o.status)+options('Trạng thái thanh toán','paymentStatus',paymentStatuses,o.paymentStatus)+area('Ghi chú nội bộ','note',o.note));
 }
}
const collections={product:'products',member:'members',post:'posts',order:'orders'};
async function saveEdit(formEl){
 const fd=new FormData(formEl), v=Object.fromEntries(fd);
 const {kind,id}=selected, key=collections[kind];
 const db=Germie.read(), list=kind==='product'?catalog(db):db[key], prior=list.find(x=>x.id===id);
 let record;
 if(kind==='product'){
  const sku=v.id.trim().toUpperCase(), colors=fd.getAll('colors'), stock=v.stock===''?null:Number(v.stock);
  const itemSizes=fd.getAll('sizes');
  if(!id&&list.some(p=>p.id===sku))throw Error('Mã sản phẩm đã tồn tại.');
  if(!prior?.variants?.length&&(!colors.length||!itemSizes.length))throw Error('Chọn ít nhất một màu và một size.');
  if(!v.name.trim())throw Error('Nhập tên sản phẩm.');
  if(imageDraft.length>maxImages)throw Error('Tối đa 10 ảnh mỗi sản phẩm.');
  const images=await uploadDraft();
  record={...prior,id:sku,name:v.name.trim(),type:v.type,price:Number(v.price),stock,colors,color:colors[0],sizes:itemSizes,images:images.length?images:[fallbackImage],fabric:v.fabric.trim(),seoTitle:v.seoTitle.trim(),seoDescription:v.seoDescription.trim(),hidden:fd.has('hidden')};
  if(prior?.variants?.length){
   const variants=prior.variants.map((variant,i)=>({...variant,price:Number(v['variant-price-'+i]),stock:Number(v['variant-stock-'+i])}));
   Object.assign(record,{variants,price:Math.min(...variants.map(x=>x.price)),stock:variants.reduce((n,x)=>n+x.stock,0),sizes:prior.sizes,colors:prior.colors,color:prior.color});
  }
 }
 if(kind==='member'){
  const email=v.email.trim().toLowerCase();
  if(list.some(m=>m.id!==id&&m.email===email))throw Error('Email đã thuộc về một hội viên.');
  record={...v,email,id:id??Germie.id('HV')};
 }
 if(kind==='post')record={...v,id:id??Germie.id('BV'),updated:Date.now()};
 if(kind==='order'){
  const updated=await api('/api/orders/'+encodeURIComponent(id),v);
  serverOrders=serverOrders.map(o=>o.id===id?updated:o);
  return;
 }
 db[key]=id?list.map(x=>x.id===id?record:x):[record,...list];
 if(kind==='product'){
  const latest=Germie.read();
  const current=catalog(latest);
  if(!id&&current.some(p=>p.id===record.id))throw Error('Mã sản phẩm đã tồn tại.');
  if(id&&!current.some(p=>p.id===id))throw Error('Sản phẩm đã bị xóa trong tab khác.');
  latest.products=id?current.map(x=>x.id===id?record:x):[record,...current];
  await api("/api/seo-catalog",latest.products);
  if(publicCatalog)publicCatalog=latest.products;
  Germie.write(latest);
 }else Germie.write(db);
}
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('button');if(!b)return;
 if(savingProduct)return;
 const d=b.dataset;
 if(d.productVisibility){
  savingProduct=true;
  b.disabled=true;
  try{
   const result=await api('/api/product-visibility',{id:d.productVisibility,hidden:d.hidden!=='true'});
   const product=catalog(Germie.read()).find(p=>p.id===result.id);
   if(product)product.hidden=result.hidden;
   if(page==='san-pham'){
    const term=$('#admin-search')?.value??'';
    render();
    $('#admin-search').value=term;
    $('#rows').innerHTML=observerSearch(term);
    [...screen.querySelectorAll('[data-product-visibility]')].find(button=>button.dataset.productVisibility===result.id)?.focus();
   }
   toast(result.hidden?'Đã ẩn khỏi cửa hàng.':'Đã hiện trên cửa hàng.');
  }catch(error){toast(error.message);}
  finally{savingProduct=false;b.disabled=false;}
  return;
 }
 if(d.menuAdd){
  const list=$('[data-menu-group="'+d.menuAdd+'"]');
  if(list.children.length>=12){$('[role=status]',b.closest('form')).textContent='Mỗi nhóm có tối đa 12 mục con.';return;}
  list.insertAdjacentHTML('beforeend',menuRow());$('input',list.lastElementChild).focus();return;
 }
 if('menuRemove' in d){
  const row=b.closest('.menu-editor-row'), group=row.closest('details');
  row.remove();$('[data-menu-add]',group).focus();return;
 }
 if(d.menuMove){
  const row=b.closest('.menu-editor-row'), adjacent=Number(d.menuMove)<0?row.previousElementSibling:row.nextElementSibling;
  if(adjacent){if(Number(d.menuMove)<0)adjacent.before(row);else adjacent.after(row);b.focus();}
  return;
 }
 if('ordersRefresh' in d){await loadOrders();return;}
 if('telegramTest' in d){
  const status=$('[role=status]',b.closest('form'));
  b.disabled=true;status.textContent='Đang gửi tin thử…';
  try{await api('/api/commerce/telegram-test',{});status.textContent='Đã gửi tin thử.';}
  catch(error){status.textContent=error.message;}
  finally{b.disabled=false;}
  return;
 }
 if(d.telegramRetry){
  const status=$('[role=status]',editor);
  b.disabled=true;
  try{const result=await api('/api/orders/'+d.telegramRetry+'/telegram',{});status.textContent=result.status;await loadOrders();}
  catch(error){status.textContent=error.message;}
  finally{b.disabled=false;}
  return;
 }
 if('imageCover' in d){const [item]=imageDraft.splice(Number(d.imageCover),1);imageDraft.unshift(item);renderImageDraft();}
 if('imageRemove' in d){const [item]=imageDraft.splice(Number(d.imageRemove),1);if(item.preview)URL.revokeObjectURL(item.preview);renderImageDraft();}
 if('clearTracking' in d){Tracking.clear();showTrackingLog();}
 if(d.edit)edit(d.edit,d.id);
 if('close' in d)editor.close();
 if('remove' in d)modal('Xác nhận xóa',`<p>Mục này sẽ bị xóa khỏi dữ liệu trên trình duyệt này.</p><br><div class="actions">${btn('Xóa mục này','data-confirm',true)}${btn('Quay lại','data-back')}</div>`);
 if('back' in d)edit(selected.kind,selected.id);
 if('confirm' in d){
  const {kind,id}=selected, key=collections[kind];
  if(kind==='product'){
   const db=Germie.read(), remaining=catalog(db).filter(x=>x.id!==id);
   b.disabled=true;
   try{await api('/api/seo-catalog',remaining);if(publicCatalog)publicCatalog=remaining;db.products=remaining;Germie.write(db);}
   catch(error){b.disabled=false;const line=document.createElement('p');line.setAttribute('role','status');line.textContent=error.message;b.parentElement.after(line);return;}
  }else Germie.update(db=>{db[key]=db[key].filter(x=>x.id!==id);});
  editor.close();render();toast('Đã xóa.');
 }
});
document.addEventListener('submit',async ev=>{
 const f=ev.target, formId=f.getAttribute("id");ev.preventDefault();
 if(formId==='utm-form'){
  const values=new FormData(f), result=$('#utm-result'), status=$('[role=status]',f);
  try{
   const url=new URL(values.get('destination'));
   if(!['https:','http:'].includes(url.protocol)||url.username||url.password)throw Error();
   for(const key of ['source','medium','campaign']){const value=values.get(key).trim();if(!value)throw Error();url.searchParams.set('utm_'+key,value);}
   result.value=url.href;result.parentElement.hidden=false;result.focus();result.select();
   status.textContent='Đã tạo liên kết. Bạn có thể sao chép.';
  }catch{result.value='';result.parentElement.hidden=true;status.textContent='Kiểm tra lại địa chỉ và thông tin chiến dịch.';}
  return;
 }
 if(formId==='menu-form'){await saveMenu(f);return;}
 if(formId==='commerce-form'){await saveCommerce(f);return;}
 if(formId==='seo-form'){syncSeo(f);return;}
 if(formId==='tracking-form'){saveTracking(f);return;}
 if(formId==='editor-form'){
  if(savingProduct)return;
  savingProduct=true;
  const status=$('p[role=status]',f), controls=[...editor.querySelectorAll('button,input,select,textarea')];
  const original=controls.map(control=>control.disabled);
  // Read form values before disabling controls.
  const saving=saveEdit(f);
  controls.forEach(control=>{control.disabled=true;});
  status.textContent='Đang lưu…';
  try{await saving;editor.close();render();toast('Đã lưu thay đổi.');}
  catch(error){status.textContent=error.message;}
  finally{savingProduct=false;controls.forEach((control,i)=>{control.disabled=original[i];});}
 }
 if(formId==='settings-form'){
  const v=Object.fromEntries(new FormData(f));
  Germie.update(db=>{db.settings={...db.settings,...v};});toast('Đã lưu cài đặt.');
 }
});
document.addEventListener('input',ev=>{if(ev.target.id==='admin-search'&&observerSearch)$('#rows').innerHTML=observerSearch(ev.target.value.trim());});
editor.addEventListener('cancel',event=>{if(savingProduct)event.preventDefault();});
editor.addEventListener('close',()=>{if(!editor.open)releaseDraft();});
document.addEventListener('change',event=>{
 const input=event.target;
 if(input.id!=='product-images'||savingProduct)return;
 const errors=[];
 for(const file of input.files){
  if(!imageTypes.includes(file.type)||file.size>maxImageSize){errors.push('Có ảnh sai định dạng hoặc vượt 8 MB.');continue;}
  if(imageDraft.length>=maxImages){errors.push('Chỉ giữ tối đa 10 ảnh.');break;}
  imageDraft.push({file,preview:URL.createObjectURL(file)});
 }
 input.value='';
 renderImageDraft([...new Set(errors)].join(' '));
});
window.addEventListener('hashchange',()=>{if(savingProduct)return;if(editor.open)editor.close();render();});
window.addEventListener('storage',event=>{
 if(event.key==='germie-tracking-events'&&page==='theo-doi')showTrackingLog();
 if((event.key==='germie-management-v1'||event.key==='germie-newsletter')&&page!=='theo-doi')render();
});
render();
loadOrders();
setInterval(loadOrders,10000);
