const navigationDefaults={menus:{
 shop:[{label:'Tất cả sản phẩm',url:'/danh-muc'},{label:'Váy',url:'/danh-muc/vay'},{label:'Áo',url:'/danh-muc/ao'},{label:'Quần',url:'/danh-muc/quan'},{label:'Set',url:'/danh-muc/set'},{label:'Phụ kiện',url:'/danh-muc/phu-kien'}],
 collections:[{label:'Xem bộ sưu tập mới',url:'/#bo-suu-tap'},{label:'Lookbook',url:'/#lookbook'}],
 news:[{label:'Tạp chí Germie',url:'/#tap-chi'}],
 about:[{label:'Giới thiệu Germie',url:'/#ve-germie'},{label:'Liên hệ',url:'/#lien-he'}]
},socials:{facebook:'',instagram:'',tiktok:'',zalo:''}};
const navigationLabels={shop:'Cửa Hàng',collections:'Bộ Sưu Tập Mới',news:'Tin Tức',about:'Về Germie'};
const socialLabels={facebook:'Facebook',instagram:'Instagram',tiktok:'TikTok',zalo:'Zalo'};
if(typeof module!=='undefined'&&module.exports)module.exports={navigationDefaults,navigationLabels,socialLabels};
