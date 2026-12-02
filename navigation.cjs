const fs=require('node:fs');
const path=require('node:path');
const {navigationDefaults,navigationLabels,socialLabels}=require('./dist/navigation.js');
const storage=path.join(path.resolve(process.env.GERMIE_DATA_DIR||path.join(__dirname,'.local')),'navigation.json');
const socialDomains={facebook:['facebook.com','fb.me','fb.com'],instagram:['instagram.com'],tiktok:['tiktok.com'],zalo:['zalo.me','zalo.vn']};
function read(){
 try{return JSON.parse(fs.readFileSync(storage,'utf8'));}
 catch(error){if(error.code!=='ENOENT')throw error;return navigationDefaults;}
}
function cleanUrl(raw){
 const url=typeof raw==='string'?raw.trim():'';
 if(!url||url.length>500||/[\x00-\x20\x7f\\]/.test(url))throw Error('Liên kết phải là đường dẫn nội bộ hoặc URL HTTPS hợp lệ.');
 if(url.startsWith('/')&&!url.startsWith('//'))return url;
 let u;
 try{u=new URL(url);}catch{}
 if(!u||u.protocol!=='https:'||u.username||u.password)throw Error('Liên kết phải là đường dẫn nội bộ hoặc URL HTTPS hợp lệ.');
 return u.href;
}
function save(input){
 if(!input||typeof input!=='object')throw Error('Cấu hình menu không hợp lệ.');
 const menus={};
 for(const key of Object.keys(navigationLabels)){
  const group=input.menus?.[key];
  if(!Array.isArray(group)||group.length>12)throw Error('Mỗi nhóm có tối đa 12 liên kết.');
  menus[key]=group.map(item=>{
   const label=typeof item?.label==='string'?item.label.trim():'';
   if(!label||label.length>60)throw Error('Tên mục con cần từ 1 đến 60 ký tự.');
   return {label,url:cleanUrl(item.url)};
  });
 }
 const socials={};
 for(const key of Object.keys(socialLabels)){
  const raw=input.socials?.[key];
  if(!raw||!String(raw).trim()){socials[key]='';continue;}
  const url=cleanUrl(raw);
  if(!url.startsWith('https://'))throw Error('Nhập đường dẫn HTTPS cho '+socialLabels[key]+'.');
  const parsed=new URL(url), host=parsed.hostname;
  if(parsed.port||!socialDomains[key].some(domain=>host===domain||host.endsWith('.'+domain)))
   throw Error('Tên miền của '+socialLabels[key]+' không hợp lệ.');
  socials[key]=url;
 }
 const settings={menus,socials};
 fs.mkdirSync(path.dirname(storage),{recursive:true});
 const draft=storage+'.tmp';
 fs.writeFileSync(draft,JSON.stringify(settings),{mode:0o600});
 fs.renameSync(draft,storage);
 return settings;
}
module.exports={read,save};
