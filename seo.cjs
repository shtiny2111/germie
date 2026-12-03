const fs=require('node:fs');
const path=require('node:path');
const seed=require('./dist/catalog.js');
const navigation=require('./navigation.cjs');
const {navigationLabels}=require('./dist/navigation.js');
const types={vay:'Váy',ao:'Áo',quan:'Quần',set:'Set','phu-kien':'Phụ kiện'};
const categories=Object.entries(types);
const sku=/^[A-Za-z0-9_-]{1,24}$/;
const snapshot=path.join(path.resolve(process.env.GERMIE_DATA_DIR||path.join(__dirname,'.local')),'public-catalog.json');
const template=path.join(__dirname,'dist','index.html');
const brand='Germie.vn';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=value=>JSON.stringify(value).replace(/</g,String.fromCharCode(92)+'u003c');
const money=price=>new Intl.NumberFormat('vi-VN').format(price)+' ₫';
const productPath=id=>'/san-pham/'+id.toLowerCase();
function absoluteOrigin(value){
 try{const u=new URL(value);if(u.protocol==='https:'&&!u.username&&!u.password&&u.pathname==='/'&&!u.search&&!u.hash)return u.origin;}catch{}
 return '';
}
const publicOrigin=absoluteOrigin(process.env.GERMIE_PUBLIC_ORIGIN||(process.env.RENDER==='true'?process.env.RENDER_EXTERNAL_URL:undefined));
function catalog(includeHidden=false){
 let items;
 try{items=JSON.parse(fs.readFileSync(snapshot,'utf8'));}
 catch(error){if(error.code!=='ENOENT')throw error;items=seed;}
 return items.filter(p=>includeHidden||!p.hidden).map(({link,rating,...p})=>p);
}
function validImage(value){
 if(typeof value!=='string'||value.length>1024)return false;
 if(/^assets\/[a-z0-9._-]+$/i.test(value)||/^\/uploads\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(value))return true;
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}
}
function publish(items){
 if(!Array.isArray(items)||items.length>1000)throw Error('Danh mục không hợp lệ hoặc vượt 1.000 sản phẩm.');
 const ids=new Set();
 const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
 const normalized=items.map(p=>{
  if(!p||!sku.test(p.id)||ids.has(p.id.toLowerCase())||!text(p.name,120)||!Object.values(types).includes(p.type)||
      !Number.isInteger(p.price)||p.price<0||p.price>100000000||!Array.isArray(p.images)||p.images.length>10||!p.images.every(validImage))throw Error('Có sản phẩm hoặc ảnh không hợp lệ.');
  ids.add(p.id.toLowerCase());
  const variants=Array.isArray(p.variants)?p.variants.map(v=>{
   if(!v||!text(v.name,160)||!Number.isInteger(v.price)||v.price<1||v.price>100000000||
     !Number.isInteger(v.stock)||v.stock<0)throw Error('Có phân loại sản phẩm không hợp lệ.');
   return {name:text(v.name,160),sku:text(v.sku,80),price:v.price,stock:v.stock};
  }):null;
  if(variants?.length){
   if(new Set(variants.map(v=>v.name)).size!==variants.length)throw Error('Tên phân loại bị trùng.');
   return {id:p.id,name:text(p.name,120),type:p.type,price:Math.min(...variants.map(v=>v.price)),
    stock:variants.reduce((total,v)=>total+v.stock,0),variants,sizes:variants.map(v=>v.name),
    colors:['Mặc định'],color:'Mặc định',images:p.images.length?p.images:['assets/hero.jpg'],
    fabric:text(p.fabric,10000),sizeChartImage:validImage(p.sizeChartImage)?p.sizeChartImage:'',
    seoTitle:text(p.seoTitle,65),seoDescription:text(p.seoDescription,160),hidden:p.hidden===true};
  }
  const colors=Array.isArray(p.colors)?p.colors.filter(x=>['Kem','Đen','Nâu','Xanh'].includes(x)):[];
  const sizes=Array.isArray(p.sizes)?p.sizes.filter(x=>['S','M','L','XL'].includes(x)):[];
  return {id:p.id,name:text(p.name,120),type:p.type,price:p.price,images:p.images.length?p.images:['assets/hero.jpg'],fabric:text(p.fabric,1500),
   seoTitle:text(p.seoTitle,65),seoDescription:text(p.seoDescription,160),sizes,colors,color:colors[0]||'Kem',
   hidden:p.hidden===true,stock:Number.isInteger(p.stock)&&p.stock>=0?p.stock:null};
 });
 writeCatalog(normalized);
 return normalized.filter(p=>!p.hidden).length;
}
function writeCatalog(items){
 fs.mkdirSync(path.dirname(snapshot),{recursive:true});
 const temp=snapshot+'.tmp';
 fs.writeFileSync(temp,JSON.stringify(items),{mode:0o600});
 fs.renameSync(temp,snapshot);
}
function setVisibility(id,hidden){
 const items=catalog(true);
 const product=items.find(p=>p.id===id);
 if(!product)return null;
 if(Boolean(product.hidden)!==hidden){
  product.hidden=hidden;
  writeCatalog(items);
 }
 return product;
}
function describe(p){
 const fabric=p.fabric&&!p.fabric.toLowerCase().includes('đang cập nhật')?' '+p.fabric.replace(/[. ]+$/,'')+'.':'';
 return p.seoDescription|| (p.name+' của Germie Clothing.'+fabric+' Giá bán '+money(p.price)+'.').slice(0,160);
}
function normalizeImage(value,origin){
 return new URL(value.startsWith('assets/')?'/'+value:value,origin).href;
}
function links(items){
 if(!items.length)return '<p>Chưa có sản phẩm trong danh mục.</p>';
 return '<ul class="seo-list">'+items.map(p=>'<li><a href="'+productPath(p.id)+'">'+esc(p.name)+'</a> · '+esc(money(p.price))+'</li>').join('')+'</ul>';
}
function breadcrumbs(origin,parts){
 return {'@type':'BreadcrumbList',itemListElement:parts.map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:origin+url}))};
}
function route(pathname,origin,items){
 const base={title:'Germie.vn | Thời trang nữ Việt Nam',description:'Khám phá váy, áo và set thời trang nữ của Germie Clothing. Xem ảnh, chất liệu và giá bán theo từng sản phẩm.',path:'/',image:'assets/hero.jpg',status:200};
 if(pathname==='/'||pathname==='/index.html'){
  return {...base,heading:'Thời trang nữ Germie',body:'<p>'+esc(base.description)+'</p><h2>Sản phẩm nổi bật</h2>'+links(items.slice(0,8)),
   schema:[{'@type':'WebSite',name:brand,url:origin+'/'},{'@type':'Organization',name:'Germie Clothing',url:origin+'/',logo:origin+'/assets/wordmark.png'}]};
 }
 if(pathname==='/danh-muc'||pathname.startsWith('/danh-muc/')){
  const key=pathname.split('/')[2];
  if(pathname==='/danh-muc'||(Object.hasOwn(types,key)&&pathname==='/danh-muc/'+key)){
   const type=types[key], heading=type||'Cửa hàng';
   const chosen=type?items.filter(p=>p.type===type):items;
   const url=type?'/danh-muc/'+key:'/danh-muc';
   return {...base,title:heading+' | '+brand,description:type?type+' thời trang nữ của Germie Clothing. Xem mẫu, chất liệu và giá tham khảo.':base.description,path:url,heading,
    body:links(chosen),noIndex:chosen.length===0,schema:[breadcrumbs(origin,[['Trang chủ','/'],[heading,url]])]};
  }
 }
 if(pathname.startsWith('/san-pham/')){
  const id=pathname.split('/')[2];
  const p=items.find(x=>x.id.toLowerCase()===id);
  if(p&&pathname===productPath(p.id)){
   const url=productPath(p.id), raw=p.seoTitle||p.name, description=describe(p);
   const category=categories.find(([,type])=>type===p.type)?.[0];
   const item={'@type':'Product',name:p.name,sku:p.id,brand:{'@type':'Brand',name:'Germie'},category:p.type,description,image:p.images.map(i=>normalizeImage(i,origin)),url:origin+url};
   const body='<p>'+esc(p.type)+'</p><p>'+esc(description)+'</p>'+
    '<img class="seo-product-image" src="'+esc(normalizeImage(p.images[0],origin))+'" alt="'+esc(p.name)+'" width="420" loading="eager">'+
    '<h2>Sản phẩm liên quan</h2>'+links(items.filter(x=>x.type===p.type&&x.id!==p.id).slice(0,4));
   return {...base,title:raw+' | '+brand,description,path:url,heading:p.name,image:p.images[0],body,schema:[
    item,breadcrumbs(origin,[['Trang chủ','/'],[p.type,category?'/danh-muc/'+category:'/danh-muc'],[p.name,url]])
   ]};
  }
 }
 return {...base,title:'Trang chưa có trong danh mục | '+brand,description:'Tìm sản phẩm khác trong danh mục Germie.',path:pathname,heading:'Trang chưa có trong danh mục',status:404,noIndex:true,body:'<p><a href="/danh-muc">Xem danh mục Germie</a></p>'};
}
function page(pathname,host,items=catalog()){
 const origin=publicOrigin||'http://'+host, data=route(pathname,origin,items);
 const canonical=origin+data.path, robots=!publicOrigin||data.noIndex?'noindex, follow':'index, follow, max-image-preview:large';
 const meta='<meta name="description" content="'+esc(data.description)+'">\n<title>'+esc(data.title)+'</title>'+
  '<meta name="robots" content="'+robots+'"><link rel="canonical" href="'+esc(canonical)+'">'+
  '<meta property="og:type" content="'+(data.path.startsWith('/san-pham/')?'product':'website')+'">'+
  '<meta property="og:locale" content="vi_VN"><meta property="og:site_name" content="'+brand+'">'+
  '<meta property="og:title" content="'+esc(data.title)+'"><meta property="og:description" content="'+esc(data.description)+'">'+
  '<meta property="og:url" content="'+esc(canonical)+'"><meta property="og:image" content="'+esc(normalizeImage(data.image,origin))+'">'+
  '<meta name="twitter:card" content="summary_large_image">'+
  (data.schema?'<script type="application/ld+json">'+json({'@context':'https://schema.org','@graph':data.schema})+'</script>':'');
 const navConfig=navigation.read();
 const nav='<nav class="wrap seo-nav" aria-label="Điều hướng chính"><a href="/">Trang Chủ</a> '+
 Object.entries(navigationLabels).map(([key,label])=>'<details><summary>'+esc(label)+'</summary>'+navConfig.menus[key].map(item=>'<a href="'+esc(item.url)+'">'+esc(item.label)+'</a>').join(' ')+'</details>').join(' ')+'</nav>';
 const content='<article class="wrap subpage"><h1>'+esc(data.heading)+'</h1>'+data.body+'</article>';
 const html=fs.readFileSync(template,'utf8').replace(/<meta name="description"[^>]+>/,'').replace(/<title>[^<]+<\/title>/,()=>meta)
 .replace('<header id="header"></header>',()=>'<header id="header">'+nav+'</header>')
 .replace('<main id="main"></main>',()=>'<main id="main">'+content+'</main>')
 .replace('</body>',()=>'<script type="application/json" id="public-catalog">'+json(items)+'</script><script type="application/json" id="navigation-config">'+json(navConfig)+'</script></body>');
 return {status:data.status,html};
}
function sitemap(host){
 const origin=publicOrigin||'http://'+host, items=catalog();
 const paths=['/','/danh-muc',...categories.filter(([,type])=>items.some(p=>p.type===type)).map(([key])=>'/danh-muc/'+key),...items.map(p=>productPath(p.id))];
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+esc(origin+p)+'</loc></url>').join('')+'</urlset>';
}
function robots(host){
 const base='Disallow: /admin\nDisallow: /api/\n';
 return 'User-agent: *\n'+base+'\nUser-agent: OAI-SearchBot\n'+base+'\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: '+(publicOrigin||'http://'+host)+'/sitemap.xml\n';
}
function feed(host){
 const origin=publicOrigin||'http://'+host;
 return {name:'Germie Clothing',language:'vi-VN',currency:'VND',pricing:'Giá bán',products:catalog().map(p=>({
  sku:p.id,name:p.name,category:p.type,description:describe(p),price:p.price,
  url:origin+productPath(p.id),images:p.images.map(i=>normalizeImage(i,origin))
 }))};
}
function withCatalog(html){
 return html.replace('</body>',()=>'<script type="application/json" id="public-catalog">'+json(catalog(true))+'</script></body>');
}
module.exports={page,sitemap,robots,feed,publish,catalog,withCatalog,setVisibility};
