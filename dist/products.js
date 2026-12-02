let products = [];
let publicCatalog;
try{publicCatalog=JSON.parse(document.querySelector('#public-catalog')?.textContent||'null');}catch{}
function refreshProducts(){products=(publicCatalog??Germie.read().products??seedProducts).filter(p=>!p.hidden);}
refreshProducts();
