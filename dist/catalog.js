const sizes = ['S','M','L','XL'];
const shades = {'Kem':'#ead9b7','Đen':'#292227','Nâu':'#845c4f','Xanh':'#a6b6c6'};
const seedProducts = [
 ['G277','Set babydoll ren tầng','Set',280000,'Kem','Ren tầng'],
 ['G988','Set babydoll và chân váy chấm bi','Set',269000,'Đen','Vải phối chấm bi'],
 ['G431','Áo thun polo BBR','Áo',225000,'Kem','Thun'],
 ['G617','Set áo tay dài và quần suông','Set',265000,'Nâu','Chất liệu đang cập nhật'],
 ['G994','Set dạ phối chân váy xếp ly','Set',365000,'Nâu','Dạ phối thun'],
 ['V102','Váy dạ Jacarandas','Váy',200000,'Kem','Dạ'],
 ['G178','Áo tay dài cổ ren','Áo',235000,'Kem','Viền ren'],
 ['G795','Set chấm bi nơ đen','Set',275000,'Đen','Vải phối chấm bi'],
 ['G144','Áo sơ mi babydoll sọc xanh','Áo',205000,'Xanh','Chất liệu đang cập nhật'],
].map(([id,name,type,price,color,fabric], index) => ({
 id,name,type,price,color,fabric, sizes, colors:[color],

 images:['assets/look-'+index+'.jpg','assets/detail-'+index+'.jpg']
}));


if(typeof module!=='undefined'&&module.exports)module.exports=seedProducts;
