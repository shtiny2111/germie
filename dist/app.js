const q = (s, root=document) => root.querySelector(s);
const main = q('#main'), overlay = q('#overlay');
const money = n => new Intl.NumberFormat('vi-VN').format(n)+' ₫';
const get = id => products.find(p => p.id===id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read = (key, fallback) => {try{return JSON.parse(localStorage.getItem(key)) ?? fallback;}catch{return fallback;}};
let cart = read('germie-cart',[]).filter(line => get(line.id)), loves = read('germie-loves',[]);
let selected, filters={}, fit, toastTimer, fitTimer, uploaded;
let settings=Germie.read().settings;
let commerceConfig,commerceFailed=false,requestId,submitting=false;
fetch('/api/commerce',{cache:'no-store'}).then(async res=>{
 if(!res.ok)throw Error();
 commerceConfig=await res.json();
}).catch(()=>{commerceFailed=true;}).finally(()=>{if(location.hash==='#thanh-toan')route();});
const icons = {
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 heart:'<path d="M20.8 8.5c0 4.7-8.8 9.5-8.8 9.5s-8.8-4.8-8.8-9.5a4.6 4.6 0 0 1 8.8-2 4.6 4.6 0 0 1 8.8 2Z"/>',
 bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
 arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
 spark:'<path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/>',
 truck:'<path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
 exchange:'<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>',
 payment:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20m-16 5h4"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const action = (label, data, primary=false) => `<button type="button" class="btn ${primary?'primary':''}" ${data}>${label}</button>`;
const ib = (name,label,data) => `<button type="button" class="icon" aria-label="${label}" ${data}>${icon(name)}</button>`;
const linkBtn = (label,url,primary=false) => `<a class="btn ${primary?'primary':''}" href="${url}">${label}</a>`;
const urlCategories={'Váy':'vay','Áo':'ao','Quần':'quan','Set':'set','Phụ kiện':'phu-kien'};
const catLink=cat=>publicCatalog?(urlCategories[cat]?'/danh-muc/'+urlCategories[cat]:'/danh-muc'):'#danh-muc/'+encodeURIComponent(cat);
const productLink=id=>publicCatalog?.some(p=>p.id===id)?'/san-pham/'+id.toLowerCase():'#san-pham/'+encodeURIComponent(id);
const assetUrl=url=>String(url).startsWith('assets/')?'/'+url:url;
const logo = `<a class="brand" href="/" aria-label="Germie, trang chủ"><img src="/assets/wordmark.png" alt="Germie"></a>`;
const shopGroups=['Váy','Áo','Quần','Set','Phụ kiện'];
const availableGroups=()=>shopGroups.filter(type=>products.some(p=>p.type===type));
let navigation=navigationDefaults;
try{navigation=JSON.parse(q('#navigation-config')?.textContent)||navigationDefaults;}catch{}
const groupTargets={shop:catLink(''),collections:'/#bo-suu-tap',news:'/#tap-chi',about:'/#ve-germie'};
function socials(){
 const links=Object.entries(socialLabels).filter(([key])=>navigation.socials[key]).map(([key,label])=>`<a class="social-link" href="${esc(navigation.socials[key])}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">↗</span></a>`);
 return links.length?`<div class="social-links">${links.join('')}</div>`:'';
}
const shopNav=(mobile=false)=>{
 const groups=Object.entries(navigationLabels).map(([key,label])=>{
  const entries=navigation.menus[key]||[];
  if(!entries.length)return `<a href="${groupTargets[key]}">${label}</a>`;
  return `<details name="${mobile?'mobile-navigation':'desktop-navigation'}" class="shop-dropdown"><summary>${label} <span aria-hidden="true">⌄</span></summary><div class="shop-menu">${entries.map(item=>`<a href="${esc(item.url)}">${esc(item.label)}</a>`).join('')}</div></details>`;
 }).join('');
 return '<a href="/">Trang Chủ</a>'+groups+(mobile?socials():'');
};
const image = (url,alt='',lazy=true) => `<img src="${esc(assetUrl(url))}" alt="${esc(alt)}" ${lazy?'loading="lazy"':''}>`;
const optionFor=(p,size)=>p?.variants?.find(v=>v.name===size);
const linePrice=(line)=>{const p=get(line.id);return optionFor(p,line.size)?.price??p.price;};
const total = () => cart.reduce((sum,l)=>sum+linePrice(l)*l.qty,0);
const qty = () => cart.reduce((sum,l)=>sum+l.qty,0);
function header(){
 q('#header').innerHTML = `<div class="announcement">${esc(settings.notice)}</div><div class="wrap header-row"><div class="hamburger">${ib('menu','Mở menu','data-open="menu"')}</div>${logo}<nav class="nav" aria-label="Danh mục chính">${shopNav()}</nav><div class="tools">${ib('search','Tìm kiếm','data-open="search"')}${ib('heart','Yêu thích','data-open="favorites"')}<button class="icon" aria-label="Giỏ hàng, ${qty()} sản phẩm" data-open="cart">${icon('bag')}<span class="badge">${qty()}</span></button></div></div>`;
}
function footer(){q('#footer').innerHTML = `<div class="wrap section foot"><div><a class="brand" href="/"><img src="/assets/wordmark.png" class="footer-logo" alt="Germie"></a><p>${esc(settings.tagline)}</p></div><div><h3>Cửa hàng</h3><a href="${catLink('')}">Tất cả sản phẩm</a><a href="/#bo-suu-tap">Bộ sưu tập mới</a><a href="/#tap-chi">Tin tức</a><a href="/#ve-germie">Về Germie</a><a href="/#tra-cuu-don">Tra cứu đơn hàng</a></div><div><h3>${esc(settings.name)}</h3><p>Thời trang nữ · Việt Nam</p>${settings.email?`<a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a>`:""}${socials()}<a href="/admin">Quản trị ↗</a><button type="button" class="privacy-link" data-tracking-menu>Quyền riêng tư</button><small>© ${new Date().getFullYear()} Germie.vn</small></div></div>`;}
const stockLabel=p=>p.stock===0?'Hết hàng':p.stock>0&&p.stock<=3?'Số lượng giới hạn':'';
const loved=(p,classes='')=>`<button type="button" class="icon ${classes}" data-love="${p.id}" aria-label="Yêu thích ${esc(p.name)}" aria-pressed="${loves.includes(p.id)}">${icon('heart')}</button>`;
function card(p){
 const badge=stockLabel(p);
 return `<article class="card"><div class="card-media"><a class="card-photo" href="${productLink(p.id)}">${image(p.images[0],p.name)}${p.images[1]?image(p.images[1]):""}</a>${loved(p)}${badge?`<span class="stock-badge">${badge}</span>`:""}</div>
 <div class="card-info"><p class="card-type">${esc(p.type)}</p><h3><a href="${productLink(p.id)}">${esc(p.name)}</a></h3><div class="card-price"><p class="price">${money(p.price)}</p><span class="swatches" aria-label="${esc(p.colors.join(', '))}">${p.colors.map(c=>`<span style="--swatch:${shades[c]||'var(--beige)'}" title="${esc(c)}"></span>`).join('')}</span></div>
 ${p.stock===0?`<a class="btn card-action" href="${productLink(p.id)}">Xem chi tiết</a>`:action('Chọn nhanh',`data-quick="${p.id}"`)}</div></article>`;
}

const grid = items => `<div class="grid">${items.map(card).join('')}</div>`;
const sectionHead = (title,category,label='Xem tất cả ↗') => `<div class="section-head"><h2>${title}</h2>${category?`<a class="under" href="${category}">${label}</a>`:''}</div>`;
const categoryTiles=()=>availableGroups().map(type=>[type,products.find(p=>p.type===type).images[0]]);
const categoryCounts=()=>Object.fromEntries(shopGroups.map(type=>[type,products.filter(p=>p.type===type).length]));
function home(){
 const [title,second]=settings.hero.split('|',2), featured=products[0];
 main.innerHTML = `<section class="hero"><img class="hero-photo" src="/assets/hero.jpg" alt="Lookbook Germie, đầm lụa màu kem" fetchpriority="high"><div class="wrap hero-inner reveal"><p class="eyebrow rule">Bộ sưu tập Germie</p><h1>${esc(title)}${second?`<span>${esc(second)}</span>`:""}</h1><p class="tagline">${esc(settings.tagline)}</p><div class="actions">${linkBtn('Khám phá cửa hàng',catLink(''),true)}${featured?action(icon('spark')+' Thử đồ ảo',`data-fit="${featured.id}"`):''}</div></div><a class="hero-index" href="${catLink('')}">KHÁM PHÁ ↓</a></section>
 <section class="wrap section" data-reveal><p class="eyebrow rule">Germie Clothing</p>${sectionHead('Danh mục nổi bật',catLink(''))}<div class="cards"> ${categoryTiles().map(([c,url])=>`<a class="cat-card" href="${catLink(c)}">${image(url)}<div><h3>${c}</h3>${icon('arrow')}</div></a>`).join('')}</div></section>
 <section class="wrap section" data-reveal><p class="eyebrow rule">Gợi ý từ Germie</p>${sectionHead('Sản phẩm nổi bật',catLink(''))}${grid(products.slice(0,4))}</section>
 <section class="wrap section" id="look" data-reveal><div class="edit">${image('assets/hero.jpg','Đầm satin trong lookbook Germie')}<div class="edit-copy"><p class="eyebrow rule">Lookbook</p><h2>Những ngày<br><i>dịu dàng.</i></h2><p>Phom dáng mềm mại, sắc kem ấm và những chi tiết ren nhẹ nhàng cho ngày thường.</p>${linkBtn('Xem bộ sưu tập',catLink('Hàng mới'),true)}</div></div></section>
 <div class="wrap"><div class="commitments">${[['truck','Giao hàng toàn quốc','Giao tiêu chuẩn và giao nhanh'],['exchange','Đổi trả','Liên hệ Germie để được hỗ trợ đổi trả'],['payment','Thanh toán linh hoạt','COD và QR chuyển khoản khi khả dụng']].map(([i,t,d])=>`<div>${icon(i)}<div><strong>${t}</strong><br><small>${d}</small></div></div>`).join('')}</div></div>
 <section class="section newsletter"><div class="wrap"><h2>Thư từ Germie</h2><p>Nhận tin về bộ sưu tập và sản phẩm mới.</p><form id="newsletter"><input type="email" name="email" aria-label="Địa chỉ email" placeholder="Email của bạn" required>${'<button class="btn primary">Đăng ký</button>'}</form></div></section>`;
}
const select = (name,label,opts,value='') => `<label>${label}<select name="${name}">${opts.map(x=>{const [v,t]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}" ${v===value?'selected':''}>${esc(t)}</option>`;}).join('')}</select></label>`;
const searchKey=value=>String(value??'').trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/đ/g,'d');
const filterKeys=['size','color','price','sort','q','available'];
let currentCategory='';
function catalog(cat){
 currentCategory=shopGroups.includes(cat)?cat:'';
 const query=new URLSearchParams(location.search), counts=categoryCounts();
 filters=Object.fromEntries(filterKeys.map(key=>[key,query.get(key)||'']));
 filters.q=filters.q.slice(0,100);
 const active=filterKeys.filter(key=>key!=='sort'&&key!=='q').some(key=>filters[key]);
 const title=currentCategory||'Cửa hàng';
 main.innerHTML=`<section class="shop-intro"><div class="wrap"><p class="crumb"><a href="/">Trang chủ</a> / <a href="${catLink('')}">Cửa hàng</a>${currentCategory?' / '+currentCategory:''}</p><div class="shop-title"><h1 class="catalog-title">${title}</h1><p>${currentCategory?'Chọn thiết kế phù hợp với phong cách của bạn.':'Khám phá váy, áo, set và các thiết kế nữ của Germie.'}</p></div></div></section>
 <section class="wrap shop-content"><nav class="category-strip" aria-label="Danh mục cửa hàng">
 ${['',...shopGroups].map(type=>`<a class="category-chip" href="${catLink(type)}" ${type===currentCategory?'aria-current="page"':''}>${type||'Tất cả'} <span>${type?counts[type]:products.length}</span></a>`).join('')}</nav>
 <form id="filters" class="shop-filters">
 <div class="shop-controls"><label>Tìm trong cửa hàng<input type="search" name="q" maxlength="100" value="${esc(filters.q)}" placeholder="Tên sản phẩm hoặc mã…"></label>
 ${select('sort','Sắp xếp',[['','Nổi bật'],['asc','Giá tăng dần'],['desc','Giá giảm dần'],['name','Tên A–Z']],filters.sort)}</div>
 <details class="shop-filter-panel" ${active?'open':''}><summary>Bộ lọc <span id="filter-count"></span></summary><div class="filters">
 ${select('size','Size',[['','Tất cả'],...sizes],filters.size)}
 ${select('color','Màu',[['','Tất cả'],...Object.keys(shades)],filters.color)}
 ${select('price','Giá',[['','Tất cả'],['250000','Dưới 250.000 ₫'],['300000','250.000 – 300.000 ₫'],['301000','Trên 300.000 ₫']],filters.price)}
 <label class="shop-instock"><input type="checkbox" name="available" value="1" ${filters.available==='1'?'checked':''}> Ẩn sản phẩm hết hàng</label>
 </div></details>
 </form>
 <div class="results-bar"><p id="result-count" role="status"></p><button class="under" type="button" data-reset id="clear-filters" hidden>Xóa bộ lọc</button></div>
 <div id="results"></div></section>`;
 showResults();
}
function updateFilters(form){
 filters=Object.fromEntries(new FormData(form));
 const url=new URL(location.href);
 for(const key of filterKeys){
  url.searchParams.delete(key);
  if(filters[key])url.searchParams.set(key,filters[key]);
 }
 history.replaceState(null,'',url);
 showResults();
}
function showResults(){
 const {size,color,price,sort,q:term,available}=filters;
 const key=searchKey(term);
 const items=products.filter(p=>(!currentCategory||p.type===currentCategory)&&
 (!size||p.sizes.includes(size)||p.variants?.some(v=>v.name.split(/[,/]/).some(part=>part.trim().match(/^(XL|L|M|S)\b/i)?.[0].toUpperCase()===size)))&&(!color||p.colors.includes(color))&&
 (available!=='1'||p.stock!==0)&&(!key||searchKey(p.id+' '+p.name).includes(key))&&(!price||
 (price==='250000'&&p.price<250000)||(price==='300000'&&p.price>=250000&&p.price<=300000)||(price==='301000'&&p.price>300000)));
 if(sort==='asc')items.sort((a,b)=>a.price-b.price);
 if(sort==='desc')items.sort((a,b)=>b.price-a.price);
 if(sort==='name')items.sort((a,b)=>a.name.localeCompare(b.name,'vi'));
 const active=[size,color,price,available].filter(Boolean).length;
 q('#filter-count').textContent=active?'('+active+')':'';
 q('#clear-filters').hidden=!(active||term||sort);
 q('#result-count').textContent=items.length+' sản phẩm';
 q('#results').innerHTML=items.length?grid(items):`<div class="shop-empty"><h2>Chưa tìm thấy sản phẩm</h2><p>Thử tìm bằng tên khác hoặc bỏ bớt bộ lọc.</p>${active||term?action('Xóa bộ lọc','data-reset'):linkBtn('Xem tất cả sản phẩm',catLink(''),true)}</div>`;
}
function related(p){
 const rest=products.filter(x=>x.id!==p.id);
 return [...rest.filter(x=>x.type===p.type),...rest.filter(x=>x.type!==p.type)].slice(0,4);
}
function markViewed(p){
 const previous=read('germie-recent',[]).filter(id=>id!==p.id);
 try{localStorage.setItem('germie-recent',JSON.stringify([p.id,...previous].slice(0,8)));}catch{}
 return previous.map(get).filter(Boolean).slice(0,4);
}
const variant = p => ({id:p.id,color:p.color,size:'',photo:0});
function choiceButtons(values,current,key){
 return `<div class="options">${values.map(v=>`<button type="button" class="chip" data-pick="${key}" data-value="${esc(v)}" aria-pressed="${v===current}">${key==='color'?`<span style="display:inline-block;width:12px;height:12px;border-radius:50%;border:1px solid #7a0a1e38;background:${shades[v]}"></span> `:''}${esc(v)}</button>`).join('')}</div>`;
}
const choices = (p,s) => p.variants?.length ? `<div class="summaryline"><strong>Phân loại</strong>${p.sizeChartImage?`<a href="${esc(assetUrl(p.sizeChartImage))}" target="_blank" rel="noopener">Bảng size</a>`:""}</div>${choiceButtons(p.sizes,s.size,"size")}` : `<p><strong>Màu sắc</strong></p>${choiceButtons(p.colors,s.color,'color')}<div class="summaryline"><strong>Kích cỡ</strong><button class="under" data-size-guide>Bảng size</button></div>${choiceButtons(p.sizes,s.size,'size')}`;
function product(p){
 selected=variant(p);
 const recent=markViewed(p), badge=stockLabel(p);
 main.innerHTML=`<div class="wrap subpage"><p class="crumb"><a href="${catLink('')}">Cửa hàng</a> / <a href="${catLink(p.type)}">${p.type}</a> / ${esc(p.name)}</p><div class="detail"><div><button class="gallery-main" data-zoom aria-label="Phóng to ảnh">${image(p.images[0],p.name,false)}</button><div class="thumbs">${p.images.map((url,i)=>`<button type="button" class="thumb" data-photo="${i}" aria-pressed="${i===0}" aria-label="Ảnh ${i+1}">${image(url)}</button>`).join('')}</div><p class="muted">Chọn ảnh để xem thêm góc chụp.</p></div><div class="detail-copy"><p class="eyebrow rule">${p.type}</p><h1>${esc(p.name)}</h1><div class="detail-price"><p class="price">${money(p.price)}</p>${loved(p,"detail-love")}</div>${badge?`<p class="availability">${badge}</p>`:""}<div id="variants">${choices(p,selected)}</div><div class="actions sticky-buy">${p.stock===0?action('Hết hàng','disabled',true):action('Thêm vào giỏ','data-buy="detail"',true)}${action(icon('spark')+' Thử đồ ảo',`data-fit="${p.id}"`)}</div><hr><details open><summary>Mô tả & chất liệu</summary><p>${esc((p.fabric||'').replace(/^\s*(?:[-•]\s*)?mã (?:sản phẩm|hàng)\s*:\s*[^\r\n]*\r?\n?/gim,'').replace(/(?:[|–-]\s*)?mã\s*:?\s*G\d+\b/gi,'')||'Liên hệ Germie để biết thêm về chất liệu.')}</p></details></div></div><section class="section" data-reveal>${sectionHead('Có thể bạn cũng thích',catLink(''))}${grid(related(p))}</section>${recent.length?`<section class="section recent" data-reveal>${sectionHead('Đã xem gần đây')}${grid(recent)}</section>`:''}</div>`;
}
function notify(text){const t=q('#toast');t.textContent=text;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800);}
function modal(title,body,classes=''){
 overlay.className=classes;
 overlay.innerHTML=`<div class="dialog-inner"><div class="dialog-header"><h2 id="dialog-title">${title}</h2>${ib('close','Đóng','data-close')}</div>${body}</div>`;
 overlay.setAttribute('aria-labelledby','dialog-title');
 if(!overlay.open)overlay.showModal();
}
function persist(){localStorage.setItem('germie-cart',JSON.stringify(cart));header();}
function canOrder(s,quantity){
 const p=get(s.id);
 const stock=optionFor(p,s.size)?.stock??p?.stock;
 return p&&p.sizes.includes(s.size)&&p.colors.includes(s.color)&&(stock==null||quantity<=stock);
}
const countFor=s=>cart.filter(l=>l.id===s.id&&(!get(s.id).variants?.length||l.size===s.size)).reduce((n,l)=>n+l.qty,0);
const trackingItem=(p,qty=1)=>({item_id:p.id,item_name:p.name,item_category:p.type,price:p.price,quantity:qty});
function trackCart(name){
 Tracking.track(name,{value:total(),items:cart.map(line=>trackingItem(get(line.id),line.qty))});
}
function add(s){
 if(!s?.size){notify('Vui lòng chọn size.');return;}
 const quantity=1+countFor(s);
 if(!canOrder(s,quantity)){
  if(overlay.open){let m=q('[data-stock-error]',overlay);if(!m){m=document.createElement('p');m.dataset.stockError='';m.role='status';q('.dialog-inner',overlay).append(m);}m.textContent='Lựa chọn này không còn đủ hàng.';}
  else notify('Lựa chọn này không còn đủ hàng.');
  return;
 }
 const line=cart.find(l=>l.id===s.id&&l.size===s.size&&l.color===s.color);
 if(line)line.qty++;else cart.push({id:s.id,size:s.size,color:s.color,qty:1});
 const product=get(s.id);
 const price=linePrice(s);
 Tracking.track("add_to_cart",{value:price,items:[trackingItem({...product,price})]});
 persist();showCart();
}
function showCart(){
 modal('Giỏ hàng',cart.length?`<div>${cart.map((l,i)=>{const p=get(l.id);return `<div class="cartline">${image(p.images[0])}<div><a href="${productLink(p.id)}"><strong>${esc(p.name)}</strong></a><br><small>${l.color==="Mặc định"?"":esc(l.color)+" · "}${esc(l.size)}</small><br><button aria-label="Giảm số lượng" data-qty="${i}" data-delta="-1">−</button>${l.qty}<button aria-label="Tăng số lượng" data-qty="${i}" data-delta="1">+</button><button class="under" data-delete="${i}">Xóa</button></div><strong>${money(l.qty*linePrice(l))}</strong></div>`;}).join('')}</div><div class="end"><div class="summaryline"><strong>Tạm tính</strong><strong>${money(total())}</strong></div>${linkBtn('Thanh toán','#thanh-toan',true)}</div>`:`<p>Giỏ hàng của bạn đang trống.</p><br>${linkBtn('Xem sản phẩm',catLink(''),true)}`,'drawer');
}
let quick;
function quickView(p){quick=quick?.id===p.id?quick:variant(p);modal(esc(p.name),`<p class="price">${money(p.price)}</p>${choices(p,quick)}<div class="actions">${action('Thêm vào giỏ','data-buy="quick"',true)}${linkBtn('Xem chi tiết',productLink(p.id))}</div>`,'quick-view');}
function showGuide(fromQuick){
 modal('Bảng size tham khảo',`<p class="muted">Đơn vị cm. Số đo tham khảo. Liên hệ Germie nếu bạn cần tư vấn size.</p><table><thead><tr><th>Size</th><th>Ngực</th><th>Eo</th><th>Hông</th></tr></thead><tbody>${sizes.map((s,i)=>`<tr><th scope="row">${s}</th><td>${82+4*i}</td><td>${64+4*i}</td><td>${90+4*i}</td></tr>`).join('')}</tbody></table>${fromQuick?`<br>${action('Quay lại chọn size','data-quick="'+quick.id+'"')}`:''}`);
}
function favorite(id){
 const already=loves.includes(id);loves=already?loves.filter(x=>x!==id):[...loves,id];
 localStorage.setItem('germie-loves',JSON.stringify(loves));
 document.querySelectorAll('[data-love="'+id+'"]').forEach(b=>b.setAttribute('aria-pressed',String(!already)));
 return !already;
}
function favorites(){const items=loves.map(get).filter(Boolean);modal('Yêu thích',items.length?grid(items):'<p>Bạn chưa lưu sản phẩm nào.</p>','favorites');}
const models = [['An','S',2],['Vy','S',0],['Linh','M',1],['Nhi','M',4],['Mai','L',6],['Thư','XL',8]];
function startFit(id){
 clearTimeout(fitTimer);if(uploaded)URL.revokeObjectURL(uploaded);uploaded='';
 const p=get(id);
 fit={...variant(p),step:1,tab:'model',modelFilter:'',model:null,consent:false,top:'',bottom:'',colorIndex:0,size:selected?.id===id?selected.size:''};
 showFit();
}
function showFit(){
 const p=get(fit.id), model=fit.model===null?null:models[fit.model];
 const before=fit.tab==='upload'&&fit.consent&&uploaded?uploaded:model?demoProducts[model[2]].images[0]:'assets/hero.jpg';
 const after=p.images[0], hue=fit.colorIndex*39;
 const photoStyle=`filter:hue-rotate(${hue}deg)`;
 const sizesText=fit.size || model?.[1] || 'M';
 let controls;
 if(fit.step===1){
  controls=`<div class="options"><button class="chip" data-tab="model" aria-pressed="${fit.tab==='model'}">Người mẫu có sẵn</button><button class="chip" data-tab="upload" aria-pressed="${fit.tab==='upload'}">Ảnh của bạn</button></div>`+
  (fit.tab==='model'?`<label>Lọc theo size<select data-model-filter><option value="">Tất cả size</option>${sizes.map(s=>`<option ${s===fit.modelFilter?'selected':''}>${s}</option>`).join('')}</select></label><div class="models">${models.map(([name,s,i],n)=>!fit.modelFilter||fit.modelFilter===s?`<button class="model" data-model="${n}" aria-pressed="${fit.model===n}">${image(demoProducts[i].images[0])}${name} · ${s}</button>`:'').join('')}</div>`:
  `<label><input type="checkbox" data-consent ${fit.consent?'checked':''}> Tôi đồng ý xử lý ảnh toàn thân cho phiên thử đồ này.</label><label>Ảnh toàn thân<input type="file" data-upload accept="image/jpeg,image/png,image/webp" ${fit.consent?'':'disabled'}></label><p class="muted">${uploaded?'Đã chọn ảnh. ':''}Ảnh được xem trước trong trình duyệt và được giải phóng khi đóng phòng thử.</p>`);
  controls+=action('Tiếp tục','data-fit-step="2" '+((fit.tab==='model'?model:fit.consent&&uploaded)?'':'disabled'),true);
 }else if(fit.step===2){
  controls=`<form id="fit-items">${select('item','Món đồ chính',products.map(x=>[x.id,x.name]),fit.id)}${select('top','Phối thêm áo',[['','Không chọn'],...products.filter(x=>x.type==='Áo').map(x=>[x.id,x.name])],fit.top)}${select('bottom','Phối thêm quần',[['','Không chọn'],['quan-kem','Quần suông màu kem (demo)'],['quan-den','Quần suông đen (demo)']],fit.bottom)}</form><div class="actions">${action('Quay lại','data-fit-step="1"')}${action('Xem kết quả','data-fit-step="3"',true)}</div>`;
 }else{
  controls=fit.loading?`<p role="status">Đang may đo cho bạn…</p>`:`<h3>${esc(p.name)}</h3><p class="muted">Kết quả minh họa với ảnh mẫu. Gợi ý size ${sizesText}.</p>${fit.top||fit.bottom?`<p class="muted">Phối cùng ${[get(fit.top)?.name,fit.bottom==='quan-kem'?'Quần suông màu kem':fit.bottom?'Quần suông đen':''].filter(Boolean).map(esc).join(' và ')}.</p>`:''}${choiceButtons(p.sizes,sizesText,'fit-size')}<div class="actions">${action('Đổi màu','data-fit-color')}${action(loves.includes(p.id)?'Đã lưu yêu thích':'Lưu yêu thích',`data-love="${p.id}"`)}${action('Tải ảnh','data-download')}${action('Thêm vào giỏ','data-buy="fit"',true)}</div><br><button class="under" data-fit-step="2">Đổi món đồ</button>`;
 }
 const preview = fit.step===3&&!fit.loading?`<div class="compare"><img src="${esc(assetUrl(after))}" alt="Sau khi thử, minh họa" style="${photoStyle}"><img src="${esc(assetUrl(before))}" class="after" alt="Trước khi thử"><span>Trước</span><span>Sau</span><input type="range" min="0" max="100" value="50" aria-label="Chia ảnh trước và sau" data-compare></div>`:image(before,'Xem trước người mẫu',false);
 const steps=['Chọn người mẫu','Chọn trang phục','Xem kết quả'];
 modal('Thử đồ ảo',`<div class="fit-grid"><div class="preview">${preview}</div><div><p class="eyebrow rule">Bước ${fit.step} / 3</p><h3>${steps[fit.step-1]}</h3><p class="muted">Phòng thử đồ mô phỏng</p>${controls}</div></div>`,'fit');
}
async function downloadFit(){
 const img=q('.compare img');
 try{
  await img.decode();
  const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
  const ctx=canvas.getContext('2d');ctx.filter=img.style.filter;ctx.drawImage(img,0,0);
  const a=document.createElement('a');a.href=canvas.toDataURL('image/jpeg',.92);a.download='germie-'+fit.id+'.jpg';a.click();
 }catch{notify('Chưa thể tải ảnh. Vui lòng thử lại.');}
}
const examples = {
 'Hồ Chí Minh':{'Quận 1':['Bến Nghé','Bến Thành'],'Quận 3':['Võ Thị Sáu','Phường 4'],'Thủ Đức':['An Phú','Thảo Điền']},
 'Hà Nội':{'Hoàn Kiếm':['Hàng Bạc','Tràng Tiền'],'Cầu Giấy':['Dịch Vọng','Mai Dịch']},
 'Đà Nẵng':{'Hải Châu':['Hải Châu I','Hòa Thuận Tây'],'Sơn Trà':['An Hải Bắc','Mân Thái']}
};
const regions = [['','Chọn tỉnh / thành'],...Object.keys(examples),['other','Nhập tỉnh / thành khác']];
function checkout(){
 if(!commerceConfig){
  main.innerHTML='<div class="wrap subpage"><h1>Thanh toán</h1><p role="status">'+(commerceFailed?'Chưa kết nối được máy chủ. Hãy tải lại trang.':'Đang tải phương thức thanh toán…')+'</p></div>';return;
 }
 requestId=crypto.randomUUID();
 const methods=[...(commerceConfig.cod?[['COD','Thanh toán khi nhận hàng (COD)']]:[]),...(commerceConfig.qr?[['QR','QR chuyển khoản ngân hàng']]:[])];
 const delivery=[['standard','Tiêu chuẩn',commerceConfig.shipping],['express','Giao nhanh',commerceConfig.express]];
 if(!cart.length){main.innerHTML=`<div class="wrap subpage"><h1 class="catalog-title">Thanh toán</h1><p class="muted">Giỏ hàng đang trống.</p>${linkBtn('Tiếp tục mua sắm',catLink(''),true)}</div>`;return;}
 main.innerHTML=`<div class="wrap subpage checkout"><p class="crumb"><a href="/">Trang chủ</a> / Thanh toán</p><h1>Thanh toán</h1><p class="muted">Kiểm tra thông tin giao hàng và phương thức thanh toán trước khi đặt.</p><form id="checkout" class="checkout-grid"><section class="box"><h3>Địa chỉ giao hàng</h3><div class="form-grid"><label>Họ và tên<input name="name" autocomplete="name" required></label><label>Số điện thoại<input name="phone" autocomplete="tel" type="tel" minlength="9" maxlength="16" required></label><label>Email<input name="email" autocomplete="email" type="email" required></label>${select('province','Tỉnh / thành phố',regions)}<div id="address-extra" class="form-grid"></div><label>Số nhà, tên đường<input name="street" autocomplete="street-address" required></label></div><hr><fieldset><legend>Phương thức giao hàng</legend>${delivery.map(([code,label,fee],i)=>`<label class="radio"><input type="radio" name="shipping" value="${code}" ${i===0?"checked":""}> ${label} · ${money(fee)}</label>`).join("")}</fieldset><hr><fieldset><legend>Phương thức thanh toán</legend>${methods.map(([p,label],i)=>`<label class="radio"><input type="radio" name="payment" value="${p}" ${i===0?'checked':''}> ${label}</label>`).join('')}</fieldset></section><aside class="box checkout-summary"><h3>Đơn hàng</h3>${cart.map(l=>`<p class="summaryline"><span>${esc(get(l.id).name)} · ${esc(l.size)} × ${l.qty}</span><strong>${money(linePrice(l)*l.qty)}</strong></p>`).join('')}<hr><p class="summaryline"><span>Tạm tính</span><strong>${money(total())}</strong></p><p class="summaryline"><span>Giao hàng</span><strong id="ship-fee">${money(commerceConfig.shipping)}</strong></p><p class="summaryline"><strong>Tổng cộng</strong><strong id="order-total" class="price">${money(total()+commerceConfig.shipping)}</strong></p><button class="btn primary">Đặt hàng</button><p class="muted" id="order-status" role="status"></p></aside></form></div>`;
 q('[name=province]').required=true;
}
function paymentInstructions(bank,total){
 return `<section class="box order-qr"><h3>Chuyển khoản VietQR</h3><p class="muted">Quét bằng ứng dụng ngân hàng hoặc chuyển khoản theo thông tin bên dưới.</p><img src="${esc(bank.url)}" alt="Mã VietQR của đơn hàng" width="260" height="260" referrerpolicy="no-referrer"><p class="muted" data-qr-error hidden>Ảnh QR chưa tải được. Bạn vẫn có thể chuyển khoản theo thông tin bên dưới.</p><dl><dt>Chủ tài khoản</dt><dd>${esc(bank.holder)}</dd><dt>Số tài khoản</dt><dd>${esc(bank.account)}</dd><dt>BIN ngân hàng</dt><dd>${esc(bank.bin)}</dd><dt>Số tiền</dt><dd>${money(total)}</dd><dt>Nội dung</dt><dd>${esc(bank.reference)}</dd></dl><div class="actions"><button type="button" class="btn" data-copy-value="${esc(bank.account)}">Sao chép số tài khoản</button><button type="button" class="btn" data-copy-value="${esc(bank.reference)}">Sao chép nội dung</button></div><p class="muted">Germie sẽ xác nhận sau khi kiểm tra giao dịch.</p></section>`;
}
function showReceipt(receipt){
 if(!receipt){
  try{receipt=JSON.parse(sessionStorage.getItem('germie-last-receipt'));}catch{}
 }
 if(!receipt){
  main.innerHTML=`<div class="wrap subpage"><h1 class="catalog-title">Chưa có đơn gần đây</h1>${linkBtn('Về trang chủ','/',true)}</div>`;
  return;
 }
 const bank=receipt.bank;
   const payment=bank?paymentInstructions(bank,receipt.total):`<p>Thanh toán khi nhận hàng: <strong>${money(receipt.total)}</strong>.</p>`;
   main.innerHTML=`<div class="wrap subpage"><h1 class="catalog-title">Đã nhận đơn</h1><p>Mã đơn <strong>${esc(receipt.id)}</strong></p>${payment}<br><div class="actions">${linkBtn('Tra cứu đơn hàng','/#tra-cuu-don',true)}${linkBtn('Về trang chủ','/')}</div></div>`;
   window.scrollTo({top:0,behavior:'instant'});
}
function orderLookup(){
 let id='';try{id=JSON.parse(sessionStorage.getItem('germie-last-receipt'))?.id||'';}catch{}
 main.innerHTML=`<div class="wrap subpage"><p class="crumb"><a href="/">Trang chủ</a> / Tra cứu đơn</p><h1 class="catalog-title">Tra cứu đơn hàng</h1><p class="muted">Dùng mã đơn và số điện thoại bạn đã nhập khi đặt.</p><form id="order-lookup" class="box form-grid order-lookup"><label>Mã đơn<input name="id" maxlength="32" required value="${esc(id)}" autocapitalize="characters" placeholder="Ví dụ: GE123456789ABC"></label><label>Số điện thoại<input name="phone" inputmode="tel" autocomplete="tel" maxlength="24" required></label><div><button class="btn primary">Tra cứu</button></div><p role="status" id="lookup-status"></p></form><div id="lookup-result"></div></div>`;
}
async function runLookup(form){
 const button=q('button',form),status=q('#lookup-status',form),result=q('#lookup-result');
 if(button.disabled)return;
 result.replaceChildren();button.disabled=true;status.textContent='Đang tra cứu…';
 try{
  const response=await fetch('/api/orders/lookup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
  const o=await response.json();if(!response.ok)throw Error(o.error||'Chưa thể tra cứu đơn.');
  status.textContent='Đã tìm thấy đơn.';
  const bank=o.bank, payment=bank?paymentInstructions(bank,o.total):'';
  result.innerHTML=`<section class="box order-lookup"><h3>Đơn ${esc(o.id)}</h3><dl><dt>Tiến độ</dt><dd>${esc(o.status)}</dd><dt>Thanh toán</dt><dd>${esc(o.paymentStatus)}</dd><dt>Phương thức</dt><dd>${o.payment==='QR'?'VietQR':'COD'}</dd><dt>Giao hàng</dt><dd>${esc(o.shippingLabel)}</dd><dt>Tổng tiền</dt><dd>${money(o.total)}</dd></dl></section>${payment}`;
 }catch(error){status.textContent=error.message;}
 finally{button.disabled=false;}
}
function address(province,district=''){
 const region=examples[province], div=q('#address-extra');
 if(!region){div.innerHTML=province?`<label>Tỉnh / thành phố<input name="province-name" required></label><label>Quận / huyện<input name="district-name"></label><label>Phường / xã<input name="ward-name" required></label>`:'';return;}
 div.innerHTML=select('district','Quận / huyện',[['','Chọn quận / huyện'],...Object.keys(region),['other','Nhập quận / huyện khác']],district)+
 (district==='other'?'<label>Quận / huyện<input name="district-name" required></label><label>Phường / xã<input name="ward-name" required></label>':region[district]?select('ward','Phường / xã',[['','Chọn phường / xã'],...region[district],['other','Nhập phường / xã khác']])+'<div id="ward-extra"></div>':'');
 q('[name=district]').required=true;
 if(q('[name=ward]'))q('[name=ward]').required=true;
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target);}}),{threshold:.12});
function featuredCollection(){
 const selected=products.slice(0,8);
 main.innerHTML=`<section class="collection-page"><img class="collection-photo" src="/assets/hero.jpg" alt="Lookbook Germie"><div class="wrap collection-copy"><p class="eyebrow rule">Germie Lookbook</p><h1>Bộ sưu tập mới</h1><p>Sắc kem ấm, chi tiết ren và phom dáng mềm mại.</p>${linkBtn('Xem cửa hàng',catLink(''),true)}</div></section><section class="wrap section">${sectionHead('Thiết kế nổi bật',catLink(''))}${grid(selected)}</section>`;
}
function brandPage(contact){
 const links=socials();
 const email=settings.email?`<a class="under" href="mailto:${esc(settings.email)}">${esc(settings.email)}</a>`:'';
 main.innerHTML=`<section class="shop-intro"><div class="wrap"><p class="crumb"><a href="/">Trang chủ</a> / Về Germie</p><h1 class="catalog-title">${contact?'Liên hệ Germie':'Về Germie'}</h1>${contact?'':'<p class="tagline">Design for you…</p>'}</div></section><section class="wrap subpage brand-editorial">${contact?`<div><h2>Kết nối với Germie</h2>${email||links?`<p>Liên hệ để được tư vấn sản phẩm hoặc hỗ trợ đơn hàng.</p>${email}${links}`:'<p>Thông tin liên hệ đang được cập nhật.</p>'}</div>`:`<div><h2>Phong cách dành cho bạn</h2><p>Germie Clothing là thương hiệu thời trang nữ Việt Nam. Những thiết kế của Germie hướng đến phom dáng nhẹ nhàng và chi tiết dễ phối trong tủ đồ hằng ngày.</p><div class="actions">${linkBtn('Khám phá cửa hàng',catLink(''),true)}${linkBtn('Liên hệ','/#lien-he')}</div></div>`}<img src="/assets/hero.jpg" alt="Thời trang nữ Germie" loading="lazy"></section>`;
}
function journal(id){
 const entries=Germie.read().posts.filter(p=>p.status==='Đã xuất bản');
 const item=entries.find(p=>p.id===id);
 main.innerHTML=item?`<article class="wrap subpage"><a class="under" href="#tap-chi">← Tạp chí</a><h1 class="catalog-title">${esc(item.title)}</h1><p class="muted">${esc(item.excerpt)}</p><hr><div class="article-body">${esc(item.body)}</div></article>`:
 `<section class="wrap subpage"><h1 class="catalog-title">Tạp chí Germie</h1><div class="journal-grid">${entries.map(p=>`<article><h3><a href="#tap-chi/${encodeURIComponent(p.id)}">${esc(p.title)}</a></h3><p>${esc(p.excerpt)}</p><a class="under" href="#tap-chi/${encodeURIComponent(p.id)}">Đọc bài ↗</a></article>`).join('')||'<p class="muted">Chưa có bài viết.</p>'}</div></section>`;
}
let lastTrackingRoute;
function route(){
 if(overlay.open)overlay.close();
 const [page,raw='']=(location.hash.slice(1)||location.pathname.slice(1)).split('/');
 let id;try{id=decodeURIComponent(raw);}catch{id='';}
 if(page==='san-pham'&&!location.hash)id=products.find(p=>p.id.toLowerCase()===id)?.id;
 if(page==='danh-muc'&&!location.hash)id=Object.keys(urlCategories).find(key=>urlCategories[key]===id)||'';
 if(page==='san-pham'&&get(id))product(get(id));
 else if(page==='san-pham')main.innerHTML=`<div class="wrap subpage"><h1 class="catalog-title">Chưa tìm thấy sản phẩm</h1><p><a class="under" href="${catLink('')}">Xem danh mục Germie</a></p></div>`;
 else if(page==='danh-muc'){filters={};catalog(id);}
 else if(page==='thanh-toan')checkout();
 else if(page==='don-hang-da-nhan')showReceipt();
 else if(page==='tra-cuu-don')orderLookup();
 else if(page==='tap-chi')journal(id);
 else if(page==='bo-suu-tap')featuredCollection();
 else if(page==='ve-germie'||page==='lien-he')brandPage(page==='lien-he');
 else home();
 document.querySelectorAll('[data-reveal]').forEach(x=>observer.observe(x));
 window.scrollTo({top:0,behavior:'instant'});
 if(page==='lookbook')q('#look')?.scrollIntoView({behavior:'smooth'});
 const routeKey=location.pathname+(location.hash||'');
 if(routeKey!==lastTrackingRoute){
  lastTrackingRoute=routeKey;
  Tracking.track('page_view');
  const current=page==='san-pham'?get(id):null;
  if(current)Tracking.track('view_item',{value:current.price,items:[trackingItem(current)]});
  if(page==='thanh-toan'&&cart.length)trackCart('begin_checkout');
 }
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const menu=q('.nav .shop-dropdown[open]');if(menu){menu.open=false;q('summary',menu).focus();}}});
overlay.addEventListener('close',()=>{
 if(overlay.open)return;
 clearTimeout(fitTimer);
 if(uploaded)URL.revokeObjectURL(uploaded);
 uploaded='';
});
overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.close();});
document.addEventListener('click',e=>{
 const dropdown=q('.nav .shop-dropdown[open]');
 if(dropdown&&!dropdown.contains(e.target)&&!e.target.closest('.nav summary'))dropdown.open=false;
 const navLink=e.target.closest('.shop-menu a'); if(navLink)navLink.closest('details').open=false;
 const a=e.target.closest('a[href^="#"], .menu-links a[href^="/"]');
 if(a&&overlay.open)overlay.close();
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.copyValue){
  if(navigator.clipboard)navigator.clipboard.writeText(d.copyValue).then(()=>notify('Đã sao chép.')).catch(()=>notify('Hãy chọn thông tin và sao chép thủ công.'));
  else notify('Hãy chọn thông tin và sao chép thủ công.');
  return;
 }
 if('close'in d)overlay.close();
 if(d.open==='cart')showCart();
 if(d.open==='favorites')favorites();
 if(d.open==='menu')modal('Menu',`<nav class="menu-links">${shopNav(true)}</nav>`,'drawer');
 if(d.open==='search')modal('Tìm kiếm',`<input type="search" placeholder="Tên sản phẩm hoặc mã" aria-label="Tìm kiếm sản phẩm" id="search" autofocus><div id="search-results"></div>`);
 if(d.quick)quickView(get(d.quick));
 if(d.love){
  const saved=favorite(d.love);
  if(overlay.classList.contains('favorites'))favorites();
  if(overlay.classList.contains('fit'))showFit();
  if(!overlay.open)notify(saved?'Đã lưu yêu thích.':'Đã bỏ yêu thích.');
 }
 if('reset'in d){const url=new URL(location.href);for(const key of filterKeys)url.searchParams.delete(key);history.replaceState(null,'',url);catalog(currentCategory);}
 if('sizeGuide'in d)showGuide(overlay.open&&overlay.classList.contains('quick-view'));
 if(d.pick){
  if(d.pick==='fit-size'){fit.size=d.value;showFit();return;}
  const v=overlay.open?quick:selected;v[d.pick]=d.value;
  const price=q(overlay.open?'.quick-view .price':'.detail-price .price');
  if(price&&get(v.id).variants?.length)price.textContent=money(linePrice(v));
  b.closest('.options').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 }
 if('photo'in d){
  selected.photo=Number(d.photo);
  q('.gallery-main img').src=assetUrl(get(selected.id).images[selected.photo]);
  b.closest('.thumbs').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 }
 if('zoom'in d)modal('Ảnh sản phẩm',image(get(selected.id).images[selected.photo],get(selected.id).name,false),'zoom');
 if(d.buy){
  if(d.buy==='fit'){fit.size ||= get(fit.id).sizes.includes(models[fit.model]?.[1])?models[fit.model][1]:get(fit.id).sizes[0];add(fit);}
  else {const v=d.buy==='detail'?selected:quick;if(!v?.size&&overlay.open){let msg=q('[data-size-error]',overlay);if(!msg){msg=document.createElement('p');msg.dataset.sizeError='';msg.role='status';q('.dialog-inner',overlay).append(msg);}msg.textContent='Vui lòng chọn size.';}else add(v);}
 }
 if('qty'in d){const l=cart[Number(d.qty)];if(Number(d.delta)>0&&!canOrder(l,1+countFor(l)))return;l.qty+=Number(d.delta);cart=cart.filter(x=>x.qty>0);persist();showCart();}
 if('delete'in d){cart.splice(Number(d.delete),1);persist();showCart();}
 if(d.fit)startFit(d.fit);
 if(d.tab){fit.tab=d.tab;showFit();}
 if('model'in d){fit.model=Number(d.model);fit.size='';showFit();}
 if('fitStep'in d){
  fit.step=Number(d.fitStep);
  if(fit.step===3){fit.loading=true;fitTimer=setTimeout(()=>{fit.loading=false;if(overlay.open&&overlay.classList.contains('fit'))showFit();},900);}
  showFit();
 }
 if('fitColor'in d){fit.colorIndex=(fit.colorIndex+1)%4;showFit();}
 if('download'in d)downloadFit();
});
document.addEventListener('change',e=>{
 const el=e.target,d=el.dataset,form=el.closest('form');
 if(form?.id==='filters'&&el.name!=='q')updateFilters(form);
 if(form?.id==='fit-items'){if(el.name==='item'){fit.id=el.value;fit.color=get(fit.id).color;fit.colorIndex=0;}else fit[el.name]=el.value;}
 if('modelFilter'in d){fit.modelFilter=el.value;showFit();}
 if('consent'in d){fit.consent=el.checked;if(!fit.consent&&uploaded){URL.revokeObjectURL(uploaded);uploaded='';}showFit();}
 if('upload'in d&&fit.consent){
  const file=el.files[0];
  if(!file)return;
  if(uploaded)URL.revokeObjectURL(uploaded);
  uploaded=URL.createObjectURL(file);showFit();
 }
 if(form?.id==='checkout'){
  if(el.name==='province')address(el.value);
  if(el.name==='district')address(q('[name=province]').value,el.value);
  if(el.name==='ward')q('#ward-extra').innerHTML=el.value==='other'?'<label>Phường / xã<input name="ward-name" required></label>':'';
  if(el.name==='shipping'){const fee=el.value==='express'?commerceConfig.express:commerceConfig.shipping;q('#ship-fee').textContent=money(fee);q('#order-total').textContent=money(total()+fee);}
 }
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.name==='q'&&el.form?.id==='filters')updateFilters(el.form);
 if('compare'in el.dataset)el.parentElement.style.setProperty('--split',el.value+'%');
 if(el.id==='search'){
  const term=searchKey(el.value);const items=products.filter(p=>searchKey(p.name+' '+p.id).includes(term));
  q('#search-results').innerHTML=term?(items.length?grid(items):'<p class="muted">Không tìm thấy sản phẩm.</p>'):'';
 }
});
main.addEventListener('error',event=>{
 const image=event.target;
 if(!image.matches?.('.order-qr img'))return;
 image.hidden=true;
 q('[data-qr-error]',image.closest('.order-qr')).hidden=false;
},true);
document.addEventListener('submit',async e=>{
 if(e.target.id==='order-lookup'){e.preventDefault();await runLookup(e.target);return;}
 if(e.target.id==='filters'){e.preventDefault();updateFilters(e.target);return;}
 if(e.target.id==='newsletter'){
  e.preventDefault();
  const email=new FormData(e.target).get('email');
  const emails=read('germie-newsletter',[]);
  localStorage.setItem('germie-newsletter',JSON.stringify([...new Set([...emails,email])]));
  e.target.reset();notify('Đã lưu đăng ký trên thiết bị này.');
 }
 if(e.target.id==='checkout'){
  e.preventDefault();
  if(submitting)return;
  const form=e.target, button=q('button[type="submit"],button:not([type])',form), status=q('#order-status',form);
  const fields=Object.fromEntries(new FormData(form));
  const region=fields['province-name']||fields.province, district=fields['district-name']||fields.district, ward=fields['ward-name']||fields.ward;
  const shipping=fields.shipping==='express'?commerceConfig.express:commerceConfig.shipping;
  const payload={requestId,customer:fields.name,email:fields.email,phone:fields.phone,
   address:[fields.street,ward,district,region].filter(Boolean).join(', '),shipping:fields.shipping,
   lines:cart.map(({id,size,color,qty})=>({id,size,color,qty})),payment:fields.payment,expectedTotal:total()+shipping};
  submitting=true;button.disabled=true;status.textContent='Đang gửi đơn…';
  try{
   const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
   const receipt=await response.json();
   if(!response.ok)throw Error(receipt.error||'Chưa thể đặt hàng.');
   cart=[];persist();
   try{ sessionStorage.setItem('germie-last-receipt',JSON.stringify(receipt)); }catch{}
   history.replaceState(null,'','#don-hang-da-nhan');
   showReceipt(receipt);
  }catch(error){status.textContent=error.message;}
  finally{submitting=false;button.disabled=false;}
 }
});
window.addEventListener('storage',ev=>{
 if(ev.key!=='germie-management-v1')return;
 refreshProducts();settings=Germie.read().settings;
 cart=cart.filter(l=>get(l.id));header();footer();route();
});
header();footer();route();
Tracking.start();
