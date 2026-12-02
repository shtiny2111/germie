const sizes = ['S','M','L','XL'];
const shades = {'Kem':'#ead9b7','Đen':'#292227','Nâu':'#845c4f','Xanh':'#a6b6c6'};
const demoProducts = [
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


const seedProducts = [
  {
    "id": "G617",
    "name": "GERMIE Set Áo Tay Dài Phối Quần Xuông - Hàng Thiết Kế Nhà Germie | Mã: G617",
    "type": "Set",
    "price": 265000,
    "stock": 385,
    "images": [
      "assets/catalog-0142beece72b45c30b9d558c.jpg",
      "assets/catalog-8694a90214827541c6d41e65.jpg",
      "assets/catalog-9d853057d635ff61a05c7c44.jpg",
      "assets/catalog-766c30e5e763f012b4be8037.jpg",
      "assets/catalog-2dd749f10a303df1878d6f47.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Tay Dài Phối Quần Xuông - Hàng Thiết Kế Nhà Germie | Mã: G617\n\n- Chất liệu:Thô hàn\n- Màu sắc: Màu hồng\n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G617XL",
        "price": 265000,
        "stock": 99
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G617S",
        "price": 265000,
        "stock": 96
      },
      {
        "name": "M (47-53kg)",
        "sku": "G617M",
        "price": 265000,
        "stock": 91
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G617L",
        "price": 265000,
        "stock": 99
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G929",
    "name": "GERMIE Áo Sơ Mi Kèm Gile Len Đen Đính Nơ - Hàng Thiết Kế Nhà Germie | Mã: G929",
    "type": "Áo",
    "price": 250000,
    "stock": 333,
    "images": [
      "assets/catalog-5962f12f9b158eeeff4b574c.jpg",
      "assets/catalog-bc309cde2c2f9b954b6c443a.jpg",
      "assets/catalog-0c39ad8e1c1944390d54c026.jpg",
      "assets/catalog-46c775c5e7d312aa4f29e364.jpg",
      "assets/catalog-6628b875902431f5010a2710.jpg",
      "assets/catalog-9f6ef73f6dca7f44eff34eda.jpg",
      "assets/catalog-a2ec3d414cab1f27d8349282.jpg",
      "assets/catalog-ed6408a8b2ea4cd36e74f9f7.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Áo Sơ Mi Kèm Gile Len Đen Đính Nơ - Hàng Thiết Kế Nhà Germie | Mã: G929\n\n- Chất liệu: Len quảng châu\n- Màu sắc: Màu xanh + đen\n- Kiểu dáng: Áo Sơ mi + Gile len rời\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G929S",
        "price": 250000,
        "stock": 82
      },
      {
        "name": "M (47-53kg)",
        "sku": "G929M",
        "price": 250000,
        "stock": 79
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G929L",
        "price": 250000,
        "stock": 84
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G929XL",
        "price": 250000,
        "stock": 88
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G744",
    "name": "GERMIE Set Áo Babydoll Hồng Phần + Quần Xuông Bo Chun - Hàng QCCC | Mã: G744",
    "type": "Set",
    "price": 290000,
    "stock": 394,
    "images": [
      "assets/catalog-663f92da3d1b11d0b825f316.jpg",
      "assets/catalog-ca9f12a27ff3cac7d6ee6c9a.jpg",
      "assets/catalog-5d15d73e924fe0867909a08f.jpg",
      "assets/catalog-624d1f05a9ca48739892ee77.jpg",
      "assets/catalog-2e099eec828cf862e063d755.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Babydoll Hồng Phần + Quần Xuông Bo Chun - Hàng QCCC | Mã: G744\n\n- Chất liệu: Thô hàn\n- Màu sắc: Màu Hồng Phân \n- Kiểu dáng: Áo Tay Bồng Bí\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G744XL",
        "price": 290000,
        "stock": 100
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G744S",
        "price": 290000,
        "stock": 100
      },
      {
        "name": "M (47-53kg)",
        "sku": "G744M",
        "price": 290000,
        "stock": 96
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G744L",
        "price": 290000,
        "stock": 98
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G177",
    "name": "GERMIE Đầm Xuông Ren Hoa - Hàng Thiết Kế Nhà Germie | Mã: G177",
    "type": "Váy",
    "price": 250000,
    "stock": 396,
    "images": [
      "assets/catalog-9a1d712410a49a7ab93a897b.jpg",
      "assets/catalog-992d0b8be4b602a5def12300.jpg",
      "assets/catalog-10b366c5cd43b26df1b85913.jpg",
      "assets/catalog-d68ec8e838962187f2d560ed.jpg",
      "assets/catalog-81230176980e23ce8cf47c48.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Đầm Xuông Ren Hoa - Hàng Thiết Kế Nhà Germie | Mã: G177\n\n- Chất liệu: Ren tơ\n- Màu sắc: Màu đỏ\n- Kiểu dáng: Váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G177",
        "price": 250000,
        "stock": 99
      },
      {
        "name": "M (47-53kg)",
        "sku": "G177",
        "price": 250000,
        "stock": 97
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G177",
        "price": 250000,
        "stock": 100
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G177",
        "price": 250000,
        "stock": 100
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G279",
    "name": "GERMIE Áo Thun Cổ V Tay Dài Dáng Ôm - Hàng Thiết Kế Nhà Germie | Mã: G279",
    "type": "Váy",
    "price": 170000,
    "stock": 782,
    "images": [
      "assets/catalog-7a5f35703b680b7adcca011e.jpg",
      "assets/catalog-bb3c12257f8092df2e8c41e8.jpg",
      "assets/catalog-5d465f50a9973ef55ae722be.jpg",
      "assets/catalog-a6471e1435417d17ea350246.jpg",
      "assets/catalog-650c8e4c42d6276da0b555d3.jpg",
      "assets/catalog-3c8ed910f4e6ad411e6bf222.jpg",
      "assets/catalog-d5a6cc6f11680a049f0d2eef.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Thun Cổ V Tay Dài Dáng Ôm - Hàng Thiết Kế Nhà Germie | Mã: G279\n\n- Chất liệu: Ch thun cotton quảng châu\n- Màu sắc: Đỏ mận, đen\n- Kiểu dáng: Áo thun tay dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Màu Đen,S (Dưới 46kg)",
      "Màu Đen,M (47-53kg)",
      "Màu Đen,L ( 54-60kg)",
      "Màu Đen,XL (61-65kg)",
      "Đỏ mận,S (Dưới 46kg)",
      "Đỏ mận,M (47-53kg)",
      "Đỏ mận,L ( 54-60kg)",
      "Đỏ mận,XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Đen,S (Dưới 46kg)",
        "sku": "DENG279S",
        "price": 170000,
        "stock": 100
      },
      {
        "name": "Màu Đen,M (47-53kg)",
        "sku": "DENG279M",
        "price": 170000,
        "stock": 97
      },
      {
        "name": "Màu Đen,L ( 54-60kg)",
        "sku": "DENG279L",
        "price": 170000,
        "stock": 97
      },
      {
        "name": "Màu Đen,XL (61-65kg)",
        "sku": "DENG279XL",
        "price": 170000,
        "stock": 97
      },
      {
        "name": "Đỏ mận,S (Dưới 46kg)",
        "sku": "DOG279S",
        "price": 170000,
        "stock": 100
      },
      {
        "name": "Đỏ mận,M (47-53kg)",
        "sku": "DOG279M",
        "price": 170000,
        "stock": 97
      },
      {
        "name": "Đỏ mận,L ( 54-60kg)",
        "sku": "DOG279L",
        "price": 170000,
        "stock": 98
      },
      {
        "name": "Đỏ mận,XL (61-65kg)",
        "sku": "DOG279XL",
        "price": 170000,
        "stock": 96
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G940",
    "name": "GERMIE  Set Áo Bèo Nhún Tay Ngắn Phối Chân Váy Đen - Hàng Thiết Kế Nhà Germie| Mã G940",
    "type": "Váy",
    "price": 274000,
    "stock": 361,
    "images": [
      "assets/catalog-e6ae65544396cb8bb772b71c.jpg",
      "assets/catalog-c7bbc3d7e90d804e89cf12b3.jpg",
      "assets/catalog-0e6f2c409ff0fe2217123299.jpg",
      "assets/catalog-298158170f8280801f124fb7.jpg",
      "assets/catalog-ab5f8f485e34ebf2a26ba84b.jpg",
      "assets/catalog-e0402b1a9378dc0c2c06d5d4.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE  Set Áo Bèo Nhún Tay Ngắn Phối Chân Váy Đen - Hàng Thiết Kế Nhà Germie| Mã G940\n\n- Chất liệu: Kate hàn\n- Màu sắc: Màu đỏ đô\n- Kiểu dáng: Áo + Chân Váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G940L",
        "price": 274000,
        "stock": 89
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G940XL",
        "price": 274000,
        "stock": 96
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G940S",
        "price": 274000,
        "stock": 91
      },
      {
        "name": "M (47-53kg)",
        "sku": "G940M",
        "price": 274000,
        "stock": 85
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G795",
    "name": "GERMIE Set Chấm Bi Nơ Đen - Hàng Thiết Kế Nhà Germie | Mã: G795",
    "type": "Set",
    "price": 275000,
    "stock": 357,
    "images": [
      "assets/catalog-ecaace02c361e5c965138103.jpg",
      "assets/catalog-d1f8f7d8bf93e8a969e5c0a5.jpg",
      "assets/catalog-66ebd2e8ed3cdf792e2a1a4d.jpg",
      "assets/catalog-1da74080bde0ef5e59bf68e7.jpg",
      "assets/catalog-5961bb2773f2c0475801309a.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Chấm Bi Nơ Đen - Hàng Thiết Kế Nhà Germie | Mã: G795\n\n- Chất liệu: thô hàn\n- Màu sắc: Màu trắng chấm bi\n- Kiểu dáng: Áo + quần \n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G795XL",
        "price": 275000,
        "stock": 90
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G795S",
        "price": 275000,
        "stock": 98
      },
      {
        "name": "M (47-53kg)",
        "sku": "G795M",
        "price": 275000,
        "stock": 82
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G795L",
        "price": 275000,
        "stock": 87
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G418",
    "name": "GERMIE  Áo Cổ Ren Thắt Nơ - Hàng Thiết Kế Nhà Germie | Mã: G418",
    "type": "Set",
    "price": 215000,
    "stock": 784,
    "images": [
      "assets/catalog-50fc4631e961d20b53a6fadb.jpg",
      "assets/catalog-baf3f70174c856e5be2f9bc1.jpg",
      "assets/catalog-6a7d875ff9df3a18847759d8.jpg",
      "assets/catalog-1317c912fb79efb020b474b3.jpg",
      "assets/catalog-a05064c9cd2fd8d1f359d749.jpg",
      "assets/catalog-0b3b31f55fd1e7dff86e1565.jpg",
      "assets/catalog-0dfe241b6b222fab74bcf200.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Cổ Ren Thắt Nơ - Hàng Thiết Kế Nhà Germie | Mã: G418\n\n- Chất liệu: thô hàn\n- Màu sắc: Màu trắng, màu vàng\n- Kiểu dáng: Áo cổ ren\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Trắng,M (47- 53kg)",
      "Trắng,L ( 54-60kg)",
      "Trắng,XL (61-65kg)",
      "Vàng,S (Dưới 46kg)",
      "Vàng,M (47- 53kg)",
      "Vàng,L ( 54-60kg)",
      "Vàng,XL (61-65kg)",
      "Trắng,S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Trắng,M (47- 53kg)",
        "sku": "G418MAUVANGM",
        "price": 215000,
        "stock": 100
      },
      {
        "name": "Trắng,L ( 54-60kg)",
        "sku": "G418MAUVANGL",
        "price": 215000,
        "stock": 98
      },
      {
        "name": "Trắng,XL (61-65kg)",
        "sku": "G418MAUVANGXL",
        "price": 215000,
        "stock": 97
      },
      {
        "name": "Vàng,S (Dưới 46kg)",
        "sku": "G418MAUTRANGS",
        "price": 215000,
        "stock": 100
      },
      {
        "name": "Vàng,M (47- 53kg)",
        "sku": "G418MAUTRANGM",
        "price": 215000,
        "stock": 94
      },
      {
        "name": "Vàng,L ( 54-60kg)",
        "sku": "G418MAUTRANGL",
        "price": 215000,
        "stock": 98
      },
      {
        "name": "Vàng,XL (61-65kg)",
        "sku": "G418MAUTRANGXL",
        "price": 215000,
        "stock": 99
      },
      {
        "name": "Trắng,S (Dưới 46kg)",
        "sku": "G418MAUVANGS",
        "price": 215000,
        "stock": 98
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G748",
    "name": "GERMIE Set Áo Babydoll +  Quần Đùi Màu Vàng Pastel - Hàng Thiết Kế Nhà Germie | Mã: G748",
    "type": "Set",
    "price": 299000,
    "stock": 381,
    "images": [
      "assets/catalog-fdea74d168aa5f5a3fa6ab0b.jpg",
      "assets/catalog-354a5ae52ac3a1d673a9dcb9.jpg",
      "assets/catalog-f635478205ad0e121e2ff5bb.jpg",
      "assets/catalog-dff7d3ab9a4d85b0859d3f02.jpg",
      "assets/catalog-a84087d7a1bfa88d3e1667ee.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Babydoll +  Quần Đùi Màu Vàng Pastel - Hàng Thiết Kế Nhà Germie | Mã: G748\n\n- Chất liệu: Thô hàn\n- Màu sắc: Màu vàng\n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G748L",
        "price": 299000,
        "stock": 97
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G748XL",
        "price": 299000,
        "stock": 93
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G748S",
        "price": 299000,
        "stock": 96
      },
      {
        "name": "M (47-53kg)",
        "sku": "G748M",
        "price": 299000,
        "stock": 95
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G313",
    "name": "GERMIE Set Pháp Phục \"Tỷ Muội\" Áo Tay Dày Phối Quần Ống Xuông | Mã: G313",
    "type": "Set",
    "price": 310000,
    "stock": 368,
    "images": [
      "assets/catalog-75e20a4766bac60fbcbed034.jpg",
      "assets/catalog-22f85bd429c26ff241949541.jpg",
      "assets/catalog-b6f03bb4adfc6989f0d2cf51.jpg",
      "assets/catalog-de177f5d255d6bef0d713670.jpg",
      "assets/catalog-cf62208e8636aabc3dbfec02.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Pháp Phục \"Tỷ Muội\" Áo Tay Dày Phối Quần Ống Xuông | Mã: G313\n\n- Chất liệu: Lụa quảng châu\n- Màu sắc: Màu đỏ, Hồng, Xanh\n- Kiểu dáng: Pháp phục\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Màu Hồng,XL (61-65kg)",
      "Màu Đỏ,L ( 54-60kg)",
      "Màu Đỏ,S (Dưới 46kg)",
      "Màu Đỏ,XL (61-65kg)",
      "Màu Hồng,S (Dưới 46kg)",
      "Màu Hồng,M (47-53kg)",
      "Màu Đỏ,M (47-53kg)",
      "Màu Xanh,M (47-53kg)",
      "Màu Xanh,L ( 54-60kg)",
      "Màu Xanh,XL (61-65kg)",
      "Màu Xanh,S (Dưới 46kg)",
      "Màu Hồng,L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Hồng,XL (61-65kg)",
        "sku": "G313HONGXL",
        "price": 310000,
        "stock": 92
      },
      {
        "name": "Màu Đỏ,L ( 54-60kg)",
        "sku": "G313DOL",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Đỏ,S (Dưới 46kg)",
        "sku": "G313DOS",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Đỏ,XL (61-65kg)",
        "sku": "G313DOXL",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Hồng,S (Dưới 46kg)",
        "sku": "G313HONGS",
        "price": 310000,
        "stock": 89
      },
      {
        "name": "Màu Hồng,M (47-53kg)",
        "sku": "G313HONGM",
        "price": 310000,
        "stock": 94
      },
      {
        "name": "Màu Đỏ,M (47-53kg)",
        "sku": "G313DOM",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Xanh,M (47-53kg)",
        "sku": "G313XANHM",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Xanh,L ( 54-60kg)",
        "sku": "G313XANHL",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Xanh,XL (61-65kg)",
        "sku": "G313XANHXL",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Xanh,S (Dưới 46kg)",
        "sku": "G313XANHS",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Hồng,L ( 54-60kg)",
        "sku": "G313HONGL",
        "price": 310000,
        "stock": 93
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G812",
    "name": "GERMIE Set Áo Thun Tom & Jerry Cheese Day Phối Quần Bí - Hàng Thiết Kế Nhà Germie | Mã: G812",
    "type": "Set",
    "price": 285000,
    "stock": 292,
    "images": [
      "assets/catalog-eb2981a30fdfc1b56775f8e9.jpg",
      "assets/catalog-f787caa2c7defef29dc11cd0.jpg",
      "assets/catalog-b7d1080d0a688308f644bde4.jpg",
      "assets/catalog-7a27bfb4dba57057fa999bd8.jpg",
      "assets/catalog-9ff091877a52e8ee29a5f19a.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Thun Tom & Jerry Cheese Day Phối Chân Váy Bồng Bí - Hàng Thiết Kế Nhà Germie | Mã: G812\n\n- Chất liệu: Thun cotton\n- Màu sắc: Màu vàng\n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G812L",
        "price": 285000,
        "stock": 80
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G812XL",
        "price": 285000,
        "stock": 66
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G812S",
        "price": 285000,
        "stock": 75
      },
      {
        "name": "M (47-53kg)",
        "sku": "G812M",
        "price": 285000,
        "stock": 71
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G139",
    "name": "GERMIE Áo Lệch Vai Ren Trắng - Hàng Thiết Kế Nhà Germie | Mã: G139",
    "type": "Set",
    "price": 235000,
    "stock": 335,
    "images": [
      "assets/catalog-3f5e8493a263962f91af9b62.jpg",
      "assets/catalog-3988d4074c8546e13405fb1d.jpg",
      "assets/catalog-579bbc918b94eaf045b3cdb7.jpg",
      "assets/catalog-e4196a004cc774dd24eff2b7.jpg",
      "assets/catalog-8cefc07e2d341db7976384dd.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Lệch Vai Ren Trắng - Hàng Thiết Kế Nhà Germie | Mã: G139\n\n- Chất liệu: Ren \n- Màu sắc: Màu trắng \n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G139M",
        "price": 235000,
        "stock": 75
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G139L",
        "price": 235000,
        "stock": 91
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G139XL",
        "price": 235000,
        "stock": 88
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G139S",
        "price": 235000,
        "stock": 81
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G669",
    "name": "GERMIE Set Áo Thun In Ấu Phối Chân Váy Bí - Hàng Thiết Kế Nhà Germie | Mã: G669",
    "type": "Set",
    "price": 285000,
    "stock": 389,
    "images": [
      "assets/catalog-0743f9a307a5b6858b32c0de.jpg",
      "assets/catalog-956a410e812f8ddc6dc0e242.jpg",
      "assets/catalog-396df6aee5144a68ed70e05d.jpg",
      "assets/catalog-ae5433c2ac1606ac6a28eb7a.jpg",
      "assets/catalog-f278fb66c5d5812b0090dad5.jpg",
      "assets/catalog-65932f05660fe52de7217507.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Thun In Ấu Phối Chân Váy Bí - Hàng Thiết Kế Nhà Germie | Mã: G669\n\n- Chất liệu: thun cotton hàn\n- Màu sắc: Màu nâu\n- Kiểu dáng: Set Áo + Chân váy bí\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G669L",
        "price": 285000,
        "stock": 97
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G669XL",
        "price": 285000,
        "stock": 97
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G669S",
        "price": 285000,
        "stock": 97
      },
      {
        "name": "M (47-53kg)",
        "sku": "G669M",
        "price": 285000,
        "stock": 98
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G665",
    "name": "GERMIE Set Đũi Tay Lưng Phối Quần Đùi - Hàng Thiết Kế Nhà Germie | Mã: G665",
    "type": "Set",
    "price": 285000,
    "stock": 310,
    "images": [
      "assets/catalog-64f2bf0425076fca23b57982.jpg",
      "assets/catalog-d058a9b9210ea9d1ec4151d2.jpg",
      "assets/catalog-d61416077ce5ec40595840fc.jpg",
      "assets/catalog-dd415c9beef03febe18ffda1.jpg",
      "assets/catalog-f5d331c05a4edfc1d2d7b571.jpg",
      "assets/catalog-559db17888ef032058e3fe7f.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Đũi Tay Lưng Phối Quần Đùi - Hàng Thiết Kế Nhà Germie | Mã: G665\n\n- Chất liệu: Ren \n- Màu sắc: Màu trắng \n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G665S",
        "price": 285000,
        "stock": 87
      },
      {
        "name": "M (47-53kg)",
        "sku": "G665M",
        "price": 285000,
        "stock": 74
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G665L",
        "price": 285000,
        "stock": 75
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G665XL",
        "price": 285000,
        "stock": 74
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G757",
    "name": "GERMIE Set Yếm Chấm Bi Phối Áo Thun Trắng  - Hàng Thiết Kế Nhà Germie | Mã: G757",
    "type": "Set",
    "price": 275000,
    "stock": 397,
    "images": [
      "assets/catalog-b873cc2dc1285afd1f273bfb.jpg",
      "assets/catalog-c2937a907e15cc3f7e173152.jpg",
      "assets/catalog-dd78fc3a7ee7d11b0afd063e.jpg",
      "assets/catalog-ca328666406831ea4f361b74.jpg",
      "assets/catalog-fd2822d9502f12f7ac167dff.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Yếm Chấm Bi Phối Áo Thun Trắng  - Hàng Thiết Kế Nhà Germie | Mã: G757\n\n- Chất liệu: Quảng chât\n- Màu sắc: Xanh, Trắng\n- Kiểu dáng: Áo Yếm, Áo Thun Trắng\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G757L",
        "price": 275000,
        "stock": 100
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G757XL",
        "price": 275000,
        "stock": 99
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G757S",
        "price": 275000,
        "stock": 99
      },
      {
        "name": "M (47-53kg)",
        "sku": "G757M",
        "price": 275000,
        "stock": 99
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G144",
    "name": "GERMIE Áo Sơ Mi Babydoll Sọc Xanh - Hàng Thiết Kế Nhà Germi | Mã: G144",
    "type": "Set",
    "price": 205000,
    "stock": 399,
    "images": [
      "assets/catalog-3fe1bf558615fc7b6b806b52.jpg",
      "assets/catalog-07cbd67eb73780162929b5b8.jpg",
      "assets/catalog-3b96fdb3c70d0a2aec4faef0.jpg",
      "assets/catalog-d83ddea0238a247a1253a7af.jpg",
      "assets/catalog-668ba56a617d542da223eacd.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Sơ Mi Babydoll Sọc Xanh - Hàng Thiết Kế Nhà Germi | Mã: G144\n\n- Chất liệu: Ren \n- Màu sắc: Màu xanh caro\n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G144S",
        "price": 205000,
        "stock": 99
      },
      {
        "name": "M (47-53kg)",
        "sku": "G144M",
        "price": 205000,
        "stock": 100
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G144L",
        "price": 205000,
        "stock": 100
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G144XL",
        "price": 205000,
        "stock": 100
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G772",
    "name": "GERMIE Set Áo Trễ Vai Cúc Bọc Phối Chân Váy Xếp Ly - Hàng Thiết Kế Nhà Germie | Mã G772",
    "type": "Áo",
    "price": 280000,
    "stock": 400,
    "images": [
      "assets/catalog-b969adb70cc4506694f960cb.jpg",
      "assets/catalog-6dd7bfef5f9802d5b8f6c8ff.jpg",
      "assets/catalog-ee426cab9bffa36028e0a2e3.jpg",
      "assets/catalog-3cefa0f5533baf428cef6a09.jpg",
      "assets/catalog-5e7dd061d71125f3f7c977f8.jpg",
      "assets/catalog-3b048c5e76d78e6ba259bd0d.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Set Áo Trễ Vai Cúc Bọc Phối Chân Váy Xếp Ly - Hàng Thiết Kế Nhà Germie | Mã G772\n\n- Chất liệu: Cotton Hàn\n- Màu sắc: Màu xanh đen\n- Kiểu dáng: Áo trễ vai + chân váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G772S",
        "price": 280000,
        "stock": 100
      },
      {
        "name": "M (47-53kg)",
        "sku": "G772M",
        "price": 280000,
        "stock": 100
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G772L",
        "price": 280000,
        "stock": 100
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G772XL",
        "price": 280000,
        "stock": 100
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G835",
    "name": "GERMIE - Set Áo Đắp Chéo Phối Chân Váy Tulle - Mã G835 - Hàng Quảng Châu",
    "type": "Set",
    "price": 295000,
    "stock": 399,
    "images": [
      "assets/catalog-b2a15f51409ce2afae52eadc.jpg",
      "assets/catalog-b2baa463d4164ccd9c1bff42.jpg",
      "assets/catalog-afefedd7bae7c88329055455.jpg",
      "assets/catalog-5b863dd39f53cc4a81d3ae3e.jpg",
      "assets/catalog-ceb72472ce0be42ee0d5ab17.jpg",
      "assets/catalog-ce622bc25dcc22c8ff48f37c.jpg",
      "assets/catalog-0163e9baa0ec5a96506cd0ac.jpg"
    ],
    "fabric": "GERMIE Set Áo Đắp Chéo Phối Chân Váy Tulle – Thanh Lịch, Kiêu Sa | Mã: G835\n✨ 1. THÔNG TIN SẢN PHẨM\nTên sản phẩm: GERMIE Set Áo Đắp Chéo Phối Chân Váy Tulle\nMã sản phẩm: G835\nXuất xứ: Hàng Quảng Châu\nMàu sắc: Be nude\nThiết kế: Áo dài tay đắp chéo thắt nơ eo phối chân váy tulle dài xếp ly.\nPhong cách: Tiểu thư, thanh lịch, nữ tính, sang trọng.\nPhù hợp: Đi tiệc, hẹn hò, dự sự kiện, du lịch, chụp ảnh và những buổi gặp gỡ đặc biệt.\n🌷 2. ĐIỂM NỔI BẬT CỦA SẢN PHẨM\nÁo thiết kế đắp chéo độc đáo, tạo hiệu ứng vòng eo thon gọn và tôn dáng nữ tính.\nChi tiết thắt nơ bên eo giúp tổng thể thêm mềm mại, duyên dáng.\nPhần cổ vuông phối lớp áo bên trong tinh tế, tạo điểm nhấn thanh lịch.\nChân váy Tulle dài xếp ly bồng nhẹ, nhiều lớp voan tạo độ bay bổng và thướt tha.\nGam màu be nude nhẹ nhàng, sang trọng, dễ dàng tạo nên diện mạo chuẩn nàng thơ.\nSet đồ phối sẵn đồng bộ, giúp nàng tiết kiệm thời gian lựa chọn trang phục mà vẫn nổi bật.\n💗 3. HƯỚNG DẪN CHỌN SIZE\nQuý khách vui lòng tham khảo bảng size tại hình ảnh sản phẩm.\nSố đo vòng ngực được tính cả khi mặc áo ngực.\nVòng eo đo tại vị trí nhỏ nhất của eo.\nNếu chưa chắc chắn về size, hãy nhắn tin trực tiếp để GERMIE tư vấn phù hợp với vóc dáng.\n🧺 4. HƯỚNG DẪN BẢO QUẢN\nƯu tiên giặt tay hoặc giặt máy ở chế độ nhẹ.\nSử dụng túi giặt để bảo vệ chất liệu và form váy.\nKhông sử dụng chất tẩy mạnh.\nKhông vắt xoắn mạnh phần chân váy Tulle.\nPhơi nơi thoáng mát, tránh ánh nắng trực tiếp.\nỦi ở nhiệt độ thấp hoặc sử dụng bàn là hơi nước.\n🎀 5. CAM KẾT TỪ GERMIE\nSản phẩm được kiểm tra kỹ trước khi đóng gói.\nHỗ trợ tư vấn chọn size phù hợp.\nHỗ trợ đổi trả theo chính sách Shopee nếu sản phẩm có lỗi từ nhà sản xuất.\nLuôn đặt chất lượng sản phẩm và trải nghiệm khách hàng lên hàng đầu.\nLưu ý: Màu sắc thực tế có thể chênh lệch nhẹ do ánh sáng chụp ảnh và thiết bị hiển thị.\n🌸 6. GIỚI THIỆU THƯƠNG HIỆU GERMIE\nGERMIE – Design & Fashion là thương hiệu thời trang nữ hướng đến phong cách tinh tế, hiện đại và nữ tính. Mỗi thiết kế đều được lựa chọn và chăm chút nhằm mang đến cho nàng những outfit đẹp, tự tin và đầy cuốn hút.\nCảm ơn nàng đã tin tưởng và lựa chọn GERMIE!\nGERMIE – Mặc đẹp theo cách nàng yêu.",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G835S",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "M (47-53kg)",
        "sku": "G835M",
        "price": 295000,
        "stock": 99
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G835L",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G835XL",
        "price": 295000,
        "stock": 100
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G173",
    "name": "GERMIE Set Áo Thun + Chân Váy Xếp Ly | Hàng Thiết Kế Nhà Germie",
    "type": "Set",
    "price": 210000,
    "stock": 399,
    "images": [
      "assets/catalog-36604898b2f840c50a7ab191.jpg",
      "assets/catalog-d033f1ca009a9b5cb9872cb8.jpg",
      "assets/catalog-55ef56e43cf13d07d347cf62.jpg",
      "assets/catalog-def4190bf90c1210e3233d22.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Váy Dạ Dáng Xòe Cổ Ren Ngọc - Hàng Thiết Kế Nhà Germie | Mã: G911\n\n- Chất liệu: Thun cotton, Chéo hàn\n- Màu sắc: Màu đỏ, chân váy xám\n- Kiểu dáng: Váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (48-53kg)",
      "L (54-58kg)",
      "XL (59-63kg)",
      "S (Dưới 47kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (48-53kg)",
        "sku": "G173M",
        "price": 210000,
        "stock": 99
      },
      {
        "name": "L (54-58kg)",
        "sku": "G173L",
        "price": 210000,
        "stock": 100
      },
      {
        "name": "XL (59-63kg)",
        "sku": "G173XL",
        "price": 210000,
        "stock": 100
      },
      {
        "name": "S (Dưới 47kg)",
        "sku": "G173S",
        "price": 210000,
        "stock": 100
      }
    ],
    "sizeChartImage": "assets/catalog-6c572d85d68c57a45bea3e29.jpg",
    "hidden": false
  },
  {
    "id": "G431",
    "name": "GERMIE Áo Thun Polo BBR - Hàng QCCC | Mã: G431",
    "type": "Set",
    "price": 225000,
    "stock": 50,
    "images": [
      "assets/catalog-d1a1e45cc24b23e6ccf42c11.jpg",
      "assets/catalog-eb57c1373108adb50a77fb26.jpg",
      "assets/catalog-9dd7e2d6282f38b75c70c440.jpg",
      "assets/catalog-7a1c5775609ace736b66f731.jpg",
      "assets/catalog-94f0656b630e66c89fd0ce75.jpg",
      "assets/catalog-efb136d052560e44aeea3286.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Thun Polo BBR - Hàng QCCC | Mã: G431\n\n- Chất liệu: Cá sấu\n- Màu sắc: Xanh đen, viền bbr\n- Kiểu dáng: Áo thun polo\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G431M",
        "price": 225000,
        "stock": 1
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G431L",
        "price": 225000,
        "stock": 14
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G431XL",
        "price": 225000,
        "stock": 34
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G431S",
        "price": 225000,
        "stock": 1
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G178",
    "name": "GERMIE Áo Tay Dài Cổ Ren - Hàng Thiết Kế Nhà Germie | Mã: G178",
    "type": "Set",
    "price": 235000,
    "stock": 307,
    "images": [
      "assets/catalog-1113d74ccb90ca00ebd6a569.jpg",
      "assets/catalog-049cc291d103c60c70a49d03.jpg",
      "assets/catalog-35f74011c1f7f6ac7214be19.jpg",
      "assets/catalog-0986b558d8ed830ff6d99922.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Tay Dài Cổ Ren - Hàng Thiết Kế Nhà Germie | Mã: G178\n\n- Chất liệu: Ren \n- Màu sắc: Màu trắng \n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G178L",
        "price": 235000,
        "stock": 81
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G178XL",
        "price": 235000,
        "stock": 84
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G178S",
        "price": 235000,
        "stock": 74
      },
      {
        "name": "M (47-53kg)",
        "sku": "G178M",
        "price": 235000,
        "stock": 68
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G958",
    "name": "GERMIE Set Dạ Tweed Cổ Ren Phối Chân Váy - Hàng Thiết Kế Nhà Germie | Mã: G958",
    "type": "Set",
    "price": 310000,
    "stock": 326,
    "images": [
      "assets/catalog-f4c6fcfafc82a41d9c0cc077.jpg",
      "assets/catalog-d8cf784f89d6e08e90e7a473.jpg",
      "assets/catalog-f3d39126bf948dc28d3b869a.jpg",
      "assets/catalog-67e2d91ebb5fd41f80a63ced.jpg",
      "assets/catalog-c78c70d96ba5787690b88595.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Dạ Tweed Cổ Ren Phối Chân Váy - Hàng Thiết Kế Nhà Germie | Mã: G958\n\n- Chất liệu: Dạ quảng châu\n- Màu sắc: Màu đỏ, hồng\n- Kiểu dáng: Váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Màu Hồng,L (54-59kg)",
      "Màu Hồng,XL (60-65kg)",
      "Màu Đỏ,S (Dưới 47kg)",
      "Màu Đỏ,M (48-53kg)",
      "Màu Đỏ,L (54-59kg)",
      "Màu Đỏ,XL (60-65kg)",
      "Màu Hồng,S (Dưới 47kg)",
      "Màu Hồng,M (48-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Hồng,L (54-59kg)",
        "sku": "G958HONGL",
        "price": 310000,
        "stock": 87
      },
      {
        "name": "Màu Hồng,XL (60-65kg)",
        "sku": "G958HONGXL",
        "price": 310000,
        "stock": 87
      },
      {
        "name": "Màu Đỏ,S (Dưới 47kg)",
        "sku": "G958DOS",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Đỏ,M (48-53kg)",
        "sku": "G958DOM",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Đỏ,L (54-59kg)",
        "sku": "G958DOL",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Đỏ,XL (60-65kg)",
        "sku": "G958DOXL",
        "price": 310000,
        "stock": 0
      },
      {
        "name": "Màu Hồng,S (Dưới 47kg)",
        "sku": "G958HONGS",
        "price": 310000,
        "stock": 80
      },
      {
        "name": "Màu Hồng,M (48-53kg)",
        "sku": "G958HONGM",
        "price": 310000,
        "stock": 72
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G917",
    "name": "GERMIE Set Polo BBR Tiểu Thư - Hàng QCCC | Mã: G917",
    "type": "Set",
    "price": 310000,
    "stock": 209,
    "images": [
      "assets/catalog-eac3920121d330ba2d3360dc.jpg",
      "assets/catalog-6fd25cbcd13e385df9ad1757.jpg",
      "assets/catalog-0d7b273fab9b2d1c59f94374.jpg",
      "assets/catalog-2ab9896185f9e73fc608cc20.jpg",
      "assets/catalog-e8e96ff1971c013733982d36.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Polo BBR Tiểu Thư - Hàng QCCC | Mã: G917\n\n- Chất liệu: Thun cotton\n- Màu sắc: Màu trắng caro BBR \n- Kiểu dáng: Áo Thun + Chân Váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Cả Set,S (Dưới 46kg)",
      "Cả Set,M (47- 53kg)",
      "Cả Set,L ( 54-60kg)",
      "Cả Set,XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Cả Set,S (Dưới 46kg)",
        "sku": "G917NGUYENSETS",
        "price": 310000,
        "stock": 79
      },
      {
        "name": "Cả Set,M (47- 53kg)",
        "sku": "G917NGUYENSETM",
        "price": 310000,
        "stock": 64
      },
      {
        "name": "Cả Set,L ( 54-60kg)",
        "sku": "G917NGUYENSETL",
        "price": 310000,
        "stock": 66
      },
      {
        "name": "Cả Set,XL (61-65kg)",
        "sku": "G917NGUYENSETXL",
        "price": 310000,
        "stock": 0
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G286",
    "name": "GERMIE Set Áo Sơ Mi Ren + Chân Váy Tafta | Hàng Thiết Kế Nhà Germie | Mã G286",
    "type": "Váy",
    "price": 254000,
    "stock": 7947,
    "images": [
      "assets/catalog-4f75dc44a77d8583baf3c071.jpg",
      "assets/catalog-657ea54ff8c994d71fc8f885.jpg",
      "assets/catalog-371d446d2312bdb9a138778e.jpg",
      "assets/catalog-033765aa15369507fee141c9.jpg",
      "assets/catalog-455279c76067975002cd1054.jpg",
      "assets/catalog-fdf5fb80d7df08e1eaa2aa37.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Set Áo Sơ Mi Ren + Chân Váy Tafta | Hàng Thiết Kế Nhà Germie | Mã G286\n\n- Chất liệu: Ren Quảng Châu\n- Màu sắc: Màu be\n- Kiểu dáng: Áo Sơ mi + chân váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G286L",
        "price": 254000,
        "stock": 1986
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G286XL",
        "price": 254000,
        "stock": 1990
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G286S",
        "price": 254000,
        "stock": 1991
      },
      {
        "name": "M (47-53kg)",
        "sku": "G286M",
        "price": 254000,
        "stock": 1980
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G932",
    "name": "GERMIE Set Áo Len Phối Chân Váy Xòe Tầng - Hàng Thiết Kế Nhà Germie | Mã: G932",
    "type": "Váy",
    "price": 265000,
    "stock": 3766,
    "images": [
      "assets/catalog-45decf15a8c8c5a6c59faa10.jpg",
      "assets/catalog-012718acef1992f41d77a216.jpg",
      "assets/catalog-89949b476d2d428dcb686cda.jpg",
      "assets/catalog-ed9e50575a57106fe350481d.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Len Phối Chân Váy Xòe Tầng - Hàng Thiết Kế Nhà Germie | Mã: G932\n\n- Chất liệu: Vải quảng châu\n- Màu sắc: Màu đỏ\n- Kiểu dáng: Áo + Chân Váy Rơi\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (48-53kg)",
      "L (54-59kg)",
      "XL (60-65kg)",
      "S (Dưới 47kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (48-53kg)",
        "sku": "G932M",
        "price": 265000,
        "stock": 914
      },
      {
        "name": "L (54-59kg)",
        "sku": "G932L",
        "price": 265000,
        "stock": 943
      },
      {
        "name": "XL (60-65kg)",
        "sku": "G932XL",
        "price": 265000,
        "stock": 966
      },
      {
        "name": "S (Dưới 47kg)",
        "sku": "G932S",
        "price": 265000,
        "stock": 943
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G988",
    "name": "GERMIE Set Áo Babydoll Tay Dài Cổ V Phối Chân Váy Chấm Bi - Hàng Thiết Kế Nhà Germie | Mã: G988",
    "type": "Set",
    "price": 269000,
    "stock": 225,
    "images": [
      "assets/catalog-e4e1c6d51e5476eccf576300.jpg",
      "assets/catalog-8fdb8353f5392f7d66e3056a.jpg",
      "assets/catalog-0c0653b8a8cac74af3aa7884.jpg",
      "assets/catalog-82c72f33cb4c5757af205dbc.jpg",
      "assets/catalog-3a02a31e19e97e57d8fc4cad.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Babydoll Tay Dài Cổ V Phối Chân Váy Chấm Bi - Hàng Thiết Kế Nhà Germie | Mã: G988\n\n- Chất liệu: Tơ gân quảng châu\n- Màu sắc: Màu trắng , màu đỏ\n- Kiểu dáng: Áo babydoll + Chân Váy Chữ A\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G988",
        "price": 269000,
        "stock": 60
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G988",
        "price": 269000,
        "stock": 70
      },
      {
        "name": "M (47-53kg)",
        "sku": "G988",
        "price": 269000,
        "stock": 43
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G988",
        "price": 269000,
        "stock": 52
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G277",
    "name": "GERMIE Set Babydoll Ren Tầng - Hàng Thiết Kế | Mã: G277",
    "type": "Set",
    "price": 280000,
    "stock": 330,
    "images": [
      "assets/catalog-a4d165bd23d973a152ad5c68.jpg",
      "assets/catalog-690ce77fbf5629547dc3cc01.jpg",
      "assets/catalog-e86ae8ffe98b46db8eb9fab2.jpg",
      "assets/catalog-28a94d638aced200271a8878.jpg",
      "assets/catalog-29f0b3ca6455f3d259e5bf6e.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "GERMIE Áo Cổ Ren Thắt Nơ - Hàng QCCC Cao Cấp | Mã G418\nTHÔNG TIN SẢN PHẨM\nThương hiệu: Germie Clothing\nMã sản phẩm: G418\nChất liệu: Vải QCCC mềm mại, thoáng mát, nhẹ và dễ mặc.\nMàu sắc: Hồng nude / Nâu.\nKiểu dáng: Áo form rộng nhẹ, cổ ren thêu, tay bèo, phối thắt nơ sau lưng.\nPhong cách: Tiểu thư – Nhẹ nhàng – Vintage – Nữ tính.\nPhù hợp: Đi chơi, cà phê, du lịch, hẹn hò, dạo phố.\nĐIỂM NỔI BẬT\n✔ Cổ ren thêu tinh tế, tạo điểm nhấn nữ tính và sang trọng.\n✔ Tay bèo nhẹ giúp che khuyết điểm bắp tay, mặc lên mềm mại.\n✔ Form áo rộng thoải mái, phù hợp nhiều dáng người.\n✔ Thiết kế thắt nơ sau lưng xinh xắn, tăng vẻ tiểu thư.\n✔ Dễ phối cùng quần short, chân váy, quần jean hoặc sandal.\n✔ Chất vải nhẹ, thoáng, thích hợp mặc hằng ngày.\nHƯỚNG DẪN CHỌN SIZE\nSize S: Ngực 84 – Eo 68 – Mông 90 cm\nSize M: Ngực 88 – Eo 72 – Mông 94 cm\nSize L: Ngực 92 – Eo 76 – Mông 98 cm\nSize XL: Ngực 96 – Eo 80 – Mông 102 cm\n📌 Bảng size chỉ mang tính tham khảo. Quý khách vui lòng nhắn tin để Germie tư vấn size phù hợp nhất.\nHƯỚNG DẪN BẢO QUẢN\nGiặt tay hoặc giặt máy chế độ nhẹ.\nKhông dùng chất tẩy mạnh.\nPhơi nơi thoáng mát, tránh nắng gắt.\nỦi nhiệt độ thấp, tránh ủi trực tiếp lên phần ren.\nCAM KẾT TỪ GERMIE\n✓ Sản phẩm đúng mô tả, hình ảnh thực tế.\n✓ Hỗ trợ đổi trả nếu có lỗi từ nhà sản xuất.\n✓ Kiểm tra kỹ sản phẩm trước khi giao hàng.\nTừ khóa SEO: áo cổ ren nữ, áo thắt nơ nữ, áo tiểu thư, áo vintage nữ, áo tay bèo, áo nữ Hàn Quốc, áo Germie G418.",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G277M",
        "price": 280000,
        "stock": 78
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G277L",
        "price": 280000,
        "stock": 77
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G277XL",
        "price": 280000,
        "stock": 79
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G277S",
        "price": 280000,
        "stock": 96
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G919",
    "name": "GERMIE Set Dạ Áo Phối Tơ Kèm Chân Váy Xếp Ly Xòe - Hàng Thiết Kế | Mã: G919",
    "type": "Váy",
    "price": 380000,
    "stock": 386,
    "images": [
      "assets/catalog-a9383a230700ab5a1e53040e.jpg",
      "assets/catalog-93a12cf40a98051d52f609d8.jpg",
      "assets/catalog-f44dca695b31f7d80be19913.jpg",
      "assets/catalog-749a8712fd3cc8fe6f504290.jpg",
      "assets/catalog-62fc1ff24a5e625c63199730.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Set Dạ Áo Phối Tơ Kèm Chân Váy Xếp Ly Xòe - Hàng Thiết Kế | Mã: G919\n\n- Chất liệu: Dạ + Tơ Quảng Châu\n- Màu sắc: Màu be\n- Kiểu dáng: Áo Sơ mi + chân váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G919M",
        "price": 380000,
        "stock": 98
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G919L",
        "price": 380000,
        "stock": 96
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G919XL",
        "price": 380000,
        "stock": 99
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G919S",
        "price": 380000,
        "stock": 93
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G842",
    "name": "GERMIE Váy Babydoll Đen Nơ - Nhẹ Nhàng Cuốn Hút - Hàng Thiết Kế Nhà Germie | Mã: G842",
    "type": "Váy",
    "price": 275000,
    "stock": 280,
    "images": [
      "assets/catalog-e34d61319eb00c3f92f3bc33.jpg",
      "assets/catalog-af3afe2b98d5d7e79c216da3.jpg",
      "assets/catalog-ffb18c52b1be162126d95b2d.jpg",
      "assets/catalog-3cfbe3c67737ea75a8a1b7b4.jpg",
      "assets/catalog-bc70c00cde6bbe7ebd199376.jpg",
      "assets/catalog-7ab728ca696435bab58df96a.jpg",
      "assets/catalog-bdebebb97767dd65a7240f06.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Váy Babydoll Đen Nơ - Nhẹ Nhàng Cuốn Hút - Hàng Thiết Kế Nhà Germie | Mã: G842\n\n- Chất liệu: Tơ gân quảng châu\n- Màu sắc: Màu trắng , màu đỏ\n- Kiểu dáng: Áo babydoll + Chân Váy Chữ A\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G842XL",
        "price": 275000,
        "stock": 56
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G842S",
        "price": 275000,
        "stock": 94
      },
      {
        "name": "M (47-53kg)",
        "sku": "G842M",
        "price": 275000,
        "stock": 73
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G842L",
        "price": 275000,
        "stock": 57
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G587",
    "name": "GERMIE Set Sơ Mi Tay Phồng Phối Quần Đùi - Hàng Thiết Kế Nhà Germie | Mã: G587",
    "type": "Set",
    "price": 265000,
    "stock": 405,
    "images": [
      "assets/catalog-44bc87fa391167754e6b91e6.jpg",
      "assets/catalog-11a8a34bd7b1954de34afb4c.jpg",
      "assets/catalog-1ad27c0f45cd9408010a1601.jpg",
      "assets/catalog-b61cf5fdfe8d58360244c195.jpg",
      "assets/catalog-2c6ac0aa0cc44d4bbd6d0c14.jpg",
      "assets/catalog-0fee22d7e6c7b18b519f8023.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Sơ Mi Tay Phồng Phối Quần Đùi - Hàng Thiết Kế Nhà Germie | Mã: G587\n\n- Chất liệu: Ren \n- Màu sắc: Màu trắng \n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Màu Chấm Bi,XL (61-65kg)",
      "Màu Xanh,S (Dưới 46kg)",
      "Màu Xanh,M (47-53kg)",
      "Màu Xanh,L ( 54-60kg)",
      "Màu Xanh,XL (61-65kg)",
      "Màu Chấm Bi,S (Dưới 46kg)",
      "Màu Chấm Bi,M (47-53kg)",
      "Màu Chấm Bi,L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Chấm Bi,XL (61-65kg)",
        "sku": "G587CHAMBIXL",
        "price": 265000,
        "stock": 9
      },
      {
        "name": "Màu Xanh,S (Dưới 46kg)",
        "sku": "G587XANHS",
        "price": 265000,
        "stock": 95
      },
      {
        "name": "Màu Xanh,M (47-53kg)",
        "sku": "G587XANHM",
        "price": 265000,
        "stock": 91
      },
      {
        "name": "Màu Xanh,L ( 54-60kg)",
        "sku": "G587XANHL",
        "price": 265000,
        "stock": 88
      },
      {
        "name": "Màu Xanh,XL (61-65kg)",
        "sku": "G587XANHXL",
        "price": 265000,
        "stock": 92
      },
      {
        "name": "Màu Chấm Bi,S (Dưới 46kg)",
        "sku": "G587CHAMBIS",
        "price": 265000,
        "stock": 10
      },
      {
        "name": "Màu Chấm Bi,M (47-53kg)",
        "sku": "G587CHAMBIM",
        "price": 265000,
        "stock": 10
      },
      {
        "name": "Màu Chấm Bi,L ( 54-60kg)",
        "sku": "G587CHAMBIL",
        "price": 265000,
        "stock": 10
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G225",
    "name": "GERMIE Áo Thun Ôm Tay Dài Phối Yếm Voan - Hàng Thiết Kế Nhà Germie | Mã: G225",
    "type": "Váy",
    "price": 190000,
    "stock": 393,
    "images": [
      "assets/catalog-443cbb8a93a3fb2c215468ae.jpg",
      "assets/catalog-c597cb2cc523cd188748abda.jpg",
      "assets/catalog-d1bbfd60cf31772c28ae19d8.jpg",
      "assets/catalog-4905eb16163770087ba315aa.jpg",
      "assets/catalog-a9c01797d5e29a2ec72bf285.jpg",
      "assets/catalog-f332f8cd71b8339d2ecc2046.jpg",
      "assets/catalog-6a19e871bd5592107df0506a.jpg",
      "assets/catalog-4e079d83bb91e8ea08a6e371.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Thun Cổ V Tay Dài Dáng Ôm - Hàng Thiết Kế Nhà Germie | Mã: G279\n\n- Chất liệu: thun gân cao cấp\n- Màu sắc: Đỏ mận, đen\n- Kiểu dáng: Áo thun tay dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G225XL",
        "price": 190000,
        "stock": 97
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G225S",
        "price": 190000,
        "stock": 99
      },
      {
        "name": "M (47-53kg)",
        "sku": "G225M",
        "price": 190000,
        "stock": 100
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G225L",
        "price": 190000,
        "stock": 97
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G980",
    "name": "GERMIE Set Áo Tay Ngắn Hoa Đính Phối Quần Váy - Hàng Thiết Kế Nhà Germie | Mã: G980",
    "type": "Váy",
    "price": 285000,
    "stock": 378,
    "images": [
      "assets/catalog-d2143d49ec90fb8cb33cb578.jpg",
      "assets/catalog-37dd46ba608f341a31271ec8.jpg",
      "assets/catalog-010b9dba3ad59f8fbad897a7.jpg",
      "assets/catalog-44728d9b092815dc7fbd6019.jpg",
      "assets/catalog-06273b7c40a1fa4ee23f3c63.jpg",
      "assets/catalog-a3f9764e82ee6c43a2f9ffe0.jpg",
      "assets/catalog-6a7a505c7f27c49e4d114b65.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Set Áo Tay Ngắn Hoa Đính Phối Quần Váy - Hàng Thiết Kế Nhà Germie | Mã: G942\n\n- Chất liệu: Chất tunisy Quảng Châu\n- Màu sắc: Đỏ mận\n- Kiểu dáng: Áo ngắn tay + Chân Váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G980S",
        "price": 285000,
        "stock": 98
      },
      {
        "name": "M (47-53kg)",
        "sku": "G980M",
        "price": 285000,
        "stock": 92
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G980L",
        "price": 285000,
        "stock": 92
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G980XL",
        "price": 285000,
        "stock": 96
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G618",
    "name": "GERMIE Set Áo 2 Dây Phối Quần Ngắn - Hàng Thiết Kế | Mã: G618",
    "type": "Set",
    "price": 300000,
    "stock": 389,
    "images": [
      "assets/catalog-a85c955b165f54daeb33b2c2.jpg",
      "assets/catalog-adeed2cea9feee345fa21eca.jpg",
      "assets/catalog-450832e896a4b0a1f8503b55.jpg",
      "assets/catalog-3c394289258523c620b914da.jpg",
      "assets/catalog-b0ba418f45b43387f7311830.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo 2 Dây Phối Quần Ngắn - Hàng Thiết Kế | Mã: G618\n\n- Chất liệu: thun quảng châu\n- Màu sắc: Màu be\n- Kiểu dáng: Áo 2 dây + quần short\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G618S",
        "price": 300000,
        "stock": 98
      },
      {
        "name": "M (47-53kg)",
        "sku": "G618M",
        "price": 300000,
        "stock": 94
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G618L",
        "price": 300000,
        "stock": 99
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G618XL",
        "price": 300000,
        "stock": 98
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G788",
    "name": "GERMIE Set Áo Sát Nách Phối Quần Ngắn Thêu Hoa - Hàng Thiết Kế Nhà Germie | Mã: G788",
    "type": "Set",
    "price": 299000,
    "stock": 189,
    "images": [
      "assets/catalog-64c802b0102f03f1d71a2a52.jpg",
      "assets/catalog-f3649f0c338b5b53f40128ec.jpg",
      "assets/catalog-18d8706a1aec46942d567c2f.jpg",
      "assets/catalog-ee6ef34c9aa2680704186f99.jpg",
      "assets/catalog-0a454265a5d3d7991fea4f3c.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Sát Nách Phối Quần Ngắn Thêu Hoa - Hàng Thiết Kế Nhà Germie | Mã: G788\n\n- Chất liệu: Thô Hàn\n- Màu sắc: Màu trắng\n- Kiểu dáng: Set Áo + Quần ngắn\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G788S",
        "price": 299000,
        "stock": 95
      },
      {
        "name": "M (47-53kg)",
        "sku": "G788M",
        "price": 299000,
        "stock": 0
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G788L",
        "price": 299000,
        "stock": 0
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G788XL",
        "price": 299000,
        "stock": 94
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G723",
    "name": "GERMIE Set Áo Babydoll Phối Viền Hoa Cúc Bọc - Hàng Thiết Kế Nhà Germie | Mã: G723",
    "type": "Set",
    "price": 264000,
    "stock": 392,
    "images": [
      "assets/catalog-e0ddeecee7057535570581e0.jpg",
      "assets/catalog-a1131682f10d55063cd6521e.jpg",
      "assets/catalog-d408344483287b6176992b7d.jpg",
      "assets/catalog-8a11de82842821e611db6dab.jpg",
      "assets/catalog-4b35df8d9d732adca3735bd9.jpg",
      "assets/catalog-1b5f3c1ee4747a3739467bf9.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Babydoll Phối Viền Hoa Cúc Bọc - Hàng Thiết Kế Nhà Germie | Mã: G723\n\n- Chất liệu: Ren \n- Màu sắc: Màu trắng \n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G723L",
        "price": 264000,
        "stock": 100
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G723XL",
        "price": 264000,
        "stock": 94
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G723S",
        "price": 264000,
        "stock": 100
      },
      {
        "name": "M (47-53kg)",
        "sku": "G723M",
        "price": 264000,
        "stock": 98
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G865",
    "name": "GERMIE Set Váy Xuông Đính Hoa - Hàng Thiết Kế",
    "type": "Set",
    "price": 295000,
    "stock": 800,
    "images": [
      "assets/catalog-5b0ba832205123961ba2a4e6.jpg",
      "assets/catalog-013795b370223d3be8514821.jpg",
      "assets/catalog-c6a57547797f2da3098c802f.jpg",
      "assets/catalog-d081accd9b12cc87df5eea86.jpg",
      "assets/catalog-b5a3936242c6b63409360765.jpg",
      "assets/catalog-ce622bc25dcc22c8ff48f37c.jpg",
      "assets/catalog-c2eabd12ec480fc6364147ea.jpg",
      "assets/catalog-787b6fde5436a3218c3a1af2.jpg"
    ],
    "fabric": "GERMIE Set Váy Xuông Đính Hoa – Thanh Lịch, Nữ Tính | Hàng Thiết Kế\n🌷 1. THÔNG TIN SẢN PHẨM\nTên sản phẩm: GERMIE Set Váy Xuông Đính Hoa\nThương hiệu: GERMIE\nKiểu dáng: Set áo sát nách phối chân váy dài dáng xòe\nMàu sắc: Kem / Đỏ đô\nThiết kế: Đính hoa nổi 3D tinh tế trên áo và chân váy\nPhong cách: Tiểu thư, thanh lịch, nữ tính, sang trọng\nPhù hợp: Đi chơi, đi tiệc, hẹn hò, du lịch, chụp ảnh và các buổi gặp gỡ.\n✨ 2. ĐIỂM NỔI BẬT CỦA SẢN PHẨM\nThiết kế áo sát nách dáng ôm nhẹ, tôn lên đường nét thanh thoát và nữ tính.\nĐiểm nhấn hoa nổi 3D được đính tinh tế, tạo vẻ ngoài độc đáo và sang trọng.\nChân váy dài dáng xòe nhẹ, tạo độ thướt tha và giúp tổng thể thêm duyên dáng.\nPhối set đồng bộ mang đến diện mạo chỉn",
    "sizes": [
      "Màu đỏ,L ( 54-60kg)",
      "Màu đỏ,XL (61-65kg)",
      "Màu nude,S (Dưới 46kg)",
      "Màu nude,M (47-53kg)",
      "Màu nude,L ( 54-60kg)",
      "Màu nude,XL (61-65kg)",
      "Màu đỏ,S (Dưới 46kg)",
      "Màu đỏ,M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu đỏ,L ( 54-60kg)",
        "sku": "G865",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "Màu đỏ,XL (61-65kg)",
        "sku": "G865",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "Màu nude,S (Dưới 46kg)",
        "sku": "G865",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "Màu nude,M (47-53kg)",
        "sku": "G865",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "Màu nude,L ( 54-60kg)",
        "sku": "G865",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "Màu nude,XL (61-65kg)",
        "sku": "G865",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "Màu đỏ,S (Dưới 46kg)",
        "sku": "G865",
        "price": 295000,
        "stock": 100
      },
      {
        "name": "Màu đỏ,M (47-53kg)",
        "sku": "G865",
        "price": 295000,
        "stock": 100
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G266",
    "name": "GERMIE Set Áo Ren Tay Dài Phối Chân Váy - Hàng Thiết Kế Nhà Germie | mã: G266",
    "type": "Set",
    "price": 275000,
    "stock": 772,
    "images": [
      "assets/catalog-43c7e18213508492878254df.jpg",
      "assets/catalog-71f692b0ca3750fec20cb5b6.jpg",
      "assets/catalog-592471bddcaa07e25725b7c1.jpg",
      "assets/catalog-e009d71614295cf46dca444f.jpg",
      "assets/catalog-0f22868e265923116c1edc9a.jpg",
      "assets/catalog-951bdf6376f04b93d083d294.jpg",
      "assets/catalog-aeda0c173c53db48b4106016.jpg",
      "assets/catalog-4e1c1914e7fc343322f90701.jpg"
    ],
    "fabric": "GERMIE Set Áo Ren Tay Dài Phối Chân Váy - Hàng Thiết Kế Nhà Germie | Mã G266\n1. THÔNG TIN SẢN PHẨM\nThương hiệu: Germie Clothing\nMã sản phẩm: G266\nSản phẩm gồm: Áo ren tay dài và chân váy ngắn màu đen.\nMàu sắc: Áo kem trắng, chân váy đen.\nKiểu dáng: Áo cổ cao phối ren, tay dài xuyên nhẹ, đính nút phía trước; chân váy ngắn cạp cao.\nPhong cách: Tiểu thư – Thanh lịch – Nữ tính – Hàn Quốc.\nPhù hợp: Đi làm, đi chơi, cà phê, hẹn hò, dạo phố và chụp ảnh.\n2. ĐIỂM NỔI BẬT\n✨ Thiết kế tinh tế: Áo phối ren và chi tiết nút phía trước tạo vẻ đẹp nhẹ nhàng, sang trọng.\n✨ Tay dài nữ tính: Phần tay áo xuyên nhẹ, phối viền ren tinh tế, giúp tổng thể thêm mềm mại và cuốn hút.\n✨ Phối màu thanh lịch: Áo kem trắng kết hợp chân váy đen tạo vẻ ngoài hiện đại, dễ mặc và dễ phối phụ kiện.\n✨ Tôn dáng: Chân váy cạp cao kết hợp áo sơ vin giúp tạo hiệu ứng vòng eo gọn gàng, đôi chân trông dài hơn.\n✨ Dễ ứng dụng: Có thể phối cùng giày búp bê, giày cao gót, túi xách nhỏ hoặc phụ kiện tối giản.\n3. HƯỚNG DẪN CHỌN SIZE\nQuý khách vui lòng tham khảo bảng size do shop cung cấp hoặc nhắn tin trực tiếp để được tư vấn theo số đo thực tế.\n📌 Nên cung cấp chiều cao, cân nặng và số đo vòng ngực, vòng eo để Germie hỗ trợ chọn size phù hợp.\n4. HƯỚNG DẪN BẢO QUẢN\nƯu tiên giặt tay hoặc giặt máy ở chế độ nhẹ.\nSử dụng túi giặt để hạn chế ảnh hưởng đến phần ren.\nKhông dùng chất tẩy mạnh, tránh vò hoặc vắt xoắn mạnh.\nPhơi nơi thoáng mát, tránh ánh nắng gắt.\nỦi ở nhiệt độ thấp, hạn chế ủi trực tiếp lên phần ren.\n5. CAM KẾT TỪ GERMIE\nSản phẩm được kiểm tra trước khi đóng gói.\nHỗ trợ tư vấn chọn size và giải đáp thắc mắc trước khi mua.\nHỗ trợ xử lý theo chính sách đổi trả của shop khi sản phẩm có lỗi từ nhà sản xuất.\n📌 Màu sắc thực tế có thể chênh lệch nhẹ tùy ánh sáng chụp ảnh và thiết bị hiển thị.\n6. GERMIE – DESIGN & FASHION\nGermie mang đến những thiết kế thời trang nữ tinh tế, hiện đại và dễ ứng dụng. Mỗi bộ trang phục là một lựa chọn giúp nàng tự tin thể hiện phong cách riêng, từ những buổi cà phê nhẹ nhàng đến những dịp gặp gỡ đặc biệt.\nTừ khóa SEO: set áo ren chân váy nữ, set đồ nữ thanh lịch, áo ren tay dài nữ, chân váy đen cạp cao, set đồ tiểu thư Hàn Quốc, set đồ đi chơi nữ, set đồ hẹn hò, thời trang thiết kế Germie, G266.",
    "sizes": [
      "Áo + Chân Váy,M (47-53kg)",
      "Áo + Chân Váy,L ( 54-60kg)",
      "Áo + Chân Váy,XL (61-65kg)",
      "Áo Lẽ,S (Dưới 46kg)",
      "Áo Lẽ,M (47-53kg)",
      "Áo Lẽ,L ( 54-60kg)",
      "Áo Lẽ,XL (61-65kg)",
      "Áo + Chân Váy,S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Áo + Chân Váy,M (47-53kg)",
        "sku": "G266NGUYENSETM",
        "price": 275000,
        "stock": 87
      },
      {
        "name": "Áo + Chân Váy,L ( 54-60kg)",
        "sku": "G266NGUYENSETL",
        "price": 275000,
        "stock": 96
      },
      {
        "name": "Áo + Chân Váy,XL (61-65kg)",
        "sku": "G266NGUYENSETXL",
        "price": 275000,
        "stock": 100
      },
      {
        "name": "Áo Lẽ,S (Dưới 46kg)",
        "sku": "G266AOLES",
        "price": 275000,
        "stock": 95
      },
      {
        "name": "Áo Lẽ,M (47-53kg)",
        "sku": "G266AOLEM",
        "price": 275000,
        "stock": 97
      },
      {
        "name": "Áo Lẽ,L ( 54-60kg)",
        "sku": "G266AOLEL",
        "price": 275000,
        "stock": 98
      },
      {
        "name": "Áo Lẽ,XL (61-65kg)",
        "sku": "G266AOLEXL",
        "price": 275000,
        "stock": 99
      },
      {
        "name": "Áo + Chân Váy,S (Dưới 46kg)",
        "sku": "G266NGUYENSETS",
        "price": 275000,
        "stock": 100
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G496",
    "name": "GERMIE Đầm Ren Hoa Tiểu Thư - Hàng Quảng Châu Cao Cấp | Mã: G496",
    "type": "Váy",
    "price": 285000,
    "stock": 397,
    "images": [
      "assets/catalog-ec55cc07d5e8e716f4902a52.jpg",
      "assets/catalog-15a576e8d6330bb3337112a3.jpg",
      "assets/catalog-f2b1e05aa4e5ceddf4b37af3.jpg",
      "assets/catalog-a2657568a7857767d25ad711.jpg",
      "assets/catalog-898a19d71a353ca053ca9b16.jpg",
      "assets/catalog-d1ee70f6a09bd853c6ebd0e2.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "GERMIE Đầm Ren Hoa Tiểu Thư - Hàng Quảng Châu Cao Cấp | Mã G496\nTHÔNG TIN SẢN PHẨM\nThương hiệu: Germie Clothing\nMã sản phẩm: G496\nChất liệu: Ren hoa Quảng Châu cao cấp, mềm mại, có lớp lót bên trong, thoáng mát và lên form chuẩn.\nMàu sắc: Kem trắng.\nKiểu dáng: Đầm ngắn dáng A, cổ V xẻ nhẹ phối dây rút, tay phồng, chiết eo tôn dáng.\nPhong cách: Tiểu thư – Thanh lịch – Sang trọng – Hàn Quốc.\nPhù hợp: Đi chơi, hẹn hò, cà phê, dự tiệc, sinh nhật, du lịch.\nĐIỂM NỔI BẬT\n✔ Chất liệu ren hoa cao cấp với họa tiết tinh xảo, mang đến vẻ đẹp nhẹ nhàng và sang trọng.\n✔ Thiết kế cổ V phối dây rút tạo điểm nhấn nữ tính, giúp tôn phần cổ và xương quai xanh.\n✔ Tay phồng thanh lịch kết hợp chiết eo ôm nhẹ, giúp tôn vòng eo và tạo hiệu ứng vóc dáng cân đối.\n✔ Dáng váy chữ A trẻ trung, che khuyết điểm phần hông và đùi hiệu quả.\n✔ Có lớp lót bên trong, mặc thoải mái, kín đáo và tự tin.\n✔ Dễ dàng phối cùng giày cao gót, giày búp bê hoặc sandal để hoàn thiện phong cách tiểu thư.\nHƯỚNG DẪN CHỌN SIZE\nSize S: Ngực 84 – Eo 68 – Mông 90 (cm)\nSize M: Ngực 88 – Eo 72 – Mông 94 (cm)\nSize L: Ngực 92 – Eo 76 – Mông 98 (cm)\nSize XL: Ngực 96 – Eo 80 – Mông 102 (cm)\n📌 Bảng size chỉ mang tính tham khảo. Quý khách vui lòng nhắn tin cho Germie để được tư vấn size phù hợp nhất.\nHƯỚNG DẪN BẢO QUẢN\nGiặt tay hoặc giặt máy ở chế độ nhẹ.\nKhông sử dụng chất tẩy mạnh.\nPhơi nơi thoáng mát, tránh ánh nắng trực tiếp.\nỦi ở nhiệt độ thấp hoặc sử dụng bàn ủi hơi nước để giữ chất liệu ren luôn đẹp.\nCAM KẾT TỪ GERMIE\n✓ Sản phẩm đúng mô tả, hình ảnh thực tế.\n✓ Hỗ trợ đổi trả nếu sản phẩm có lỗi từ nhà sản xuất.\n✓ Kiểm tra kỹ sản phẩm trước khi đóng gói và giao đến khách hàng.\nGERMIE – DESIGN & FASHION\nGermie mang đến những thiết kế thời trang nữ hiện đại, tinh tế và thanh lịch. Mỗi sản phẩm được chăm chút từ chất liệu đến đường may, giúp phái đẹp tự tin tỏa sáng trong mọi dịp.\nTừ khóa SEO: đầm ren nữ, đầm ren hoa, đầm tiểu thư, váy ren cao cấp, váy ren Hàn Quốc, đầm dự tiệc nữ, đầm đi chơi, váy chữ A ren, đầm nữ Germie, G496.",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G496M",
        "price": 285000,
        "stock": 98
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G496L",
        "price": 285000,
        "stock": 99
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G496XL",
        "price": 285000,
        "stock": 100
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G496S",
        "price": 285000,
        "stock": 100
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G957",
    "name": "GERMIE Set Áo Đỏ Mận Hoa Nổi Phối Chân Váy - Hàng Thiết Kế Nhà Germie | Mã G957",
    "type": "Váy",
    "price": 285000,
    "stock": 215,
    "images": [
      "assets/catalog-9e7fdf1e82ade991668ee700.jpg",
      "assets/catalog-2626c669883a8243057d6c0a.jpg",
      "assets/catalog-67f8486d40c06e9d7b795f5a.jpg",
      "assets/catalog-788f81152d33f44c34aa9128.jpg",
      "assets/catalog-41ddebc30b7ca8925b1a94a9.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Đỏ Mận Hoa Nổi Phối Chân Váy - Hàng Thiết Kế Nhà Germie | Mã G957\n\n- Chất liệu: Chất Kate Quảng Châu\n- Màu sắc: Đỏ mận\n- Kiểu dáng: Áo ngắn tay + Chân Váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G957L",
        "price": 285000,
        "stock": 42
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G957XL",
        "price": 285000,
        "stock": 53
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G957S",
        "price": 285000,
        "stock": 83
      },
      {
        "name": "M (47-53kg)",
        "sku": "G957M",
        "price": 285000,
        "stock": 37
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G623",
    "name": "GERMIE Set Áo Thun + Quần Bí - Hàng QCCC | Mã G623",
    "type": "Set",
    "price": 280000,
    "stock": 354,
    "images": [
      "assets/catalog-8ffa84ff9a7cdfe1fefbad54.jpg",
      "assets/catalog-63b72c6c37c6b89bf98d3b7f.jpg",
      "assets/catalog-df2c96f3866e39bae208c2d9.jpg",
      "assets/catalog-474e7ad408df1a0e923a02af.jpg",
      "assets/catalog-698dedb902534ca5b9e58e4f.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Thun + Quần Bí - Hàng QCCC | Mã G623\n\n- Chất liệu: Áo thun + Cv bồng bí\n\n- Màu sắc: Đen\n\n- Kiểu dáng: Áo + Quần Ngắn\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL(61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G623L",
        "price": 280000,
        "stock": 88
      },
      {
        "name": "XL(61-65kg)",
        "sku": "G623XL",
        "price": 280000,
        "stock": 84
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G623S",
        "price": 280000,
        "stock": 95
      },
      {
        "name": "M (47-53kg)",
        "sku": "G623M",
        "price": 280000,
        "stock": 87
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-43760124867",
    "name": "GERMIE Set Áo 2 Tầng Xếp Ly Sẵn Mút Phối Chân Váy Dài Dáng Xòe",
    "type": "Set",
    "price": 330000,
    "stock": 363,
    "images": [
      "assets/catalog-b7aa3667d89652faf702d81a.jpg",
      "assets/catalog-8b0336f32d5f7612856be933.jpg",
      "assets/catalog-f54aedd45c4e203f836502f7.jpg",
      "assets/catalog-8a9c57692d876392a322a378.jpg",
      "assets/catalog-7620e13783121682d9979ae3.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo 2 Tầng Xếp Ly Sẵn Mút Phối Chân Váy Dài Dáng Xòe\n- Chất liệu: Quảng Châu\n\n- Màu sắc: Nude\n- Kiểu dáng: Áo + Quần Xuông\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G370S",
        "price": 330000,
        "stock": 96
      },
      {
        "name": "M (47-53kg)",
        "sku": "G370M",
        "price": 330000,
        "stock": 91
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G370L",
        "price": 330000,
        "stock": 92
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G370XL",
        "price": 330000,
        "stock": 84
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G355",
    "name": "GERMIE Set Ren Hoa Bèo Cánh Tiên - Hàng QCCC | Mã G355",
    "type": "Set",
    "price": 330000,
    "stock": 389,
    "images": [
      "assets/catalog-98a6a4858f8d14baf7652774.jpg",
      "assets/catalog-a951707b00b6343bb36840fd.jpg",
      "assets/catalog-9f8c9e0346e714adcc77c815.jpg",
      "assets/catalog-6a479124c05a1adf6e57b9df.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Ren Hoa Bèo Cánh Tiên - Hàng QCCC | Mã G355\n\n- Chất liệu: Áo ren hoa + Cv tầng\n\n- Màu sắc: Màu Nude\n\n- Kiểu dáng: Áo + Quần Ngắn\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL(61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "G355S",
        "price": 330000,
        "stock": 96
      },
      {
        "name": "M (47-53kg)",
        "sku": "G355M",
        "price": 330000,
        "stock": 95
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G355L",
        "price": 330000,
        "stock": 98
      },
      {
        "name": "XL(61-65kg)",
        "sku": "G355XL",
        "price": 330000,
        "stock": 100
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G977",
    "name": "GERMIE Set Áo Knit Dệt Lỗ Cổ Polo + Quần Short Lưng Cao | Mã: G977",
    "type": "Váy",
    "price": 295000,
    "stock": 294,
    "images": [
      "assets/catalog-bb2cd9b1f13f914aefdad3a4.jpg",
      "assets/catalog-06ab4e036976f882fd662cb3.jpg",
      "assets/catalog-5b2fccf49120ef5888ad0748.jpg",
      "assets/catalog-3678474c0ebbeaaa719a3c03.jpg",
      "assets/catalog-eaef7be9016b23ae5429469c.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Knit Dệt Lỗ Cổ Polo + Quần Short Lưng Cao | Mã: G977\n\n- Chất liệu: Chất Thun Knit Dệt Lỗ Quảng Châu\n- Màu sắc: Trắng\n- Kiểu dáng: Áo polo phối Quần Short lưng cao\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G977M",
        "price": 295000,
        "stock": 58
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G977L",
        "price": 295000,
        "stock": 63
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G977XL",
        "price": 295000,
        "stock": 88
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G977S",
        "price": 295000,
        "stock": 85
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G614",
    "name": "GERMIE Set Áo Ren Hoa Kèm Chân Váy Bèo - Hàng QCCC | Mã G614",
    "type": "Set",
    "price": 310000,
    "stock": 111,
    "images": [
      "assets/catalog-033927f00334e81e89375f9a.jpg",
      "assets/catalog-0baa4109834fdcb21ba258ec.jpg",
      "assets/catalog-06b2c5910f598fd4066e2079.jpg",
      "assets/catalog-89fe43d9dd0ecba1fe158d28.jpg",
      "assets/catalog-8d206e29d02a919f415ae772.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Ren Hoa Kèm Chân Váy Bèo - Hàng QCCC | Mã G614\n\n- Chất liệu: Áo ren + Cv tầng\n\n- Màu sắc: Trắng\n\n- Kiểu dáng: Áo + Quần Ngắn\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL(61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 310000,
        "stock": 29
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 310000,
        "stock": 25
      },
      {
        "name": "XL(61-65kg)",
        "sku": "",
        "price": 310000,
        "stock": 28
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 310000,
        "stock": 29
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G702",
    "name": "GERMIE Set Áo Sát Nách + Quần Đùi - Chất Đũi Linen Hàng Quảng Châu | Mã G702",
    "type": "Set",
    "price": 320000,
    "stock": 105,
    "images": [
      "assets/catalog-8369728f0dfd1f319f50220a.jpg",
      "assets/catalog-6f7d4c28dbffc52d1142ab66.jpg",
      "assets/catalog-301077d811c5802ebf3c9ad0.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Set Áo Sát Nách + Quần Đùi - Chất Đũi Linen Hàng Quảng Châu | Mã G702\n\n- Chất liệu: Chất đũi lien\n\n- Màu sắc: Be\n\n- Kiểu dáng: Áo + Quần Đùi\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G702L",
        "price": 320000,
        "stock": 36
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G702XL",
        "price": 320000,
        "stock": 50
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G702S",
        "price": 320000,
        "stock": 12
      },
      {
        "name": "M (47-53kg)",
        "sku": "G702M",
        "price": 320000,
        "stock": 7
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G234",
    "name": "GERMIE Áo Trễ Vai Phối Ren Tay Dài - Hàng QCCC",
    "type": "Áo",
    "price": 250000,
    "stock": 89,
    "images": [
      "assets/catalog-a8adc4e800fcfa5fe4b75cca.jpg",
      "assets/catalog-5a775b58f026f39267c80b33.jpg",
      "assets/catalog-ba79a54d8cdea2ca83c7eabd.jpg",
      "assets/catalog-0d4a683b7a4f776c853c8159.jpg",
      "assets/catalog-57fd0c01f061e75c1fe26061.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Trễ Vai Phối Ren Tay Dài - Hàng QCCC\n\n- Chất liệu: Quảng Châu\n\n- Màu sắc: Xanh Nhạt\n\n- Kiểu dáng: Áo + Quần Xuông\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G234M",
        "price": 250000,
        "stock": 17
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G234L",
        "price": 250000,
        "stock": 22
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G234XL",
        "price": 250000,
        "stock": 24
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G234S",
        "price": 250000,
        "stock": 26
      }
    ],
    "sizeChartImage": "assets/catalog-7daee0e9985a2973d05e104f.jpg",
    "hidden": false
  },
  {
    "id": "GE-43001024717",
    "name": "GERMIE Set Bikini 3 Món Đi Biển - Hàng Quảng Châu",
    "type": "Set",
    "price": 320000,
    "stock": 3065,
    "images": [
      "assets/catalog-7cf3314b1ff0f2b2280d8185.jpg",
      "assets/catalog-279d3d75061e26eed0ba8634.jpg",
      "assets/catalog-c794a713a01baf42073ad7ae.jpg",
      "assets/catalog-39c60440ee12af9b3f63322a.jpg",
      "assets/catalog-4c397ad009c2c99ec3948102.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Bikini 3 Món Đi Biển - Hàng Quảng Châu\n\n\n- Màu sắc: Đen\n\n- Kiểu dáng: Bikini\n\n- Công dụng:  Đi Biển, Hồ Bơi, Checkin Sang Xịn\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "BIKINIS",
        "price": 320000,
        "stock": 993
      },
      {
        "name": "M (47-53kg)",
        "sku": "BIKINIM",
        "price": 320000,
        "stock": 983
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "BIKINIL",
        "price": 320000,
        "stock": 989
      },
      {
        "name": "XL (61-65kg)",
        "sku": "BIKINIXL",
        "price": 320000,
        "stock": 100
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G994",
    "name": "GERMIE Set 3 Món: Áo Khoác Dạ, Áo Thun Cổ Lọ, Chân Váy Xếp Ly - Hàng Thiết Kế Nhà Germie | Mã: G994",
    "type": "Áo",
    "price": 240000,
    "stock": 381,
    "images": [
      "assets/catalog-647333b4ae37c894931c9efa.jpg",
      "assets/catalog-3abb09ae7cd79d4d14b529e1.jpg",
      "assets/catalog-10266a4b4adb0fc8e0a29abe.jpg",
      "assets/catalog-406fae1727e4947c963c1b5d.jpg",
      "assets/catalog-1b78241948e5329de039e3cc.jpg",
      "assets/catalog-455790c741f12266d46c2343.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Set 3 Món: Áo Khoác Dạ, Áo Thun Cổ Lọ, Chân Váy Xếp Ly - Hàng Thiết Kế Nhà Germie | Mã: G994\n\n- Chất liệu: Dạ Quảng châu\n- Màu sắc: Màu Hồng, Áo Thun Trắng\n- Kiểu dáng: Áo Khoác, Áo Thun Ôm, Chân Váy Xếp Ly\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Nguyên Set 3 Món,S (Dưới 46kg)",
      "Nguyên Set 3 Món,M (47-53kg)",
      "Nguyên Set 3 Món,L ( 54-60kg)",
      "Nguyên Set 3 Món,XL (61-65kg)",
      "Lẽ Áo Khoác Dạ,S (Dưới 46kg)",
      "Lẽ Áo Khoác Dạ,M (47-53kg)",
      "Lẽ Áo Khoác Dạ,L ( 54-60kg)",
      "Lẽ Áo Khoác Dạ,XL (61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Nguyên Set 3 Món,S (Dưới 46kg)",
        "sku": "G994NGUYENSETS",
        "price": 365000,
        "stock": 96
      },
      {
        "name": "Nguyên Set 3 Món,M (47-53kg)",
        "sku": "G994NGUYENSETM",
        "price": 365000,
        "stock": 89
      },
      {
        "name": "Nguyên Set 3 Món,L ( 54-60kg)",
        "sku": "G994NGUYENSETL",
        "price": 365000,
        "stock": 97
      },
      {
        "name": "Nguyên Set 3 Món,XL (61-65kg)",
        "sku": "G994NGUYENSETMXL",
        "price": 365000,
        "stock": 99
      },
      {
        "name": "Lẽ Áo Khoác Dạ,S (Dưới 46kg)",
        "sku": "G994AOKHOACDAS",
        "price": 240000,
        "stock": 0
      },
      {
        "name": "Lẽ Áo Khoác Dạ,M (47-53kg)",
        "sku": "G994AOKHOACDAM",
        "price": 240000,
        "stock": 0
      },
      {
        "name": "Lẽ Áo Khoác Dạ,L ( 54-60kg)",
        "sku": "G994AOKHOACDAL",
        "price": 240000,
        "stock": 0
      },
      {
        "name": "Lẽ Áo Khoác Dạ,XL (61-65kg)",
        "sku": "G994AOKHOACDAXL",
        "price": 240000,
        "stock": 0
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G925",
    "name": "GERMIE Váy Tay Ngắn Đính Nơ Eo - Hàng Thiết Kế Nhà Germie | Mã G925",
    "type": "Váy",
    "price": 320000,
    "stock": 3949,
    "images": [
      "assets/catalog-1e7f7be7eddc5cbc2dfc482d.jpg",
      "assets/catalog-bdd8309ae7f2a403da1d53f5.jpg",
      "assets/catalog-66625647f68e464dbd1be33e.jpg",
      "assets/catalog-d5932cb8c088d2948b99d878.jpg",
      "assets/catalog-c97e780c0c2fd20609fe21a1.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Váy Tay Ngắn Đính Nơ Eo - Hàng Thiết Kế Nhà Germie | Mã G925\n\n- Chất liệu: Ren Quảng Châu\n- Màu sắc: Màu be\n- Kiểu dáng: Áo Sơ mi + chân váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G925L",
        "price": 320000,
        "stock": 984
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G925XL",
        "price": 320000,
        "stock": 989
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G925S",
        "price": 320000,
        "stock": 987
      },
      {
        "name": "M (47-53kg)",
        "sku": "G925M",
        "price": 320000,
        "stock": 989
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G216",
    "name": "GERMIE Áo Cổ V Tay Dài Phối Ren - Hàng QCCC | Mã G216",
    "type": "Áo",
    "price": 210000,
    "stock": 132,
    "images": [
      "assets/catalog-8a7ebf9d50e4ecaa556efa82.jpg",
      "assets/catalog-6062c2ee1802d67a0e329e14.jpg",
      "assets/catalog-bca31359ec4d7595f4772c53.jpg",
      "assets/catalog-a539ae7e1017628b59487817.jpg",
      "assets/catalog-66f395305d3e05349db649db.jpg",
      "assets/catalog-10fa20a79daa6287616c0d19.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Áo Cổ V Tay Dài Phối Ren - Hàng QCCC | Mã G216\n\n- Chất liệu: Thô\n- Màu sắc: Trắng, Xám\n- Kiểu dáng: Áo Ren\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Màu Trắng,S (Dưới 47kg)",
      "Màu Trắng,M (48-54kg)",
      "Màu Trắng,L (55-60kg)",
      "Màu Trắng,XL(61-65kg)",
      "Màu Xám,S (Dưới 47kg)",
      "Màu Xám,M (48-54kg)",
      "Màu Xám,L (55-60kg)",
      "Màu Xám,XL(61-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Trắng,S (Dưới 47kg)",
        "sku": "G216TRANGS",
        "price": 210000,
        "stock": 0
      },
      {
        "name": "Màu Trắng,M (48-54kg)",
        "sku": "G216TRANGM",
        "price": 210000,
        "stock": 0
      },
      {
        "name": "Màu Trắng,L (55-60kg)",
        "sku": "G216TRANGL",
        "price": 210000,
        "stock": 0
      },
      {
        "name": "Màu Trắng,XL(61-65kg)",
        "sku": "G216TRANGXL",
        "price": 210000,
        "stock": 0
      },
      {
        "name": "Màu Xám,S (Dưới 47kg)",
        "sku": "G216XAMS",
        "price": 210000,
        "stock": 0
      },
      {
        "name": "Màu Xám,M (48-54kg)",
        "sku": "G216XAMM",
        "price": 210000,
        "stock": 45
      },
      {
        "name": "Màu Xám,L (55-60kg)",
        "sku": "G216XAML",
        "price": 210000,
        "stock": 41
      },
      {
        "name": "Màu Xám,XL(61-65kg)",
        "sku": "G216XAMXL",
        "price": 210000,
        "stock": 46
      }
    ],
    "sizeChartImage": "assets/catalog-7daee0e9985a2973d05e104f.jpg",
    "hidden": false
  },
  {
    "id": "G233",
    "name": "GERMIE Set Jump Thô Trắng Phối Ren Tay Bèo - G233",
    "type": "Set",
    "price": 320000,
    "stock": 5959,
    "images": [
      "assets/catalog-eae3ead2e6df81e248950fd8.jpg",
      "assets/catalog-5a0aeba4980a3d7e42781d89.jpg",
      "assets/catalog-b2ef37515a85ae62ceebd7ee.jpg",
      "assets/catalog-13facbd1a3daedf69b640f13.jpg",
      "assets/catalog-064b479b832051d46292455c.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Jump Thô Trắng Phối Ren Tay Bèo - G233\n\n- Chất liệu: Vai Thô Hàn\n\n- Màu sắc: Trắng\n\n- Kiểu dáng: Jump\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G233M",
        "price": 320000,
        "stock": 1979
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G233L",
        "price": 320000,
        "stock": 1987
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G233S",
        "price": 320000,
        "stock": 1993
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G541",
    "name": "GERMIE Áo Sơ Mi Tay Dài Có Nón - Hàng QCCC | Mã G541",
    "type": "Áo",
    "price": 199000,
    "stock": 3971,
    "images": [
      "assets/catalog-dfb9cef36fa75401107da063.jpg",
      "assets/catalog-05e0fa3057f9a340a1ad6dc7.jpg",
      "assets/catalog-295ddc3ad106bb4d2e1ee0c3.jpg",
      "assets/catalog-c2f5d04270bf38f022a0f11e.jpg",
      "assets/catalog-5b1884e7f894e5a75ab78541.jpg",
      "assets/catalog-4905ae6b93836c883547d3be.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Áo Sơ Mi Tay Dài Có Nón - Hàng QCCC | Mã G541\n\n- Chất liệu: Chất đũi lien\n- Màu sắc: Be\n- Kiểu dáng: Áo + Quần Đùi\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G541XL",
        "price": 199000,
        "stock": 994
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G541S",
        "price": 199000,
        "stock": 996
      },
      {
        "name": "M (47-53kg)",
        "sku": "G541M",
        "price": 199000,
        "stock": 989
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G541L",
        "price": 199000,
        "stock": 992
      }
    ],
    "sizeChartImage": "assets/catalog-7daee0e9985a2973d05e104f.jpg",
    "hidden": false
  },
  {
    "id": "G911",
    "name": "GERMIE Váy Dạ Dáng Xòe Cổ Ren Ngọc - Hàng Thiết Kế Nhà Germie | Mã: G911",
    "type": "Váy",
    "price": 290000,
    "stock": 334,
    "images": [
      "assets/catalog-f19b6208a8fe5617caddaaf9.jpg",
      "assets/catalog-5b762ea9fada822a85f7ff2b.jpg",
      "assets/catalog-d33b473cb836a0e2d93c638c.jpg",
      "assets/catalog-5652ec2f93480b74301c6d8e.jpg",
      "assets/catalog-8f249d4d602bd19f7c3104b0.jpg",
      "assets/catalog-7fd13ffafb967ee7a67a04e0.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Váy Dạ Dáng Xòe Cổ Ren Ngọc - Hàng Thiết Kế Nhà Germie | Mã: G911\n\n- Chất liệu: Dạ Kim Tuyến\n- Màu sắc: Màu đỏ, màu nude, Màu đen\n- Kiểu dáng: Váy\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Màu Đen,M (48-53kg)",
      "Màu Đen,XL (60-65kg)",
      "Màu Đỏ,S (Dưới 47kg)",
      "Màu Đen,S (Dưới 47kg)",
      "Màu Kem (Nude),L (54-59kg)",
      "Màu Kem (Nude),M (48-53kg)",
      "Màu Đỏ,M (48-53kg)",
      "Màu Đen,L (54-59kg)",
      "Màu Đỏ,L (54-59kg)",
      "Màu Kem (Nude),XL (60-65kg)",
      "Màu Đỏ,XL (60-65kg)",
      "Màu Kem (Nude),S (Dưới 47kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Đen,M (48-53kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "Màu Đen,XL (60-65kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "Màu Đỏ,S (Dưới 47kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "Màu Đen,S (Dưới 47kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "Màu Kem (Nude),L (54-59kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 84
      },
      {
        "name": "Màu Kem (Nude),M (48-53kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 74
      },
      {
        "name": "Màu Đỏ,M (48-53kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "Màu Đen,L (54-59kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "Màu Đỏ,L (54-59kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "Màu Kem (Nude),XL (60-65kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 88
      },
      {
        "name": "Màu Đỏ,XL (60-65kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "Màu Kem (Nude),S (Dưới 47kg)",
        "sku": "G911",
        "price": 290000,
        "stock": 88
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "GE-42054125636",
    "name": "GERMIE Đầm Cổ Polo Tay ngắn Xòe Phồng - Hàng QCCC",
    "type": "Váy",
    "price": 320000,
    "stock": 232,
    "images": [
      "assets/catalog-a46fd17522cd6df01dc5b334.jpg",
      "assets/catalog-3997b8f5c82943d633b2a86a.jpg",
      "assets/catalog-0a4743b1db6cec1e55508d0b.jpg",
      "assets/catalog-32be1b90f5491b88fdb49936.jpg",
      "assets/catalog-9b433e5e5f2bd300cd54165b.jpg",
      "assets/catalog-200602d7919cd426eba031e0.jpg",
      "assets/catalog-54b9e2a2792c74463896bc77.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Đầm Cổ Polo Tay ngắn Xòe Phồng - Hàng QCCC\n\n- Chất liệu: JThun Quảng Châu\n\n- Màu sắc: Đen, Trắng, Xam\n\n- Kiểu dáng: Đầm\n\n- Công dụng:  Đi chơi, Đi date, Coffe, Đi tiệc\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Màu Đen,L (55-60kg)",
      "Màu Trắng,XL (61-64kg)",
      "Màu Xám,M (48-54kg)",
      "Màu Xám,L (55-60kg)",
      "Màu Đen,M (48-54kg)",
      "Màu Đen,XL (61-64kg)",
      "Màu Đen,S (Dưới 47kg)",
      "Màu Trắng,M (48-54kg)",
      "Màu Xám,S (Dưới 47kg)",
      "Màu Trắng,S (Dưới 47kg)",
      "Màu Xám,XL (61-64kg)",
      "Màu Trắng,L (55-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Đen,L (55-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "Màu Trắng,XL (61-64kg)",
        "sku": "",
        "price": 320000,
        "stock": 30
      },
      {
        "name": "Màu Xám,M (48-54kg)",
        "sku": "",
        "price": 320000,
        "stock": 29
      },
      {
        "name": "Màu Xám,L (55-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 27
      },
      {
        "name": "Màu Đen,M (48-54kg)",
        "sku": "",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "Màu Đen,XL (61-64kg)",
        "sku": "",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "Màu Đen,S (Dưới 47kg)",
        "sku": "",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "Màu Trắng,M (48-54kg)",
        "sku": "",
        "price": 320000,
        "stock": 30
      },
      {
        "name": "Màu Xám,S (Dưới 47kg)",
        "sku": "",
        "price": 320000,
        "stock": 29
      },
      {
        "name": "Màu Trắng,S (Dưới 47kg)",
        "sku": "",
        "price": 320000,
        "stock": 29
      },
      {
        "name": "Màu Xám,XL (61-64kg)",
        "sku": "",
        "price": 320000,
        "stock": 28
      },
      {
        "name": "Màu Trắng,L (55-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 30
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G248",
    "name": "GERMIE Áo Sơ Mi Thiết Kế Tay Dài Dáng Rộng - Mã G248",
    "type": "Áo",
    "price": 230000,
    "stock": 57,
    "images": [
      "assets/catalog-7a7c10f951e9dca611005866.jpg",
      "assets/catalog-0c3a2ffef324ca5651aba1a5.jpg",
      "assets/catalog-0a6e8cfad34e66ca0eb36b93.jpg",
      "assets/catalog-07354e396ed18727b9cdf3e6.jpg",
      "assets/catalog-c6bd44a76493ad7f628221cc.jpg",
      "assets/catalog-338a52c222d2f59ef6cdf294.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Sơ Mi Thiết Kế Tay Dài Dáng Rộng - Mã G248\n\n- Chất liệu:Vải Thô Hàn\n\n- Màu sắc: Trắng\n\n- Kiểu dáng: Sơ Mi\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL(61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "G248M",
        "price": 230000,
        "stock": 4
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G248L",
        "price": 230000,
        "stock": 15
      },
      {
        "name": "XL(61-65kg)",
        "sku": "G248XL",
        "price": 230000,
        "stock": 17
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G248S",
        "price": 230000,
        "stock": 21
      }
    ],
    "sizeChartImage": "assets/catalog-7daee0e9985a2973d05e104f.jpg",
    "hidden": false
  },
  {
    "id": "G426",
    "name": "GERMIE Set Áo Cộc Tay Cổ Sen Phối Chân Váy - Hàng QCCC | Mã G426",
    "type": "Set",
    "price": 320000,
    "stock": 338,
    "images": [
      "assets/catalog-67cbd7ab21d5f8640093e5d0.jpg",
      "assets/catalog-c601df714d8073f00c0ef8cf.jpg",
      "assets/catalog-648d0aba7df657a4dea9848d.jpg",
      "assets/catalog-3d5e0be2cb8815bc2c4dd2d1.jpg",
      "assets/catalog-122da41f7ea66832d0a830e4.jpg",
      "assets/catalog-fe0544273fbd4d0ebf7f0e0d.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Cộc Tay Cổ Sen Phối Chân Váy - Hàng QCCC | Mã G426\n- Chất liệu: Quảng Châu\n\n- Màu sắc: Jean Mềm\n- Kiểu dáng: Áo + Quần Đùi\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G426L",
        "price": 320000,
        "stock": 81
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G426XL",
        "price": 320000,
        "stock": 81
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G426S",
        "price": 320000,
        "stock": 94
      },
      {
        "name": "M (47-53kg)",
        "sku": "G426M",
        "price": 320000,
        "stock": 82
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-41760423037",
    "name": "GERMIE Set Bò Lụa Lệch Vai Rúm Bèo + Quần Đùi - Hàng QCCC",
    "type": "Set",
    "price": 320000,
    "stock": 355,
    "images": [
      "assets/catalog-459364f83d51ee80843a1687.jpg",
      "assets/catalog-6e321ce2675d6bc918ffb61f.jpg",
      "assets/catalog-97a4ee3b6bb91cd5cff830f9.jpg",
      "assets/catalog-049c66460bd089ba1718c28f.jpg",
      "assets/catalog-47ac646a69871008e268b0ea.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Bò Lụa Lệch Vai Rúm Bèo + Quần Đùi - Hàng QCCC\n- Chất liệu: Quảng Châu\n\n- Màu sắc: xANH\n- Kiểu dáng: Áo + Quần Đùi\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 87
      },
      {
        "name": "XL (61-65kg)",
        "sku": "",
        "price": 320000,
        "stock": 83
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 96
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 89
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G852",
    "name": "GERMIE Set Áo Thun Gân + Chân Váy Maxi - Hàng Quảng Châu | Mã: G852",
    "type": "Set",
    "price": 290000,
    "stock": 200,
    "images": [
      "assets/catalog-670fe3a861cbd86a868aa14f.jpg",
      "assets/catalog-07a4784fb44346447ddff258.jpg",
      "assets/catalog-91c458f0fcd01e84e8a78597.jpg",
      "assets/catalog-71d3c6253df640eb7d16cc18.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "GERMIE Set Áo Thun Gân Sát Nách + Chân Váy Maxi Xanh | Hàng Quảng Châu Cao Cấp | Mã G852\nTHÔNG TIN SẢN PHẨM\n• Thương hiệu: Germie Clothing\n• Mã sản phẩm: G852\n• Chất liệu: Thun gân cao cấp mềm mại, co giãn nhẹ, thoáng mát và tôn dáng.\n• Màu sắc: Xanh\n• Kiểu dáng: Áo thun gân sát nách phối chân váy maxi dài nữ tính.\n• Phong cách: Năng động – Cá tính – Thanh lịch.\n• Phù hợp: Đi chơi, dạo phố, cà phê, du lịch, hẹn hò.\nĐIỂM NỔI BẬT\n✔ Chất thun gân mềm mại, co giãn tốt, mang lại cảm giác thoải mái khi mặc.\n✔ Thiết kế áo sát nách trẻ trung, tôn bờ vai và vóc dáng thanh thoát.\n✔ Chân váy maxi dài tạo hiệu ứng thướt tha, nữ tính nhưng vẫn hiện đại.\n✔ Dễ dàng phối cùng sandal, sneaker hoặc túi xách để hoàn thiện nhiều phong cách khác nhau.\n✔ Đường may chỉn chu, form dáng đẹp, phù hợp nhiều dáng người.\nHƯỚNG DẪN CHỌN SIZE\nSize S: Ngực 84 – Eo 68 – Mông 90 (cm)\nSize M: Ngực 88 – Eo 72 – Mông 94 (cm)\nSize L: Ngực 92 – Eo 76 – Mông 98 (cm)\nSize XL: Ngực 96 – Eo 80 – Mông 102 (cm)\n📌 Bảng size chỉ mang tính tham khảo. Quý khách vui lòng nhắn tin cho Germie để được tư vấn size phù hợp nhất.\nHƯỚNG DẪN BẢO QUẢN\n• Giặt tay hoặc giặt máy chế độ nhẹ.\n• Không sử dụng chất tẩy mạnh.\n• Phơi nơi thoáng mát, tránh ánh nắng gắt.\n• Ủi ở nhiệt độ thấp để giữ form và độ bền của vải.\nCAM KẾT TỪ GERMIE\n✓ Hình ảnh sản phẩm thực tế, mô tả đúng sản phẩm.\n✓ Hỗ trợ đổi trả đối với sản phẩm lỗi từ nhà sản xuất.\n✓ Đóng gói cẩn thận trước khi giao đến khách hàng.\nGERMIE – Design & Fashion\nMang đến những thiết kế thời trang hiện đại, tinh tế và giúp phái đẹp tự tin thể hiện phong cách riêng mỗi ngày.",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G852XL",
        "price": 290000,
        "stock": 100
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G852S",
        "price": 290000,
        "stock": 100
      },
      {
        "name": "M (47-53kg)",
        "sku": "G852M",
        "price": 290000,
        "stock": 0
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G852L",
        "price": 290000,
        "stock": 0
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "G215",
    "name": "GERMIE Set Áo Trễ Vai Ren Tay Bèo Phối Chân Váy Phồng Đính Hoa | Mã: G215",
    "type": "Áo",
    "price": 260000,
    "stock": 948,
    "images": [
      "assets/catalog-25d3784327729a0ed1668c84.jpg",
      "assets/catalog-1280033a99e588fc0c3af369.jpg",
      "assets/catalog-32f2e06333c940cdecc813a9.jpg",
      "assets/catalog-16c80bda6895f7d276aa6f08.jpg",
      "assets/catalog-fbaeec5cab92d30a3803d841.jpg",
      "assets/catalog-6a90f3d815f0826c7ff999e9.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Set Áo Trễ Vai Ren Tay Bèo Phối Chân Váy Phồng Đính Hoa | Mã: G215\n\n- Chất liệu: Thô\n- Màu sắc: Trắng, Đen\n- Kiểu dáng: Áo + Quần Đùi\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "Màu Be,L (55-60kg)",
      "Màu Trắng,L (55-60kg)",
      "Màu Be,M (48-54kg)",
      "Màu Trắng,S (Dưới 47kg)",
      "Màu Be,S (Dưới 47kg)",
      "Màu Đen,S (Dưới 47kg)",
      "Màu Be,XL(61-65kg)",
      "Màu Đen,XL(61-65kg)",
      "Màu Trắng,M (48-54kg)",
      "Màu Trắng,XL(61-65kg)",
      "Màu Đen,L (55-60kg)",
      "Màu Đen,M (48-54kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Be,L (55-60kg)",
        "sku": "",
        "price": 260000,
        "stock": 78
      },
      {
        "name": "Màu Trắng,L (55-60kg)",
        "sku": "G215TRANGL",
        "price": 260000,
        "stock": 80
      },
      {
        "name": "Màu Be,M (48-54kg)",
        "sku": "",
        "price": 260000,
        "stock": 79
      },
      {
        "name": "Màu Trắng,S (Dưới 47kg)",
        "sku": "G215TRANGS",
        "price": 260000,
        "stock": 79
      },
      {
        "name": "Màu Be,S (Dưới 47kg)",
        "sku": "",
        "price": 260000,
        "stock": 79
      },
      {
        "name": "Màu Đen,S (Dưới 47kg)",
        "sku": "G215DENS",
        "price": 260000,
        "stock": 79
      },
      {
        "name": "Màu Be,XL(61-65kg)",
        "sku": "",
        "price": 260000,
        "stock": 78
      },
      {
        "name": "Màu Đen,XL(61-65kg)",
        "sku": "G215DENXL",
        "price": 260000,
        "stock": 78
      },
      {
        "name": "Màu Trắng,M (48-54kg)",
        "sku": "G215TRANGM",
        "price": 260000,
        "stock": 80
      },
      {
        "name": "Màu Trắng,XL(61-65kg)",
        "sku": "G215TRANGXL",
        "price": 260000,
        "stock": 80
      },
      {
        "name": "Màu Đen,L (55-60kg)",
        "sku": "G215DENL",
        "price": 260000,
        "stock": 80
      },
      {
        "name": "Màu Đen,M (48-54kg)",
        "sku": "G215DENM",
        "price": 260000,
        "stock": 78
      }
    ],
    "sizeChartImage": "assets/catalog-7daee0e9985a2973d05e104f.jpg",
    "hidden": false
  },
  {
    "id": "GE-41453866460",
    "name": "GERMIE Set Jumpsuite Jean Mềm Tay Ngắn - Hàng QCCC",
    "type": "Set",
    "price": 350000,
    "stock": 90,
    "images": [
      "assets/catalog-3ba252dc155a097b89f6230b.jpg",
      "assets/catalog-98b44300c653ba495596eab8.jpg",
      "assets/catalog-0da817ae6053531252afb105.jpg",
      "assets/catalog-93fd90b50aefc9fb5107339a.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Jumpsuite Jean Mềm Tay Ngắn - Hàng QCCC\n\n- Chất liệu: Jean Denin Quảng Châu\n\n- Màu sắc: Xanh Jean\n\n- Kiểu dáng: Áo + Quần\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 350000,
        "stock": 30
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 350000,
        "stock": 30
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 350000,
        "stock": 30
      }
    ],
    "sizeChartImage": "assets/catalog-7daee0e9985a2973d05e104f.jpg",
    "hidden": false
  },
  {
    "id": "G615",
    "name": "GERMIE Set Áo Đũi Cổ V Bèo Tầng Kèm Quần Ngắn - Hàng QCCC | Mã G615",
    "type": "Áo",
    "price": 320000,
    "stock": 111,
    "images": [
      "assets/catalog-51c683eaf874bd5345cc174e.jpg",
      "assets/catalog-8ea0135696cba4ac10c82b9e.jpg",
      "assets/catalog-8b721a7bc55eb296c9dacaa9.jpg",
      "assets/catalog-2d70969f1c9a42efc0cbe3f0.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Tay Ngắn Cổ V Bèo Tầng Kèm Quần Đùi - Hàng QCCC\n\n- Chất liệu: Đũi Quảng Châu\n\n- Màu sắc: Trắng\n\n- Kiểu dáng: Áo + Quần Ngắn\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL(61-65kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 29
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 28
      },
      {
        "name": "XL(61-65kg)",
        "sku": "",
        "price": 320000,
        "stock": 26
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 28
      }
    ],
    "sizeChartImage": "assets/catalog-7daee0e9985a2973d05e104f.jpg",
    "hidden": false
  },
  {
    "id": "G552",
    "name": "GERMIE Set Áo Thun Form Rộng + Quần Short Chấm Bi - Hàng Thiết Kế Nhà Germie| Mã: G552",
    "type": "Set",
    "price": 255000,
    "stock": 393,
    "images": [
      "assets/catalog-c65604d502e582f2570d33bd.jpg",
      "assets/catalog-51d53195ef0050313ebe2076.jpg",
      "assets/catalog-af7dd723ad07cca1c6c8636c.jpg",
      "assets/catalog-9c12da4b6b04ee97ab760d55.jpg",
      "assets/catalog-d3cb62bee7befa3acb919b98.jpg",
      "assets/catalog-366eb85a594bd4fbdbe440ba.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "GERMIE Set Áo Thun Trắng + Quần Short Chấm Bi - Hàng QCCC Cao Cấp\nTHÔNG TIN SẢN PHẨM\nThương hiệu: Germie Clothing\nChất liệu: Cotton QCCC cao cấp, mềm mại, thoáng mát, thấm hút mồ hôi tốt.\nMàu sắc: Trắng.\nKiểu dáng: Set gồm áo thun form rộng phối quần short chấm bi cạp chun.\nPhong cách: Năng động – Trẻ trung – Hàn Quốc – Casual.\nPhù hợp: Đi chơi, cà phê, du lịch, dạo phố, mặc hằng ngày.\nĐIỂM NỔI BẬT\n✔ Set đồ trẻ trung với áo thun trắng basic kết hợp quần short chấm bi nổi bật, dễ mặc và không bao giờ lỗi mốt.\n✔ Áo form rộng giúp che khuyết điểm, tạo cảm giác thoải mái khi vận động.\n✔ Quần short cạp chun co giãn, mặc dễ chịu, tôn đôi chân thon gọn.\n✔ Chất liệu cotton cao cấp mềm mại, thoáng khí, phù hợp mặc cả ngày.\n✔ Dễ phối cùng sneaker, sandal, dép hoặc túi xách để tạo nhiều phong cách khác nhau.\n✔ Thích hợp cho những ngày dạo phố, du lịch, cà phê hoặc mặc ở nhà vẫn xinh.\nHƯỚNG DẪN CHỌN SIZE\nSize S: Ngực 84 – Eo 68 – Mông 90 (cm)\nSize M: Ngực 88 – Eo 72 – Mông 94 (cm)\nSize L: Ngực 92 – Eo 76 – Mông 98 (cm)\nSize XL: Ngực 96 – Eo 80 – Mông 102 (cm)\n📌 Bảng size chỉ mang tính tham khảo. Quý khách vui lòng nhắn tin để Germie tư vấn size phù hợp nhất.\nHƯỚNG DẪN BẢO QUẢN\nGiặt tay hoặc giặt máy ở chế độ nhẹ.\nKhông sử dụng chất tẩy mạnh.\nPhơi nơi thoáng mát, tránh ánh nắng trực tiếp.\nỦi ở nhiệt độ thấp để giữ form và màu sắc sản phẩm.\nCAM KẾT TỪ GERMIE\n✓ Sản phẩm đúng mô tả, hình ảnh chụp thực tế.\n✓ Hỗ trợ đổi trả nếu sản phẩm có lỗi từ nhà sản xuất.\n✓ Kiểm tra kỹ sản phẩm trước khi đóng gói và giao đến khách hàng.\nGERMIE – DESIGN & FASHION\nGermie mang đến những thiết kế thời trang nữ hiện đại, trẻ trung và dễ ứng dụng. Mỗi sản phẩm được chăm chút từ chất liệu đến đường may, giúp bạn luôn tự tin, thoải mái và nổi bật trong mọi hoạt động.\nTừ khóa SEO: set áo thun quần short nữ, set đồ nữ mặc hè, set đồ đi chơi nữ, set áo thun trắng nữ, quần short chấm bi nữ, set đồ Hàn Quốc, đồ bộ nữ cao cấp, thời trang nữ Germie.",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G552XL",
        "price": 255000,
        "stock": 100
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G552S",
        "price": 255000,
        "stock": 99
      },
      {
        "name": "M (47-53kg)",
        "sku": "G552M",
        "price": 255000,
        "stock": 97
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G552L",
        "price": 255000,
        "stock": 97
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "GE-40802294835",
    "name": "GERMIE Set Áo Tay Ngắn Cổ V Bèo Tầng Kèm Quần Ống Xuông - Hàng QCCC",
    "type": "Set",
    "price": 255000,
    "stock": 85,
    "images": [
      "assets/catalog-184f4b7005f1c257dd0f6928.jpg",
      "assets/catalog-e1203a128c8764208ed176e4.jpg",
      "assets/catalog-ec59b3c07ae1de924c19e2a3.jpg",
      "assets/catalog-68aa734b761ba3e0ddea1d31.jpg",
      "assets/catalog-c68f5177ca9fd1c6aa9590ea.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Tay Ngắn Cổ V Bèo Tầng Kèm Quần Ống Xuông - Hàng QCCC\n\n- Chất liệu: Đũi Quảng Châu\n\n- Màu sắc: Trắng\n\n- Kiểu dáng: Áo + Quần Xuông\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "213L",
        "price": 320000,
        "stock": 10
      },
      {
        "name": "XL (61-65kg)",
        "sku": "",
        "price": 255000,
        "stock": 29
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "213S",
        "price": 320000,
        "stock": 33
      },
      {
        "name": "M (47-53kg)",
        "sku": "213M",
        "price": 320000,
        "stock": 13
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G616",
    "name": "Set Áo Sát Nách Cổ V Phối Quần Ống Xuông - Hàng QCCC | Mã G616",
    "type": "Set",
    "price": 260000,
    "stock": 145,
    "images": [
      "assets/catalog-c4c63b3488d60c7358bf2f95.jpg",
      "assets/catalog-3f5aed3721459207d895811e.jpg",
      "assets/catalog-a64186178899c6ba4f50d665.jpg",
      "assets/catalog-0d80376c8f459f77e6ff3263.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : Set Áo Sát Nách Cổ V Phối Quần Ống Xuông - Hàng QCCC | Mã G616\n\n- Chất liệu: Áo QC, Quần Chéo Hàn\n\n- Màu sắc: Trắng, Đen\n\n- Kiểu dáng: Áo + Quần\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 260000,
        "stock": 50
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 260000,
        "stock": 48
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 260000,
        "stock": 47
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G447",
    "name": "GERMIE Váy Chấm Bi Cổ Tròn Tay Bồng Xòe Tầng - Hàng QCCC | Mã G447",
    "type": "Váy",
    "price": 280000,
    "stock": 167,
    "images": [
      "assets/catalog-265a5e6dd32ebeb0a7289954.jpg",
      "assets/catalog-72b18bb31fce08927643e4e0.jpg",
      "assets/catalog-23e8a8d8e102d874a7c9842e.jpg",
      "assets/catalog-ff5c446ff56e44bd7a24c923.jpg",
      "assets/catalog-7c3fe730006338a091fcd7d6.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Váy Chấm Bi Cổ Tròn Tay Bồng Xòe Tầng - Hàng QCCC | Mã G447\n\n- Chất liệu: Chất thô hàn\n- Màu sắc: Be chấm bi\n- Kiểu dáng: Đầm\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (61-65kg)",
        "sku": "G447XL",
        "price": 280000,
        "stock": 39
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G447S",
        "price": 280000,
        "stock": 40
      },
      {
        "name": "M (47-53kg)",
        "sku": "G447M",
        "price": 280000,
        "stock": 44
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "G447L",
        "price": 280000,
        "stock": 44
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-40651727880",
    "name": "GERMIE Áo Babydoll Tay Bồng - Hàng Quảng Châu",
    "type": "Set",
    "price": 250000,
    "stock": 14,
    "images": [
      "assets/catalog-0833529f5f66b6354243c602.jpg",
      "assets/catalog-3926d704e75fb756cbe812eb.jpg",
      "assets/catalog-3241ba47f4ce34b19f668a03.jpg",
      "assets/catalog-cfeb1ab98dadccb9a8231a0a.jpg",
      "assets/catalog-5cce2aeb52650021ab8a6985.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Babydoll Tay Bồng - Hàng Quảng Châu\n\n- Chất liệu: Tơ Quảng Châu\n\n- Màu sắc: Nude\n\n- Kiểu dáng: Áo Kiểu\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU SHI SHANG\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 250000,
        "stock": 2
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 250000,
        "stock": 8
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 250000,
        "stock": 4
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-40450351981",
    "name": "GERMIE Set Áo Sơ Mi Xanh Tay Dài Dây Thắt - Hàng Quảng Châu",
    "type": "Set",
    "price": 320000,
    "stock": 5,
    "images": [
      "assets/catalog-cc6ff3e396992bacd30e8902.jpg",
      "assets/catalog-67efd7af46a859637c144140.jpg",
      "assets/catalog-54d6e587c351bacc9740cf4c.jpg",
      "assets/catalog-1bfd1771d4a0c29f0a2b85dc.jpg",
      "assets/catalog-cbc8ffda1c09ca9e8df090fc.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Sơ Mi Xanh Tay Dài Dây Thắt - Hàng Quảng Châu\n\n- Chất liệu: Áo đũi, quần chéo hàn\n\n- Màu sắc: Xanh đậm\n\n- Kiểu dáng: Áo + Quần Xuông\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 5
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G202",
    "name": "GERMIE Set Áo + Quần Short Cộc Gió Thêu Chữ - Hàng  Quảng Châu | Mã G202",
    "type": "Set",
    "price": 320000,
    "stock": 52,
    "images": [
      "assets/catalog-bf28013f4c45247c647de7af.jpg",
      "assets/catalog-7ceb59647779385dcff79f39.jpg",
      "assets/catalog-963ae8633748128b81365608.jpg",
      "assets/catalog-0de93aa168dd4611f92d581f.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo + Quần Short Cộc Gió Thêu Chữ - Hàng  Quảng Châu | Mã G202\n\n- Chất liệu:Vải Thô Hàn\n\n- Màu sắc: Trắng\n\n- Kiểu dáng: Sơ Mi\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 6
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 46
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G231",
    "name": "GERMIE Set Sơ Mi Đũi Tay Dài Phối Quần Đùi - Hàng Quảng Châu | Mã G231",
    "type": "Set",
    "price": 320000,
    "stock": 90,
    "images": [
      "assets/catalog-cde9121e654d7da98ca4aa92.jpg",
      "assets/catalog-42d0c96be51ffb0edcabfe22.jpg",
      "assets/catalog-fd4e81ec393af40c475ff2de.jpg",
      "assets/catalog-5ad306883cf1e4dd94d5b329.jpg",
      "assets/catalog-c489c636ca840af375e6e60c.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Sơ Mi Đũi Tay Dài Phối Quần Đùi - Hàng Quảng Châu | Mã G231\n\n- Chất liệu: Đũi Quảng Châu\n\n- Màu sắc: Trắng\n\n- Kiểu dáng: Áo + Quần\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G231L",
        "price": 320000,
        "stock": 39
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G231S",
        "price": 320000,
        "stock": 40
      },
      {
        "name": "M (47-53kg)",
        "sku": "G231M",
        "price": 320000,
        "stock": 11
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "22193",
    "name": "GERMIE Set Áo Thun Phối Quần Xuông Smile Icon - 22193",
    "type": "Set",
    "price": 290000,
    "stock": 2981,
    "images": [
      "assets/catalog-288ad9491c3e920500e9c017.jpg",
      "assets/catalog-0683cbcec033a75ff1508d61.jpg",
      "assets/catalog-853a8a7d3217e608a7380686.jpg",
      "assets/catalog-2136249c77282e828a388b2b.jpg",
      "assets/catalog-4331f83561c6ba29301ad025.jpg",
      "assets/catalog-5df5d67de68057753b833ccd.jpg",
      "assets/catalog-3fc838d70f0152ed80fc1825.jpg",
      "assets/catalog-670a0bb3ab16183b780460c3.jpg",
      "assets/catalog-bebc071a0813e37ea93bf1c7.jpg",
      "assets/catalog-a7d064771460cf791489b297.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Thun Phối Quần Xuông Smile Icon - 22193\n\n- Chất liệu:Áo Thun Cotton Co dãn, Quần Chéo Hàn\n\n- Màu sắc: Trắng, Quần xanh nhạt\n\n- Kiểu dáng: Áo Thun kèm quần xuông\n\n- Công dụng:  Đi chơi, đi date, coffe\n\n - Style: Dễ thưn, cute\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU SHI SHANG\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 290000,
        "stock": 991
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 290000,
        "stock": 996
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 290000,
        "stock": 994
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-29770690739",
    "name": "Set Áo Tay Dài Cổ Kéo Phối Chân Váy Xếp Ly - Hàng Quảng Châu",
    "type": "Set",
    "price": 320000,
    "stock": 2968,
    "images": [
      "assets/catalog-d591b0d41c5dda4ac2d6922b.jpg",
      "assets/catalog-07278b65da467a32ec33f9d3.jpg",
      "assets/catalog-e8ddd3e5aac9469fca5632c8.jpg",
      "assets/catalog-8bf968bce6c9d4fcda65446b.jpg"
    ],
    "fabric": "Mô tả sản phẩm: Set Áo Tay Dài Cổ Kéo Phối Chân Váy Xếp Ly - Hàng Quảng Châu\n\nSet áo tay dài cổ kéo phối chân váy xếp ly là lựa chọn hoàn hảo cho những ngày thu đông, mang đến sự kết hợp hài hòa giữa sự thanh lịch và phong cách năng động. Bộ trang phục này được sản xuất từ chất liệu vải cao cấp, mềm mại và thoáng mát, giúp bạn cảm thấy thoải mái trong suốt cả ngày dài.\n\nChi tiết sản phẩm:\n\nÁo tay dài: Áo được thiết kế với tay dài vừa phải, cổ áo kéo cao giúp giữ ấm cơ thể. Kiểu dáng đơn giản nhưng tinh tế, dễ dàng kết hợp với nhiều phụ kiện khác nhau. Đặc biệt, phần cổ áo có thể tùy chỉnh độ ôm, tạo cảm giác dễ chịu mà vẫn đảm bảo tính thời trang.\nChân váy xếp ly: Chân váy dài với phần xếp ly tinh tế, tạo độ bồng bềnh nhẹ nhàng, mang lại vẻ nữ tính, duyên dáng cho người mặc. Chân váy có thể kết hợp với áo kiểu hoặc áo phông để thay đổi phong cách tùy theo sở thích.\nChất liệu: Chất vải cao cấp, bền đẹp, không nhăn, dễ giặt và mau khô. Dù trong mùa đông lạnh giá hay mùa thu dịu mát, set đồ này vẫn giữ được sự thoải mái và dễ chịu.\nPhong cách: Set Áo Tay Dài Cổ Kéo Phối Chân Váy Xếp Ly mang đến phong cách thời trang hiện đại, phù hợp cho cả những buổi hẹn hò, đi làm, hay đi chơi cuối tuần. Với sự kết hợp giữa sự kín đáo và thanh lịch của áo tay dài và sự nữ tính, nhẹ nhàng của chân váy xếp ly, bộ đồ này chắc chắn sẽ là món đồ không thể thiếu trong tủ đồ của phái đẹp.\n\nLý do nên chọn:\n\nThiết kế sang trọng, dễ mặc, dễ phối đồ.\nChất liệu vải cao cấp, dễ chăm sóc.\nPhù hợp cho nhiều hoàn cảnh và dịp khác nhau.\nThích hợp với nhiều dáng người.\nHàng Quảng Châu – Chất lượng đảm bảo, giá cả phải chăng, mang đến sự lựa chọn tuyệt vời cho các tín đồ yêu thích thời trang.",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 996
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 984
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 988
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "GE-29736438535",
    "name": "Set Áo Sơ Mi Kèm Quần Ống Xuông - Hàng Quảng Châu",
    "type": "Set",
    "price": 320000,
    "stock": 2977,
    "images": [
      "assets/catalog-e5213234459cf6788dcd792a.jpg",
      "assets/catalog-f2b5b05b05fcfb38f446e8e1.jpg",
      "assets/catalog-04fd6ab3d1a9893190a5fa22.jpg",
      "assets/catalog-a2ce720b13ba116504e3c940.jpg",
      "assets/catalog-906f714bdc3338cceeaeb51d.jpg"
    ],
    "fabric": "GERMIE CLOTHING Set Áo Sơ Mi Kèm Quần Ống Xuông - Hàng Quảng Châu\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)",
      "XL(61-66kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 976
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 958
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 958
      },
      {
        "name": "XL(61-66kg)",
        "sku": "",
        "price": 320000,
        "stock": 85
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-29466291045",
    "name": "Set Áo Sơ Mi BBR Phối Quần Đùi - Hàng Quảng Châu",
    "type": "Set",
    "price": 299000,
    "stock": 2986,
    "images": [
      "assets/catalog-e34b9ea186208c2bc2b8df18.jpg",
      "assets/catalog-e5c833db989ef76f8e2b234e.jpg",
      "assets/catalog-da46454a1701c47e02aa69dc.jpg",
      "assets/catalog-44b0ef56c2e09f799ed0eb68.jpg",
      "assets/catalog-d3c7a9fdbd8f1403c827d7b7.jpg"
    ],
    "fabric": "**Mô Tả Sản Phẩm: Set Áo Sơ Mi BBR Phối Quần Đùi - Hàng Quảng Châu**\n\nKhám phá phong cách trẻ trung và năng động với set áo sơ mi BBR phối quần đùi, sản phẩm cao cấp nhập khẩu từ Quảng Châu. Set đồ này không chỉ mang đến sự thoải mái mà còn tôn lên vẻ đẹp thời trang cho mọi dịp.\n\n### **Chi tiết sản phẩm:**\n- **Chất liệu:** Vải mềm mại, thoáng mát, dễ chịu khi mặc.\n- **Thiết kế:** Áo sơ mi với họa tiết BBR đặc trưng, kết hợp hoàn hảo với quần đùi năng động. Thiết kế hiện đại giúp tôn dáng và dễ dàng phối cùng các phụ kiện khác.\n- **Màu sắc:** Đa dạng màu sắc, phù hợp với sở thích và phong cách cá nhân.\n- **Kích cỡ:** Có nhiều kích cỡ để phù hợp với mọi dáng người.\n\n### **Điểm nổi bật:**\n- **Phong cách trẻ trung:** Thích hợp cho những buổi đi chơi, dã ngoại hay hẹn hò.\n- **Dễ dàng phối đồ:** Có thể kết hợp với giày sneaker hoặc sandal để tạo nên bộ trang phục hoàn hảo.\n- **Chất lượng đảm bảo:** Sản phẩm được sản xuất theo tiêu chuẩn cao, bền bỉ và thời trang.\n\n### **Hướng dẫn bảo quản:**\n- Giặt tay hoặc giặt máy ở chế độ nhẹ.\n- Nên phơi trong bóng râm để tránh phai màu.\n\nThể hiện cá tính của bạn với set áo sơ mi BBR phối quần đùi – lựa chọn tuyệt vời cho mùa hè này!",
    "sizes": [
      "S (Dưới 47kg)",
      "M (58-54kg)",
      "L (55-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 47kg)",
        "sku": "",
        "price": 299000,
        "stock": 992
      },
      {
        "name": "M (58-54kg)",
        "sku": "",
        "price": 299000,
        "stock": 998
      },
      {
        "name": "L (55-60kg)",
        "sku": "",
        "price": 299000,
        "stock": 996
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-29334952876",
    "name": "GERMIE Set Áo Tay Phồng Ren Hoa Kèm Quần Đùi - Hàng Quảng Châu",
    "type": "Set",
    "price": 350000,
    "stock": 5994,
    "images": [
      "assets/catalog-c56ea5a27e4471e396b217db.jpg",
      "assets/catalog-d5c31af9b7f1840d6d9e9a55.jpg",
      "assets/catalog-e5234d9a6e56c062210c70d3.jpg",
      "assets/catalog-621b9d48026236b07ac373f6.jpg",
      "assets/catalog-64f44427c1321fe27fe53550.jpg",
      "assets/catalog-6582a8ee2dace64f0e261cfa.jpg"
    ],
    "fabric": "GERMIE CLOTHING Set Áo Tay Phồng Ren Hoa Kèm Quần Đùi - Hàng Quảng Châu\n\n- Chất Ren Quảng châu, lên form đẹp, hàng loại 1\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "L ( 54-60kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 350000,
        "stock": 1998
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 350000,
        "stock": 1999
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 350000,
        "stock": 1997
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-28435024202",
    "name": "GERMIE Set Kaki Tay Ngắn Cổ Tròn + Quần Đùi - Hàng Quảng Châu",
    "type": "Set",
    "price": 320000,
    "stock": 2992,
    "images": [
      "assets/catalog-afd413a3b0f22dd41accd93b.jpg",
      "assets/catalog-4639bf2d27d98f6bc1483b10.jpg",
      "assets/catalog-b9e81d0d50973a6a1ac3ed4c.jpg",
      "assets/catalog-938686ab01dcd17d8d7cd3b3.jpg",
      "assets/catalog-797b37e88f4f74bab8d6bff6.jpg",
      "assets/catalog-d3721a050962b10de30a18ff.jpg",
      "assets/catalog-28bd72b1d6860ee7f3edf2d5.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Kaki Tay Ngắn Cổ Tròn + Quần Đùi - Hàng Quảng Châu\n\n- Chất liệu: Kaki\n\n- Màu sắc: Nâu\n\n- Kiểu dáng: Áo cổ tròn + Quần ngắn\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 998
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 998
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 996
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-27586438562",
    "name": "Set Áo Sơ Mi Đũi Nơ Kèm Chân Váy Dáng Dài - Hàng Quảng Châu",
    "type": "Set",
    "price": 320000,
    "stock": 2919,
    "images": [
      "assets/catalog-cf980110edd89434266e7c09.jpg",
      "assets/catalog-496971d09bc5ccb640d5d09c.jpg",
      "assets/catalog-5c03f7bb3aebceb2cd61c6f9.jpg",
      "assets/catalog-ac22290d097b4b09edbc3199.jpg",
      "assets/catalog-57de48f617f6a7b3149cc917.jpg",
      "assets/catalog-661d567f0653b149f2f8c386.jpg",
      "assets/catalog-832d18b444abd52d70e2fc19.jpg",
      "assets/catalog-5553d82e22401271c96abb5b.jpg",
      "assets/catalog-9cecddbd46cd3aae7dbec478.jpg"
    ],
    "fabric": "GERMIE CLOTHING Set Áo Sơ Mi Đũi Nơ Kèm Chân Váy Dáng Dài - Hàng Quảng Châu\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "L ( 54-60kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 980
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 971
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 968
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-27430956921",
    "name": "GERMIE Set Áo Ren Tiểu Thư Tay Dài Cổ Nơ Thắt Kèm Quần Tafta Khóa Kéo - Hàng Quảng Châu",
    "type": "Set",
    "price": 320000,
    "stock": 2978,
    "images": [
      "assets/catalog-396c4c0e0dd76795d3eaa061.jpg",
      "assets/catalog-a48a68a03a98f2fa0d2e48db.jpg",
      "assets/catalog-e95b625b5d8c5f9c2745efaa.jpg",
      "assets/catalog-657c306e261f42ff1038ff7c.jpg",
      "assets/catalog-7491e97c4a48dc1d3d1dc456.jpg",
      "assets/catalog-e7351d2ae2d3674d7bb866f9.jpg",
      "assets/catalog-457fe67dd47ee19d1c23be7e.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Ren Tiểu Thư Tay Dài Cổ Nơ Thắt Kèm Quần Tafta Khóa Kéo - Hàng Quảng Châu\n\n- Chất liệu: Tơ đính phụ kiện\n\n- Màu sắc: Nude\n\n- Kiểu dáng:Áo  + Chân váy\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "S (Dưới 46kg)",
      "M (47-53kg)",
      "L ( 54-60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 46kg)",
        "sku": "1732187815606127548",
        "price": 320000,
        "stock": 997
      },
      {
        "name": "M (47-53kg)",
        "sku": "1732187815606193084",
        "price": 320000,
        "stock": 990
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "1732187815606258620",
        "price": 320000,
        "stock": 991
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-27333849485",
    "name": "GERMIE Set Áo 2 Dây + Quần Dài - Hàng QCCC | Màu Hồng & Trắng | Mã G431",
    "type": "Set",
    "price": 280000,
    "stock": 3125,
    "images": [
      "assets/catalog-e5bfe34d81f03109f0950c08.jpg",
      "assets/catalog-51ddd43f78b4fd00bde837ba.jpg",
      "assets/catalog-2a6175b7c951b8ad315f3516.jpg",
      "assets/catalog-8aef5f2f1d048cbe5883700b.jpg",
      "assets/catalog-9208992d93e5d05ead2cd55c.jpg",
      "assets/catalog-c0148e33abfef047924b7e2b.jpg"
    ],
    "fabric": "GERMIE CLOTHING Set Áo Ren Tiểu Thư Tay Dài Cổ Nơ Thắt Kèm Quần Tafta Khóa Kéo - Hàng Quảng Châu\n- Chất Ren tơ Quảng châu, lên form đẹp, hàng loại 1\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "Màu Hồng,L ( 54-60kg)",
      "Màu Trắng,S (Dưới 46kg)",
      "Màu Trắng,M (47-53kg)",
      "Màu Trắng,L ( 54-60kg)",
      "Màu Hồng,S (Dưới 46kg)",
      "Màu Hồng,M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Hồng,L ( 54-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 44
      },
      {
        "name": "Màu Trắng,S (Dưới 46kg)",
        "sku": "",
        "price": 280000,
        "stock": 998
      },
      {
        "name": "Màu Trắng,M (47-53kg)",
        "sku": "",
        "price": 280000,
        "stock": 997
      },
      {
        "name": "Màu Trắng,L ( 54-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 993
      },
      {
        "name": "Màu Hồng,S (Dưới 46kg)",
        "sku": "",
        "price": 280000,
        "stock": 48
      },
      {
        "name": "Màu Hồng,M (47-53kg)",
        "sku": "",
        "price": 280000,
        "stock": 45
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-27107150843",
    "name": "Set Áo Lưới Phối Chân Váy kaki - Hàng Quảng Châu Cao Cấp",
    "type": "Set",
    "price": 280000,
    "stock": 5999,
    "images": [
      "assets/catalog-1f6057f132604bfa96eaf7b9.jpg",
      "assets/catalog-6388456343f566d73f3fbc46.jpg",
      "assets/catalog-48a9f08b79eea4ec646512b1.jpg",
      "assets/catalog-5149d901fcf39660af1d9c5f.jpg"
    ],
    "fabric": "Mô Tả Sản Phẩm: Set Áo Lưới Phối Chân Váy Kaki - Hàng Quảng Châu Cao Cấp\n\nThiết kế tinh tế và hiện đại\n\nSet Áo Lưới Phối Chân Váy Kaki là sự kết hợp hoàn hảo giữa áo lưới và chân váy kaki, mang lại phong cách thời trang thanh lịch và năng động. Áo lưới với chất liệu mềm mại, thoáng mát, giúp người mặc cảm thấy thoải mái suốt cả ngày dài. Điểm nhấn của áo là các họa tiết lưới tinh tế, tạo nên vẻ quyến rũ nhưng không kém phần sang trọng.\n\nChất liệu cao cấp\n\nChân váy kaki được làm từ vải kaki chất lượng cao, dày dặn nhưng vẫn đảm bảo độ thoáng mát và thoải mái. Vải kaki không chỉ bền bỉ, khó nhăn mà còn dễ dàng giặt sạch, giúp bạn tiết kiệm thời gian và công sức trong việc bảo quản sản phẩm.\n\nPhù hợp nhiều hoàn cảnh\n\nSet Áo Lưới Phối Chân Váy Kaki có thể dễ dàng phối hợp với nhiều phụ kiện và trang phục khác, từ giày cao gót đến giày thể thao, từ túi xách thời trang đến ba lô năng động. Bạn có thể diện set đồ này khi đi làm, đi chơi, hay thậm chí là trong những buổi tiệc nhẹ.\n\nKích thước đa dạng\n\nSản phẩm có nhiều size khác nhau, phù hợp với nhiều dáng người. Đường may tỉ mỉ, form dáng chuẩn, giúp tôn lên vóc dáng người mặc, đồng thời mang lại cảm giác tự tin và phong cách riêng biệt.\n\nSản phẩm cao cấp từ Quảng Châu\n\nSet Áo Lưới Phối Chân Váy Kaki là hàng Quảng Châu cao cấp, cam kết chất lượng vượt trội, mang lại sự hài lòng cho khách hàng. Với sự chăm chút từng chi tiết, sản phẩm không chỉ đẹp mắt mà còn đảm bảo độ bền cao, xứng đáng là lựa chọn hàng đầu trong tủ đồ của bạn.\n\nLợi ích\n\nThời trang và sành điệu: Thiết kế hiện đại, hợp xu hướng.\nThoải mái: Chất liệu mềm mại, thoáng mát, thích hợp cho cả ngày dài.\nĐa năng: Dễ dàng phối hợp với nhiều loại trang phục và phụ kiện.\nChất lượng cao: Hàng Quảng Châu, cam kết bền bỉ và đẹp mắt.",
    "sizes": [
      "L (55-60kg)",
      "S (Dưới 47kg)",
      "M (58-54kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 2000
      },
      {
        "name": "S (Dưới 47kg)",
        "sku": "",
        "price": 280000,
        "stock": 1999
      },
      {
        "name": "M (58-54kg)",
        "sku": "",
        "price": 280000,
        "stock": 2000
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-26485272341",
    "name": "Váy Tay Phồng Cổ Tim Tơ Quảng Châu",
    "type": "Váy",
    "price": 320000,
    "stock": 7994,
    "images": [
      "assets/catalog-7eaebf8b3b7334ab3c93262c.jpg",
      "assets/catalog-87f025919fec012d29d7ebb0.jpg",
      "assets/catalog-eca091735013217c26a1f34d.jpg",
      "assets/catalog-cc6f6b521bcdc7d581b17bf3.jpg",
      "assets/catalog-8e5843027c07f57a5bd78d5c.jpg"
    ],
    "fabric": "- Chất Tơ Poly Quảng châu, lên form đẹp, hàng loại 1\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "Màu Hồng,S (Dưới 49kg)",
      "Màu Hồng,M (50-55kg)",
      "Màu Hồng,L (55-60kg)",
      "Màu Hồng,XL (60-65kg)",
      "Màu Xanh,S (Dưới 49kg)",
      "Màu Xanh,M (50-55kg)",
      "Màu Xanh,L (55-60kg)",
      "Màu Xanh,XL (60-65kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Hồng,S (Dưới 49kg)",
        "sku": "",
        "price": 320000,
        "stock": 999
      },
      {
        "name": "Màu Hồng,M (50-55kg)",
        "sku": "",
        "price": 320000,
        "stock": 1000
      },
      {
        "name": "Màu Hồng,L (55-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 999
      },
      {
        "name": "Màu Hồng,XL (60-65kg)",
        "sku": "",
        "price": 320000,
        "stock": 1000
      },
      {
        "name": "Màu Xanh,S (Dưới 49kg)",
        "sku": "",
        "price": 320000,
        "stock": 998
      },
      {
        "name": "Màu Xanh,M (50-55kg)",
        "sku": "",
        "price": 320000,
        "stock": 999
      },
      {
        "name": "Màu Xanh,L (55-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 1000
      },
      {
        "name": "Màu Xanh,XL (60-65kg)",
        "sku": "",
        "price": 320000,
        "stock": 999
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-26366295579",
    "name": "Set Áo Trễ Vai Thun Gân Phối Chân Váy Lụa Dáng Dài - Hàng Quảng Châu",
    "type": "Set",
    "price": 299000,
    "stock": 5995,
    "images": [
      "assets/catalog-4bd102516afb3685bc268010.jpg",
      "assets/catalog-5f4fba568ca1e9608fa2dc65.jpg",
      "assets/catalog-bc2cd9e05abac8fe4cc00960.jpg"
    ],
    "fabric": "**Mô Tả Sản Phẩm: Set Áo Trễ Vai Thun Gân Phối Chân Váy Lụa Dáng Dài - Hàng Quảng Châu**\n\nMang đến vẻ đẹp quyến rũ và thanh lịch, set áo trễ vai thun gân phối chân váy lụa dáng dài là sự lựa chọn hoàn hảo cho những cô nàng yêu thích sự nữ tính và sang trọng. Sản phẩm được nhập khẩu từ Quảng Châu, đảm bảo chất lượng và phong cách thời trang hiện đại.\n\n### **Chi tiết sản phẩm:**\n- **Chất liệu:** Áo được làm từ thun gân mềm mại, co giãn tốt; chân váy từ lụa mát mẻ, mang lại cảm giác thoải mái khi mặc.\n- **Thiết kế:** Áo trễ vai tôn lên vẻ đẹp quyến rũ của bờ vai, kết hợp với chân váy dáng dài thanh lịch, giúp bạn thêm phần dịu dàng và cuốn hút.\n- **Màu sắc:** Đa dạng màu sắc trendy, dễ dàng kết hợp với nhiều phụ kiện khác nhau.\n- **Kích cỡ:** Có nhiều kích cỡ để phù hợp với từng dáng người.\n\n### **Điểm nổi bật:**\n- **Phong cách thời thượng:** Phù hợp cho các buổi tiệc, dạ hội hay hẹn hò lãng mạn.\n- **Dễ dàng phối hợp:** Có thể kết hợp cùng giày cao gót hoặc sandals để tạo nên bộ trang phục hoàn hảo.\n- **Chất lượng đảm bảo:** Sản phẩm được thiết kế tinh tế, bền đẹp và dễ bảo quản.\n\n### **Hướng dẫn bảo quản:**\n- Giặt tay nhẹ nhàng hoặc giặt máy ở chế độ nhẹ.\n- Nên phơi nơi khô ráo, tránh ánh nắng trực tiếp để bảo vệ màu sắc.\n\nTỏa sáng và tự tin với set áo trễ vai thun gân phối chân váy lụa dáng dài – một lựa chọn không thể thiếu cho tủ đồ của bạn!",
    "sizes": [
      "L (55-60kg)",
      "S (Dưới 47kg)",
      "M (58-54kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L (55-60kg)",
        "sku": "",
        "price": 299000,
        "stock": 1997
      },
      {
        "name": "S (Dưới 47kg)",
        "sku": "",
        "price": 299000,
        "stock": 1998
      },
      {
        "name": "M (58-54kg)",
        "sku": "",
        "price": 299000,
        "stock": 2000
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-26233164091",
    "name": "Set Áo Sơ Mi Cổ Hoa Phối Chân Váy Dáng Dài - Hàng Quảng Châu",
    "type": "Set",
    "price": 360000,
    "stock": 284,
    "images": [
      "assets/catalog-dbe6af6870e4927db93e463a.jpg",
      "assets/catalog-b126079489ecd7111ec2052d.jpg",
      "assets/catalog-310c6ebbde76ad71312a5b88.jpg",
      "assets/catalog-036a35bc8bc3430ea7bafc59.jpg"
    ],
    "fabric": "GERMIE CLOTHING Set Áo Ren Tiểu Thư Tay Dài Cổ Nơ Thắt Kèm Quần Tafta Khóa Kéo - Hàng Quảng Châu\n- Chất Ren tơ Quảng châu, lên form đẹp, hàng loại 1\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "L ( 54-60kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 360000,
        "stock": 96
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 360000,
        "stock": 98
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 360000,
        "stock": 90
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-25783257506",
    "name": "Set Áo Trễ Vai Đính Hoa Cổ + Tay Áo Phối Quần - Hàng Quảng Châu Cao Cấp",
    "type": "Set",
    "price": 280000,
    "stock": 5965,
    "images": [
      "assets/catalog-e4798d6c1b4da21e0df18052.jpg",
      "assets/catalog-085ba3f94227d0492d8829ba.jpg",
      "assets/catalog-6f420574d51700846af752aa.jpg",
      "assets/catalog-07a717a3f8095cb26cd3280f.jpg"
    ],
    "fabric": "Set Áo Trễ Vai Đính Hoa Cổ + Tay Áo Phối Quần là một sản phẩm thời trang cao cấp mang đến sự thanh lịch và sang trọng cho phái đẹp. Thiết kế tinh tế, từng đường nét được chăm chút tỉ mỉ từ chất liệu đến chi tiết hoa văn.\n\nÁo trễ vai đính hoa cổ tạo điểm nhấn nổi bật với sự kết hợp tinh tế giữa sự quyến rũ của vai trần và sự nữ tính của hoa văn được thêu thủ công tỉ mỉ. Đây là một lựa chọn lý tưởng cho những buổi tiệc tối hoặc các dịp quan trọng.\n\nTay áo phối quần mang lại sự thời trang và thuận tiện, tạo cảm giác thoải mái và tự tin cho người mặc. Chất liệu cao cấp từ hàng Quảng Châu đảm bảo độ bền và mềm mại, mang lại cảm giác mát mẻ và thoải mái suốt cả ngày dài.\n\nSet Áo Trễ Vai Đính Hoa Cổ + Tay Áo Phối Quần không chỉ là sản phẩm thời trang mà còn là biểu tượng cho phong cách và gu thẩm mỹ của phụ nữ hiện đại, mang đến sự sang trọng và quý phái trong từng chi tiết.",
    "sizes": [
      "Màu Be,M (58-54kg)",
      "Màu Be,L (55-60kg)",
      "Màu Đen,S (Dưới 47kg)",
      "Màu Đen,M (58-54kg)",
      "Màu Đen,L (55-60kg)",
      "Màu Be,S (Dưới 47kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Be,M (58-54kg)",
        "sku": "",
        "price": 280000,
        "stock": 993
      },
      {
        "name": "Màu Be,L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 999
      },
      {
        "name": "Màu Đen,S (Dưới 47kg)",
        "sku": "",
        "price": 280000,
        "stock": 990
      },
      {
        "name": "Màu Đen,M (58-54kg)",
        "sku": "",
        "price": 280000,
        "stock": 999
      },
      {
        "name": "Màu Đen,L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 994
      },
      {
        "name": "Màu Be,S (Dưới 47kg)",
        "sku": "",
        "price": 280000,
        "stock": 990
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-25654588321",
    "name": "[Thanh Nga Design] Set Áo Tay Dài Phối Chân Váy Da - Hàng Quảng Châu Cao Cấp",
    "type": "Set",
    "price": 280000,
    "stock": 1499,
    "images": [
      "assets/catalog-57e7090404207bbd176254a6.jpg",
      "assets/catalog-def5702384629687e3ee217d.jpg"
    ],
    "fabric": "Set Áo Tay Dài Phối Chân Váy Da - Hàng Quảng Châu Cao Cấp từ Thanh Nga Design\n\nMô tả sản phẩm:\n\nÁo Tay Dài:\n\nThiết kế áo tay dài mang đến sự ấm áp và lịch lãm cho người mặc.\nChất liệu cao cấp giúp áo vừa vặn, tạo ra vóc dáng thon gọn và sang trọng.\nĐường may tỉ mỉ, chắc chắn, đảm bảo sự bền bỉ và chất lượng cao.\nChân Váy Da:\n\nPhối chân váy da mang lại vẻ ngoại hình sang trọng và quyến rũ.\nChất liệu da cao cấp, mềm mại, thoải mái và bền bỉ.\nThiết kế ôm vừa vặn, tôn lên đường cong nữ tính.\nHàng Quảng Châu Cao Cấp:\n\nSản phẩm được nhập khẩu trực tiếp từ Quảng Châu, nơi nổi tiếng với ngành công nghiệp thời trang cao cấp.\nChất lượng đỉnh cao, đảm bảo sự hài lòng của khách hàng khó tính nhất.\nPhối Màu Tinh Tế:\n\nSự kết hợp màu sắc tinh tế, phản ánh sự trẻ trung và hiện đại.\nPhối màu dễ dàng kết hợp với các phụ kiện và giày dép khác nhau.\nPhong Cách Thanh Lịch:\n\nThích hợp cho các buổi tiệc, sự kiện quan trọng hoặc những dịp cần phải trang trí đẹp và sang trọng.\nDễ dàng mix & match với các phụ kiện để tạo nên nhiều phong cách khác nhau.\nSize Đa Dạng:\n\nSet áo váy được sản xuất với nhiều size khác nhau, phục vụ nhu cầu của đa dạng đối tượng khách hàng.\nSet Áo Tay Dài Phối Chân Váy Da của Thanh Nga Design không chỉ là sản phẩm thời trang mà còn là biểu tượng của phong cách và đẳng cấp. Hãy để bản thân bạn tỏa sáng trong mọi bữa tiệc và sự kiện với set trang phục này.",
    "sizes": [
      "L (54-60kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L (54-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 500
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 280000,
        "stock": 499
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 280000,
        "stock": 500
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G127",
    "name": "GERMIE Set Áo Thun Phối Chân Váy Phồng - Hàng QCCC | Mã: G127",
    "type": "Set",
    "price": 280000,
    "stock": 11991,
    "images": [
      "assets/catalog-0bd7070f83b12c7ae95c1c48.jpg",
      "assets/catalog-03a9053e922317c5f0cc3cce.jpg",
      "assets/catalog-5619af5bdeae3a1907e5597f.jpg",
      "assets/catalog-f3f127b8977a1fb19cadbff2.jpg",
      "assets/catalog-19398f626637de3844b32bb6.jpg",
      "assets/catalog-44946798e0bf1f20d32d08f6.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM :GERMIE Set Áo Thun Phối Chân Váy Phồng - Hàng QCCC | Mã: G127\n\n- Chất liệu: Thun Quảng Châu\n- Màu sắc: Trắng, Đen\n- Kiểu dáng: Áo + Chân Váy Phồng\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L (55-60kg),Áo Trắng + Cv Đen",
      "M (48-54kg),Áo đen + Cv Đen",
      "M (48-54kg),Áo Trắng + Cv Đen",
      "S (Dưới 48kg),Áo đen + Cv Đen",
      "S (Dưới 48kg),Áo Trắng + Cv Đen",
      "L (55-60kg),Áo đen + Cv Đen"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L (55-60kg),Áo Trắng + Cv Đen",
        "sku": "",
        "price": 280000,
        "stock": 1999
      },
      {
        "name": "M (48-54kg),Áo đen + Cv Đen",
        "sku": "",
        "price": 280000,
        "stock": 1998
      },
      {
        "name": "M (48-54kg),Áo Trắng + Cv Đen",
        "sku": "",
        "price": 280000,
        "stock": 2000
      },
      {
        "name": "S (Dưới 48kg),Áo đen + Cv Đen",
        "sku": "",
        "price": 280000,
        "stock": 1998
      },
      {
        "name": "S (Dưới 48kg),Áo Trắng + Cv Đen",
        "sku": "",
        "price": 280000,
        "stock": 1999
      },
      {
        "name": "L (55-60kg),Áo đen + Cv Đen",
        "sku": "",
        "price": 280000,
        "stock": 1997
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-25295219120",
    "name": "GERMIE Set Áo Sơ Mi Đũi Xoắn Cổ V Kèm Quần Ống Xuông",
    "type": "Set",
    "price": 280000,
    "stock": 44,
    "images": [
      "assets/catalog-ef28b9e8f91c1a836c4c6506.jpg",
      "assets/catalog-dd6eaae0f950f0b1b73de645.jpg",
      "assets/catalog-9524e13fdec623143ae5a449.jpg",
      "assets/catalog-87962c28376a145418efdc45.jpg",
      "assets/catalog-f6bc66fa9c1145ff1c731a4f.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Set Áo Sơ Mi Đũi Xoắn Cổ V Kèm Quần Ống Xuông\n\n- Chất liệu: Đũi Quảng Châu\n\n- Màu sắc: Trắng\n\n- Kiểu dáng: Áo + Quần Xuông\n\n- Công dụng:  Đi chơi, Đi date, Coffe\n\n - Style: Năng động, cá tính\n\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\n\nSize S: 84 - 68 - 90(cm)\n\nSize M: 88 - 72 - 94(cm)\n\nSize L: 92 - 76 - 98(cm)\n\nSize XL: 96 - 80 - 102(cm)\n\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU SHI SHANG\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 15
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 280000,
        "stock": 15
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 280000,
        "stock": 14
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-25021248765",
    "name": "GERMIE Đầm Phồng Sát Nách Cổ Bẻ - Hàng Quảng Châu",
    "type": "Váy",
    "price": 280000,
    "stock": 11989,
    "images": [
      "assets/catalog-2bfc24700efafb75be9a88d5.jpg",
      "assets/catalog-6347b36dded64cbbfe128dc0.jpg",
      "assets/catalog-0f721d0d665b62a40a604626.jpg",
      "assets/catalog-2e4b3e4f3973d5ea5bde868f.jpg",
      "assets/catalog-d76b9601e50706a5601eedee.jpg",
      "assets/catalog-26042a1652e383ce03a020bd.jpg",
      "assets/catalog-6560711a4d89a065c9d4c06d.jpg",
      "assets/catalog-357b94329e7f6e9d341d69e9.jpg"
    ],
    "fabric": "Tên Sản Phẩm: Đầm Phồng Sát Nách Cổ Lật Có Khoá Kéo Chất Satin - Hàng Quảng Châu Cao Cấp\n\nMô Tả Sản Phẩm:\n\nChào mừng bạn đến với thế giới thời trang nữ tính và sang trọng của Miu Clothing! Bạn sẽ không thể không yêu thích đầm phồng sát nách cổ lật này, một thiết kế đẳng cấp được làm từ chất liệu satin cao cấp, mang đến vẻ đẹp lịch lãm và quyến rũ đích thực.\n\nĐặc Điểm Nổi Bật:\n\nThiết Kế Phồng Sát Nách: Đầm được thiết kế với phần phồng sát nách tinh tế, tạo điểm nhấn cho vóc dáng của bạn và tôn lên vẻ đẹp nữ tính.\n\nCổ Lật Elegant: Cổ lật được thiết kế theo phong cách cổ điển, tạo điểm nhấn cho vẻ đẹp thanh lịch và tinh tế.\n\nKhoá Kéo Tiện Lợi: Thiết kế với khoá kéo chất lượng, giúp bạn dễ dàng mặc vào và tháo ra mà không gặp bất kỳ khó khăn nào.\n\nChất Liệu Satin Cao Cấp: Được làm từ chất liệu satin mềm mại và bóng bẩy, đảm bảo cảm giác thoải mái và vẻ đẹp sang trọng.\n\nHàng Quảng Châu Cao Cấp: Sản phẩm được nhập khẩu trực tiếp từ Quảng Châu - trung tâm thời trang hàng đầu, đảm bảo chất lượng và kiểu dáng theo xu hướng mới nhất.\n\nThông Tin Kích Thước:\n\nSize: S, M, L, XL\nMàu Sắc: Đen, Trắng, Hồng, Xanh Dương\nDành Cho Bạn:\n\nĐầm Phồng Sát Nách Cổ Lật của chúng tôi là lựa chọn hoàn hảo cho những buổi tiệc, dự tiệc, hoặc những dịp quan trọng khác. Hãy tự tin và quyến rũ hơn với thiết kế đẳng cấp này từ Miu Clothing!\n\nHãy đặt hàng ngay hôm nay và trải nghiệm sự sang trọng và phong cách của Miu Clothing ngay trong tủ quần áo của bạn!",
    "sizes": [
      "Đen,L (55-60kg)",
      "Đen,M (48-54kg)",
      "Trắng,S (Dưới 48kg)",
      "Trắng,L (55-60kg)",
      "Trắng,M (48-54kg)",
      "Đen,S (Dưới 48kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Đen,L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 1999
      },
      {
        "name": "Đen,M (48-54kg)",
        "sku": "",
        "price": 280000,
        "stock": 1999
      },
      {
        "name": "Trắng,S (Dưới 48kg)",
        "sku": "",
        "price": 280000,
        "stock": 1996
      },
      {
        "name": "Trắng,L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 2000
      },
      {
        "name": "Trắng,M (48-54kg)",
        "sku": "",
        "price": 280000,
        "stock": 1997
      },
      {
        "name": "Đen,S (Dưới 48kg)",
        "sku": "",
        "price": 280000,
        "stock": 1998
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G181",
    "name": "GERMIE Áo Blouse Ren Tay Dài Tiểu Thư - Hàng Thiết Kế Nhà Germie | Mã: G181",
    "type": "Set",
    "price": 235000,
    "stock": 351,
    "images": [
      "assets/catalog-d75b6079d58dc29339e7f0bf.jpg",
      "assets/catalog-412bcc96ebc7e0d1582688aa.jpg",
      "assets/catalog-ea62d934859fd6de71d5a942.jpg",
      "assets/catalog-0e2601ece084823ad8baac8e.jpg",
      "assets/catalog-340e5c0b9d7c37043d3b4d6c.jpg",
      "assets/catalog-e425393f216484b255b260bd.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg"
    ],
    "fabric": "MÔ TẢ SẢN PHẨM\n1. THÔNG TIN SẢN PHẨM : GERMIE Áo Blouse Ren Tay Dài Tiểu Thư - Hàng Thiết Kế Nhà Germie | Mã: G181\n\n- Chất liệu: Ren \n- Màu sắc: Màu trắng \n- Kiểu dáng: Áo Tay Dài\n- Công dụng:  Đi chơi, Đi date, Coffe\n - Style: Năng động, cá tính\n2. HƯỚNG DẪN CHỌN SIZE : \n\nThông tin size (Ngực - Eo - Mông): Lưu ý\n- Số đo Ngực V1: Được đo tính cả áo ngực.\n- Số đo Eo V2: Vùng có thắt eo nhỏ nhất, cách trên rốn khoảng 5cm\nSize S: 84 - 68 - 90(cm)\nSize M: 88 - 72 - 94(cm)\nSize L: 92 - 76 - 98(cm)\nSize XL: 96 - 80 - 102(cm)\nBảng size chỉ mang tính chất tham khảo, quý khách vui lòng nhắn tin trực tiếp cho shop để được tư vấn chính xác nhất . \n\n3. ƯU ĐIỂM SẢN PHẨM\n- Áo lụa cổ V được thiết kế đặc biệt để tôn lên nét đẹp sang trọng và quyến rũ.\n- Sơ mi cổ V chất liệu cao cấp, bề mặt lụa mềm mại và thoáng mát, phù hợp mọi thời tiết.\n- Áo thiết kế giả áo bên trong hiện đại, tạo điểm nhấn thanh lịch, dễ dàng phối với trang sức và giày cao gót.\n- Áo thiết kế cao cấp đường may tinh xảo, đảm bảo độ bền đẹp và chất lượng vượt trội.\n- Áo thiết kế Bigsize phù hợp với mọi sự kiện, giúp bạn luôn nổi bật.\n\n4, HƯỚNG DẪN BẢO QUẢN\n\n- Giặt bằng tay hoặc giặt máy ở chế độ nhẹ để duy trì form dáng và chất lượng vải.\n- Ủi ở nhiệt độ thấp, tránh tiếp xúc trực tiếp với bề mặt vải để bảo vệ chất liệu.\n- Tránh sử dụng chất tẩy mạnh, nên phơi ở nơi thoáng mát để giữ màu sắc bền lâu.\n\n5, CAM KẾT TỪ GERMIE\n\n- Sản phẩm đúng như mô tả, đảm bảo hình ảnh thực tế.\n\n- Chính sách đổi trả linh hoạt nếu phát hiện lỗi từ nhà sản xuất.\n\nLƯU Ý - Màu sắc có thể thay đổi nhẹ do ánh sáng khi chụp ảnh hoặc màn hình hiển thị.\n\n6, GIỚI THIỆU VỀ THƯƠNG HIỆU GERMIE\n\nGermie là thương hiệu thời trang chuyên cung cấp các thiết kế phong cách tinh tế và hiện đại. Từng sản phẩm của Germie được chăm chút tỉ mỉ từ chất liệu đến kiểu dáng, mang đến vẻ đẹp tự tin và sang trọng cho phái đẹp. Với Germie, thời trang không chỉ là trang phục, mà còn là ngôn ngữ thể hiện cá tính và phong cách riêng của bạn.\n\n Xin chân thành cảm ơn quý khách đã tin tưởng lựa chọn sản phẩm của Germie. Sự ủng hộ của quý khách là động lực to lớn để chúng tôi không ngừng nâng cao chất lượng sản phẩm và dịch vụ!",
    "sizes": [
      "L ( 54-60kg)",
      "XL (61-65kg)",
      "S (Dưới 46kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L ( 54-60kg)",
        "sku": "G181L",
        "price": 235000,
        "stock": 82
      },
      {
        "name": "XL (61-65kg)",
        "sku": "G181XL",
        "price": 235000,
        "stock": 91
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "G181S",
        "price": 235000,
        "stock": 97
      },
      {
        "name": "M (47-53kg)",
        "sku": "G181M",
        "price": 235000,
        "stock": 81
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "GE-24658323982",
    "name": "[Thanh Nga Clothing] Set Áo Dài Cách Tân Cổ Đính Cúc Bọc Dáng Xuông Chất Gấm Cao Cấp",
    "type": "Set",
    "price": 380000,
    "stock": 5985,
    "images": [
      "assets/catalog-5050286cee42d7260f28985a.jpg",
      "assets/catalog-d7cb0c27683f2b27d801cc8d.jpg",
      "assets/catalog-d4bf1f6b51b172f41ee21399.jpg",
      "assets/catalog-cef51d0b8662ce77638d61a7.jpg",
      "assets/catalog-c343fb0eb77896ae8c3dfb0d.jpg",
      "assets/catalog-a5d04cfebff4607e86033f01.jpg",
      "assets/catalog-4632a877f0e265a7e8b46519.jpg",
      "assets/catalog-574ff921ddde67a70eb08c77.jpg",
      "assets/catalog-66094dadbf2a98819ab50df2.jpg"
    ],
    "fabric": "Set Áo Dài Cách Tân Cổ Đính Cúc Bọc Dáng Xuông Chất Gấm Cao Cấp của Thanh Nga Clothing là một lựa chọn tuyệt vời cho những người phụ nữ mong muốn tỏa sáng và tôn lên vẻ đẹp truyền thống của trang phục Áo Dài Việt Nam. Dưới đây là mô tả chi tiết về sản phẩm này:\n\nThiết kế Áo Dài Cách Tân:\n\nÁo dài được thiết kế theo phong cách cách tân, giữ nguyên vẻ truyền thống nhưng với một chút hiện đại và sang trọng.\nCổ áo được đính cúc bọc tinh tế, tạo điểm nhấn độc đáo và phong cách.\nChất Liệu Cao Cấp:\n\nChất liệu chính của áo dài là gấm cao cấp, đảm bảo độ mềm mại, thoáng khí và tạo cảm giác thoải mái khi mặc.\nGấm cao cấp mang lại vẻ lịch lãm, sang trọng và đồng thời giữ cho bề mặt áo luôn mịn màng, không nhăn nhàu.\nDáng Xuông Đẹp Mắt:\n\nSet áo dài có dáng xuông phá cách, tôn lên vóc dáng và đường cong của người mặc.\nĐường may chắc chắn, tinh tế, giúp áo dài ôm sát cơ thể một cách tự nhiên.\nPhối Màu Hài Hòa:\n\nSự kết hợp màu sắc hài hòa, tinh tế tạo nên bức tranh trang nhã và quý phái.\nMàu sắc được lựa chọn cẩn thận để phản ánh đúng vẻ đẹp truyền thống của áo dài Việt Nam.\nPhụ Kiện Đính Kèm:\n\nBộ áo dài đi kèm với những phụ kiện nhỏ như nơ trang trí, tăng thêm sự quyến rũ và độ hoàn hảo cho bức tranh tổng thể.\nCác chi tiết nhỏ như đính cúc, họa tiết trang trí được làm tỉ mỉ, tạo nên điểm nhấn tinh tế.\nDành Cho Các Dịp Đặc Biệt:\n\nSet áo dài thích hợp cho các dịp lễ, hội, đám cưới, hoặc các sự kiện quan trọng khác.\nĐược thiết kế để phản ánh vẻ đẹp truyền thống và làm nổi bật vẻ đẹp riêng biệt của người mặc.\nSet Áo Dài Cách Tân Cổ Đính Cúc Bọc Dáng Xuông Chất Gấm Cao Cấp của Thanh Nga Clothing không chỉ là một trang phục truyền thống mà còn là biểu tượng của sự sang trọng và quý phái, mang đến cho phụ nữ sự tự tin và quyến rũ.",
    "sizes": [
      "Hồng Nhạt,M ( 49-54kg)",
      "Xanh Cốm,L (55-60kg)",
      "Cam,S (dưới 48kg)",
      "Cam,M ( 49-54kg)",
      "Hồng Đậm,M ( 49-54kg)",
      "Hồng Đậm,S (dưới 48kg)",
      "Cam,L (55-60kg)",
      "Xanh Cốm,M ( 49-54kg)",
      "Hồng Đậm,L (55-60kg)",
      "Hồng Nhạt,L (55-60kg)",
      "Hồng Nhạt,S (dưới 48kg)",
      "Xanh Cốm,S (dưới 48kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Hồng Nhạt,M ( 49-54kg)",
        "sku": "",
        "price": 380000,
        "stock": 499
      },
      {
        "name": "Xanh Cốm,L (55-60kg)",
        "sku": "",
        "price": 380000,
        "stock": 499
      },
      {
        "name": "Cam,S (dưới 48kg)",
        "sku": "",
        "price": 380000,
        "stock": 498
      },
      {
        "name": "Cam,M ( 49-54kg)",
        "sku": "",
        "price": 380000,
        "stock": 500
      },
      {
        "name": "Hồng Đậm,M ( 49-54kg)",
        "sku": "",
        "price": 380000,
        "stock": 499
      },
      {
        "name": "Hồng Đậm,S (dưới 48kg)",
        "sku": "",
        "price": 380000,
        "stock": 500
      },
      {
        "name": "Cam,L (55-60kg)",
        "sku": "",
        "price": 380000,
        "stock": 496
      },
      {
        "name": "Xanh Cốm,M ( 49-54kg)",
        "sku": "",
        "price": 380000,
        "stock": 499
      },
      {
        "name": "Hồng Đậm,L (55-60kg)",
        "sku": "",
        "price": 380000,
        "stock": 497
      },
      {
        "name": "Hồng Nhạt,L (55-60kg)",
        "sku": "",
        "price": 380000,
        "stock": 500
      },
      {
        "name": "Hồng Nhạt,S (dưới 48kg)",
        "sku": "",
        "price": 380000,
        "stock": 500
      },
      {
        "name": "Xanh Cốm,S (dưới 48kg)",
        "sku": "",
        "price": 380000,
        "stock": 498
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-24517611107",
    "name": "[Thanh Nga Clothing] Set Áo Yếm Bèo Tầng Nhiều Lớp Phối Chân Váy - Hàng Quảng Châu Cao Cấp",
    "type": "Set",
    "price": 280000,
    "stock": 5995,
    "images": [
      "assets/catalog-aeaa355ba0c34584ba661e63.jpg",
      "assets/catalog-e6daed1eea15329013ded230.jpg",
      "assets/catalog-2eff596046ac5fd9f6a6045f.jpg",
      "assets/catalog-22f2ce7d45650ab3d54812fb.jpg"
    ],
    "fabric": "Set Áo Yếm Bèo Tầng Nhiều Lớp Phối Chân Váy là một lựa chọn thời trang tinh tế và sang trọng, mang đậm nét đẹp truyền thống và hiện đại của thời trang Quảng Châu cao cấp.\n\nÁo yếm bèo được thiết kế với nhiều tầng lớp, tạo ra sự phồng phềnh và duyên dáng. Bèo được chăm chút tỉ mỉ, tinh tế với chi tiết may và cắt đứt tinh tế, làm tôn lên vẻ đẹp nữ tính và dịu dàng.\n\nChân váy được phối cùng set áo yếm tạo thành bộ trang phục hoàn hảo. Chất liệu vải cao cấp, mềm mại và thoáng mát, mang lại cảm giác thoải mái và tự tin cho người mặc.\n\nSản phẩm này là sự kết hợp hoàn hảo giữa sự thanh lịch, dịu dàng và sành điệu, phù hợp cho nhiều dịp khác nhau như dự tiệc, đi chơi, hay các sự kiện đặc biệt.\n\nVới Set Áo Yếm Bèo Tầng Nhiều Lớp Phối Chân Váy - Hàng Quảng Châu Cao Cấp, bạn sẽ tỏa sáng và thu hút mọi ánh nhìn trong bất kỳ bữa tiệc hoặc sự kiện nào.",
    "sizes": [
      "Màu Đen,M : Dưới 48-54kg",
      "Màu Đen,L : Dưới 55-60kg",
      "Màu Đen,S : Dưới 47kg"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Màu Đen,M : Dưới 48-54kg",
        "sku": "",
        "price": 280000,
        "stock": 1998
      },
      {
        "name": "Màu Đen,L : Dưới 55-60kg",
        "sku": "",
        "price": 280000,
        "stock": 1999
      },
      {
        "name": "Màu Đen,S : Dưới 47kg",
        "sku": "",
        "price": 280000,
        "stock": 1998
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-24343958243",
    "name": "GERMIE Set Áo Thun Gấu Kèm Váy Ren - Quảng Châu",
    "type": "Set",
    "price": 320000,
    "stock": 297,
    "images": [
      "assets/catalog-26afd08e57c1f6cc7fceae27.jpg",
      "assets/catalog-14ec5a42d318f02ef266501b.jpg",
      "assets/catalog-68a4b44371b96812fb70bc58.jpg",
      "assets/catalog-815ebb2dc73dd00b93c30945.jpg"
    ],
    "fabric": "GERMIE CLOTHING Set Áo Ren Tiểu Thư Tay Dài Cổ Nơ Thắt Kèm Quần Tafta Khóa Kéo - Hàng Quảng Châu\n- Chất Ren tơ Quảng châu, lên form đẹp, hàng loại 1\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "M (47-53kg)",
      "L ( 54-60kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 320000,
        "stock": 99
      },
      {
        "name": "L ( 54-60kg)",
        "sku": "",
        "price": 320000,
        "stock": 98
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 320000,
        "stock": 100
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-24311610920",
    "name": "GERMIE Set Pháp Phục Hoa Thêu, Quần Lụa Xuông - Hàng Quảng Châu Cao Cấp",
    "type": "Set",
    "price": 274000,
    "stock": 17928,
    "images": [
      "assets/catalog-617187e0e0aaa89656919191.jpg",
      "assets/catalog-aaf74b2b31939a8b5f8c8c52.jpg",
      "assets/catalog-348d9955f702e4d1342cb2c3.jpg",
      "assets/catalog-4c00a485aab2db7e11c05868.jpg",
      "assets/catalog-06c313faa14e6d1109b98f97.jpg"
    ],
    "fabric": "Set Pháp Phục Hoa Thêu và Quần Lụa Xuông của Lux Design là một tác phẩm thời trang tinh tế và sang trọng, đem lại cho người mặc vẻ đẹp quyến rũ và lịch lãm. Sản phẩm này được sản xuất và thiết kế tại Quảng Châu, một trung tâm thời trang nổi tiếng, nơi chất lượng sản phẩm được đánh giá cao.\n\nĐặc điểm sản phẩm:\n\nChất liệu Quần Lụa Xuông: Set được làm từ chất liệu lụa cao cấp, tạo nên lớp vải mềm mại, nhẹ nhàng và có độ bóng lụa tự nhiên. Chất liệu này không chỉ thoải mái mà còn thể hiện sự quý phái và tinh tế.\n\nHoa Thêu Tinh Tế: Sản phẩm được trang trí bằng hoa thêu tinh tế và chi tiết tỉ mỉ, tạo nên điểm nhấn nghệ thuật và sang trọng. Hoa thêu được đặt điểm hài hòa, làm nổi bật vẻ đẹp của set trang phục.\n\nThiết Kế Pháp Phục: Set gồm áo pháp phục và quần lụa xuông, tạo nên phong cách thời trang Pháp sang trọng và quyến rũ. Áo có form dáng ôm vừa phải, kết hợp với quần xuông tạo nên tổng thể hài hòa và thanh lịch.\n\nHàng Quảng Châu Cao Cấp: Sản phẩm được nhập khẩu trực tiếp từ Quảng Châu, nơi nổi tiếng với chất lượng sản phẩm thời trang cao cấp. Điều này đảm bảo rằng sản phẩm không chỉ đẹp mắt mà còn có độ bền và chất lượng ổn định.\n\nSang Trọng và Lịch Lãm: Set Pháp Phục Hoa Thêu và Quần Lụa Xuông của Lux Design là sự kết hợp hoàn hảo giữa sự tinh tế và quý phái, phù hợp cho những dịp quan trọng như tiệc cưới, sự kiện lớn hay các buổi tiệc sang trọng.\n\nMàu Sắc Đa Dạng: Sản phẩm có sẵn trong nhiều màu sắc khác nhau, từ những gam màu truyền thống đến những màu sắc thời trang, giúp bạn dễ dàng chọn lựa theo sở thích cá nhân.",
    "sizes": [
      "Hồng,L (55-60kg)",
      "Xanh,S (Dưới 47kg)",
      "Trắng,S (Dưới 47kg)",
      "Xanh,L (55-60kg)",
      "Hồng,S (Dưới 47kg)",
      "Xanh,M (48-54kg)",
      "Hồng,M (48-54kg)",
      "Trắng,L (55-60kg)",
      "Trắng,M (48-54kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Hồng,L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 1990
      },
      {
        "name": "Xanh,S (Dưới 47kg)",
        "sku": "",
        "price": 280000,
        "stock": 1999
      },
      {
        "name": "Trắng,S (Dưới 47kg)",
        "sku": "",
        "price": 280000,
        "stock": 1997
      },
      {
        "name": "Xanh,L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 1989
      },
      {
        "name": "Hồng,S (Dưới 47kg)",
        "sku": "",
        "price": 280000,
        "stock": 1998
      },
      {
        "name": "Xanh,M (48-54kg)",
        "sku": "",
        "price": 280000,
        "stock": 1993
      },
      {
        "name": "Hồng,M (48-54kg)",
        "sku": "",
        "price": 274000,
        "stock": 1992
      },
      {
        "name": "Trắng,L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 1985
      },
      {
        "name": "Trắng,M (48-54kg)",
        "sku": "",
        "price": 280000,
        "stock": 1985
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-24267945225",
    "name": "[Thanh Nga Clothing]   Set Áo Đen Cổ Ren Phối Chân Váy Xếp Ly Dáng Dài - Hàng Quảng Châu Cao Cấp",
    "type": "Set",
    "price": 280000,
    "stock": 3000,
    "images": [
      "assets/catalog-dff652240e057cb1b405f5ed.jpg",
      "assets/catalog-4d652d4b2eff1f2b32a6923b.jpg",
      "assets/catalog-c936b0540dc7d3258621ee65.jpg",
      "assets/catalog-a63e583b4eb5eff046753ab5.jpg"
    ],
    "fabric": "Set áo đen cổ ren phối chân váy xếp ly dáng dài là một sản phẩm thời trang cao cấp được sản xuất từ Quảng Châu. Set này bao gồm hai món đồ chính là áo và váy, được thiết kế độc đáo và tinh tế, mang lại vẻ đẹp sang trọng và quý phái.\n\nÁo được thiết kế với cổ ren, tạo điểm nhấn cho bộ trang phục. Chất liệu ren cao cấp giúp áo có độ mềm mại, thoáng khí và mang lại cảm giác thoải mái khi mặc. Kiểu dáng áo được cắt may tỉ mỉ, ôm sát cơ thể một cách nhẹ nhàng và tôn lên vẻ đẹp của người mặc.\n\nChân váy được phối xếp ly tinh tế, tạo nên đường nét thướt tha và nữ tính. Váy có dáng dài, ôm sát ở phần eo và xòe nhẹ từ hông xuống, giúp che đi những khuyết điểm về vóc dáng và tôn lên vẻ đẹp của đôi chân.\n\nSet áo đen cổ ren phối chân váy xếp ly dáng dài là lựa chọn hoàn hảo cho những buổi tiệc tối, dự lễ hội hoặc các sự kiện quan trọng khác. Sự kết hợp hài hòa giữa phong cách truyền thống và hiện đại làm nổi bật phong cách và gu thẩm mỹ của người mặc.\n#thanhngaclothing #setdodep #thoitrangquangchau #damthietke #vaythietke #damdutiec",
    "sizes": [
      "L (55-60kg)",
      "M (48-54kg)",
      "S (Dưới 48kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L (55-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 1000
      },
      {
        "name": "M (48-54kg)",
        "sku": "",
        "price": 280000,
        "stock": 1000
      },
      {
        "name": "S (Dưới 48kg)",
        "sku": "",
        "price": 280000,
        "stock": 1000
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-23918149586",
    "name": "Đầm Xuông  Form rộng - Hàng Quảng châu",
    "type": "Váy",
    "price": 230000,
    "stock": 786,
    "images": [
      "assets/catalog-d58baabb33435cc3e4e072c8.jpg",
      "assets/catalog-29b0ade1eb4aa9d4afbbeca0.jpg",
      "assets/catalog-93ea486dfa1cb92a2ebf59cf.jpg",
      "assets/catalog-6e4c216260f7a96ecf3e1d87.jpg"
    ],
    "fabric": "💘 Chiếc đầm đốn tim các nàng đây💘\n—————————————————————\n🍀Đầm xuông style dành cho các cô gái mộng mơ\n🍀chất liệu Linen thô , đứng from , dày dặn thoải mái , \nhàng đủ size SML\n🍀được kiểm tra hàng thoải mái trước khi thanh toán\n__________________________________",
    "sizes": [
      "L (56-62Kg),Màu Vàng",
      "L (56-62Kg),Màu Hồng",
      "XL (62 -68),Màu Trắng",
      "S (Dưới 45Kg),Màu Trắng",
      "S (Dưới 45Kg),Màu Hồng",
      "XL (62 -68),Màu Hồng",
      "L (56-62Kg),Màu Trắng",
      "M (46-55Kg),Màu Trắng",
      "S (Dưới 45Kg),Màu Vàng",
      "M (46-55Kg),Màu Vàng",
      "M (46-55Kg),Màu Hồng",
      "XL (62 -68),Màu Vàng"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L (56-62Kg),Màu Vàng",
        "sku": "",
        "price": 230000,
        "stock": 0
      },
      {
        "name": "L (56-62Kg),Màu Hồng",
        "sku": "",
        "price": 230000,
        "stock": 96
      },
      {
        "name": "XL (62 -68),Màu Trắng",
        "sku": "",
        "price": 230000,
        "stock": 100
      },
      {
        "name": "S (Dưới 45Kg),Màu Trắng",
        "sku": "",
        "price": 230000,
        "stock": 99
      },
      {
        "name": "S (Dưới 45Kg),Màu Hồng",
        "sku": "",
        "price": 230000,
        "stock": 96
      },
      {
        "name": "XL (62 -68),Màu Hồng",
        "sku": "",
        "price": 230000,
        "stock": 99
      },
      {
        "name": "L (56-62Kg),Màu Trắng",
        "sku": "",
        "price": 230000,
        "stock": 100
      },
      {
        "name": "M (46-55Kg),Màu Trắng",
        "sku": "",
        "price": 230000,
        "stock": 100
      },
      {
        "name": "S (Dưới 45Kg),Màu Vàng",
        "sku": "",
        "price": 230000,
        "stock": 0
      },
      {
        "name": "M (46-55Kg),Màu Vàng",
        "sku": "",
        "price": 230000,
        "stock": 0
      },
      {
        "name": "M (46-55Kg),Màu Hồng",
        "sku": "",
        "price": 230000,
        "stock": 96
      },
      {
        "name": "XL (62 -68),Màu Vàng",
        "sku": "",
        "price": 230000,
        "stock": 0
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-23483682432",
    "name": "[Thanh Nga Clothing] Váy Tay Dài Xòe Phồng - Hàng Quảng Châu Loại 1",
    "type": "Set",
    "price": 199000,
    "stock": 11995,
    "images": [
      "assets/catalog-46e55011977d90cf0215a0f8.jpg",
      "assets/catalog-01a0ecb124cecc35fc3abecd.jpg",
      "assets/catalog-2856e89725fa0ca518f73d51.jpg",
      "assets/catalog-d12754cf82237b1f0d91315e.jpg",
      "assets/catalog-a8311a55456393a800ac1913.jpg",
      "assets/catalog-e720c0c5185a1c74cc79fab4.jpg",
      "assets/catalog-a561fc24a6f084b748b04296.jpg",
      "assets/catalog-03b5a692b0fc5c8958aca723.jpg"
    ],
    "fabric": "[Thanh Nga Clothing] Váy Tay Dài Xòe Phồng - Hàng Quảng Châu Loại 1\n\n- Chất thun gân quảng châu, co dãn 4 chiều, hàng loại 1\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "Hồng,L (54-60kg)",
      "Đen,S (Dưới 46kg)",
      "Đen,M (47-53kg)",
      "Đen,L (54-60kg)",
      "Hồng,S (Dưới 46kg)",
      "Hồng,M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Hồng,L (54-60kg)",
        "sku": "",
        "price": 199000,
        "stock": 2000
      },
      {
        "name": "Đen,S (Dưới 46kg)",
        "sku": "",
        "price": 199000,
        "stock": 2000
      },
      {
        "name": "Đen,M (47-53kg)",
        "sku": "",
        "price": 199000,
        "stock": 1999
      },
      {
        "name": "Đen,L (54-60kg)",
        "sku": "",
        "price": 199000,
        "stock": 2000
      },
      {
        "name": "Hồng,S (Dưới 46kg)",
        "sku": "",
        "price": 199000,
        "stock": 1998
      },
      {
        "name": "Hồng,M (47-53kg)",
        "sku": "",
        "price": 199000,
        "stock": 1998
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-23417093130",
    "name": "Set váy + Áo len xinh cho bé",
    "type": "Áo",
    "price": 210000,
    "stock": 229,
    "images": [
      "assets/catalog-76ea3d458c4a007ebcff032f.jpg",
      "assets/catalog-8dbbedc8a489cd80a88e8b98.jpg",
      "assets/catalog-e407e8f8b2637dc7d404bd52.jpg",
      "assets/catalog-0a69eeb415abe48cfeef2396.jpg"
    ],
    "fabric": "❣️ Set váy xinh cho bé\nGiá: 210.000 VNĐ / Set ạ\n🧚🏻‍♀️Áo len đẹp mịn - in mặt cười \n🧚🏻‍♀️Chân váy xếp ly rẻ quạt có lót quần \n__________________________________\n💖 Thanh Nga Kids- Thời Trang Cho Bé",
    "sizes": [
      "Số 3 (17-21kg)",
      "Số 4 (22-26kg)",
      "Số 1 (8-11kg)",
      "Số 2 (12-16kg)-"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Số 3 (17-21kg)",
        "sku": "",
        "price": 210000,
        "stock": 47
      },
      {
        "name": "Số 4 (22-26kg)",
        "sku": "",
        "price": 210000,
        "stock": 0
      },
      {
        "name": "Số 1 (8-11kg)",
        "sku": "",
        "price": 210000,
        "stock": 91
      },
      {
        "name": "Số 2 (12-16kg)-",
        "sku": "",
        "price": 210000,
        "stock": 91
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-22856778441",
    "name": "Set Áo Trễ Vai Phối Chân Váy Tafta - Hàng Quảng Châu Loai 1",
    "type": "Set",
    "price": 280000,
    "stock": 4991,
    "images": [
      "assets/catalog-94b13bd49241767103e8e423.jpg",
      "assets/catalog-843c0ebb4c4546d9594016f1.jpg",
      "assets/catalog-46d53eec24cd2235d8d74e9a.jpg",
      "assets/catalog-97619bf0938c50749b7b5cd7.jpg"
    ],
    "fabric": "[Thanh Nga Clothing] Set Áo Trễ Vai Phối Chân Váy Tafta - Hàng Quảng Châu Loai 1\n- Chất Tafta Quảng châu, lên form đẹp, hàng loại 1\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "M (47-53kg),Trắng",
      "L (54-60Kg),Đen",
      "L (54-60Kg),Trắng",
      "S (Dưới 46Kg),Đen",
      "S (Dưới 46Kg),Trắng",
      "M (47-53kg),Đen"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg),Trắng",
        "sku": "",
        "price": 280000,
        "stock": 999
      },
      {
        "name": "L (54-60Kg),Đen",
        "sku": "",
        "price": 280000,
        "stock": 996
      },
      {
        "name": "L (54-60Kg),Trắng",
        "sku": "",
        "price": 280000,
        "stock": 997
      },
      {
        "name": "S (Dưới 46Kg),Đen",
        "sku": "",
        "price": 280000,
        "stock": 999
      },
      {
        "name": "S (Dưới 46Kg),Trắng",
        "sku": "",
        "price": 280000,
        "stock": 1000
      },
      {
        "name": "M (47-53kg),Đen",
        "sku": "",
        "price": 280000,
        "stock": 0
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "G121",
    "name": "GERMIE Set Áo Quần Xuông Pháp Phục Chất Gấm |Đồ Đi Chùa - Hàng Quảng Châu Cao Cấp",
    "type": "Set",
    "price": 280000,
    "stock": 400,
    "images": [
      "assets/catalog-fdc5bc926c222005e86fc8d1.jpg",
      "assets/catalog-1f871f4d7e783dd9455e241e.jpg",
      "assets/catalog-1a8826a78c3c52c3eaf7f477.jpg",
      "assets/catalog-2f341466f2aab4ce9f988f43.jpg",
      "assets/catalog-756da3f6a13d9cd746f2a694.jpg",
      "assets/catalog-6dd30e92a7ee8941de4d27c0.jpg",
      "assets/catalog-4c99ee8374cae4ca839e306f.jpg",
      "assets/catalog-ae468cfb82af43774783d8ef.jpg"
    ],
    "fabric": "Chất liệu Chất Gấm: Set Áo Quần được làm từ chất liệu gấm cao cấp, tạo nên lớp vải mềm mại, mịn màng và có độ bóng nhẹ. Chất liệu này không chỉ mang lại cảm giác thoải mái mà còn thể hiện đẳng cấp và sự quý phái.\n\nThiết kế Áo Quần Xuông Pháp Phục: Set này mang đến kiểu dáng xuông pháp phục, giúp che đi những khuyết điểm về vóc dáng và tôn lên vẻ đẹp tự nhiên của người mặc. Đường may tinh tế, chi tiết chăm sóc kỹ lưỡng.\n\nHàng Quảng Châu Cao Cấp: Sản phẩm được nhập khẩu trực tiếp từ Quảng Châu, nơi nổi tiếng với việc sản xuất và phân phối thời trang chất lượng cao. Điều này đảm bảo nguồn gốc xuất xứ và chất lượng của sản phẩm.\n\nSang Trọng và Lịch Lãm: Set Áo Quần này là lựa chọn hoàn hảo cho những dịp quan trọng, buổi tiệc, hay các sự kiện formal. Mỗi chiếc áo và quần đều được chăm sóc tỉ mỉ, tạo nên sự hoàn hảo và độ đẹp rực rỡ.\n\nMàu Sắc Đa Dạng: Sản phẩm có sẵn trong nhiều màu sắc khác nhau, từ những gam màu truyền thống như đen, trắng cho đến những màu sắc thời trang và nổi bật, giúp người mặc dễ dàng lựa chọn theo phong cách và sở thích cá nhân.\n\nKích thước:\nSản phẩm có các size phổ biến, từ S đến XL, giúp phù hợp với nhiều hình thể khác nhau.\n\nChăm sóc sản phẩm:\nĐể bảo quản sản phẩm, nên giặt ở nhiệt độ vừa và tránh sử dụng hóa chất mạnh. Làm khô bằng cách treo ngoài, tránh ánh nắng trực tiếp.\n\nSet Áo Quần Xuông Pháp Phục Chất Gấm của Thanh Nga Clothing không chỉ là một bộ trang phục, mà còn là biểu tượng của phong cách và đẳng cấp trong thế giới thời trang.",
    "sizes": [
      "XL (60-63kg)",
      "S (Dưới 48kg)",
      "M (49-54kg)",
      "L (55-59kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "XL (60-63kg)",
        "sku": "G121XL",
        "price": 280000,
        "stock": 100
      },
      {
        "name": "S (Dưới 48kg)",
        "sku": "G121S",
        "price": 280000,
        "stock": 100
      },
      {
        "name": "M (49-54kg)",
        "sku": "G121M",
        "price": 280000,
        "stock": 100
      },
      {
        "name": "L (55-59kg)",
        "sku": "G121L",
        "price": 280000,
        "stock": 100
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  },
  {
    "id": "GE-22555829293",
    "name": "GERMIE Váy Linen Chéo Vai Thiết Kế - Hàng Quảng Châu loại 1",
    "type": "Váy",
    "price": 280000,
    "stock": 576,
    "images": [
      "assets/catalog-86d744864794a6eeab7c479e.jpg",
      "assets/catalog-4206b261258efc63bd47a274.jpg",
      "assets/catalog-01c9887b0bc502c69ad367c3.jpg",
      "assets/catalog-9ef6c6cb483b209d2482b755.jpg"
    ],
    "fabric": "[ Thanh Nga Clothing ] Váy Linen Chéo Vai Thiết Kế\n- Chất Linen Quảng châu, lên form đẹp, hàng loại 1\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "L (54-60Kg)",
      "S (Dưới 46Kg)",
      "M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "L (54-60Kg)",
        "sku": "",
        "price": 280000,
        "stock": 189
      },
      {
        "name": "S (Dưới 46Kg)",
        "sku": "",
        "price": 280000,
        "stock": 196
      },
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 280000,
        "stock": 191
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-22081321250",
    "name": "[ Thanh Nga Clothing ] Váy Jean 2 Dây Đan Chéo Thiết Kế",
    "type": "Váy",
    "price": 280000,
    "stock": 575,
    "images": [
      "assets/catalog-3130137ca07325b8781b26c0.jpg",
      "assets/catalog-18be1593ad97a145666eb88a.jpg",
      "assets/catalog-41859b3ac44994a7f1b6e9f3.jpg",
      "assets/catalog-210f9afc4a5d113eaa506e14.jpg",
      "assets/catalog-c04e3592b364e7fe7cc16376.jpg"
    ],
    "fabric": "[ Thanh Nga Clothing ] Váy Jean 2 Dây Đan Chéo Thiết Kế\n- Váy 2 dây jean quảng châu, co dãn nhẹ\n- Lên form chuẩn, hàng đủ size.\n- Đi tiêc đi chơi đều được nhé các nàng.\n\n✔ Khách hàng đánh giá 5 sao kèm hình ảnh ấn tượng trong tháng sẽ được gửi kèm QUÀ TẶNG và MÃ GIẢM GIÁ trong lần mua hàng ở tháng kế tiếp.\n\n- Khách hàng inbox shop để được tư vấn hỗ trợ về size.\n\n🌺🌺 Cam kết 🌺🌺\n\n- Về sản phẩm: Cam kết hàng y hình \n\n- Về giá cả : Shop nhập với số lượng nhiều và trực tiếp nên giá cam kết tốt\n\n- Về dịch vụ: Shop sẽ cố gắng trả lời hết những thắc mắc xoay quanh sản phẩm nhé. \n\n- Thời gian chuẩn bị hàng: Hàng luôn có sẵn, thời gian chuẩn bị nhanh, giao hàng nhanh\n\n\n✔️ Hỗ trợ đổi , trả , đổi lỗi , đổi size nhanh gọn trong ngày\n\n- Khi mẫu lỗi do nhà sản xuất\n\n- Khi giao sai size khách đã đặt hàng\n\n- Khi giao thiếu hàng\n\n🌳🌳 HƯỚNG DẪN SỬ DỤNG 🌳🌳\n\n✔️ Cất giữ sản phẩm ở nơi thoáng mát để giữ gìn chất lượng của sản phẩm ở mức tốt \n\n✔️ Không nên giặt máy ở chế độ giặt nhanh\n\n✔️ phơi mặt trái của sản phẩm tránh bị phai màu",
    "sizes": [
      "M (47-53kg)",
      "L (54-60kg)",
      "S (Dưới 46kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (47-53kg)",
        "sku": "",
        "price": 280000,
        "stock": 187
      },
      {
        "name": "L (54-60kg)",
        "sku": "",
        "price": 280000,
        "stock": 196
      },
      {
        "name": "S (Dưới 46kg)",
        "sku": "",
        "price": 280000,
        "stock": 192
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-21673104628",
    "name": "Áo Thun Well Done Quảng Châu",
    "type": "Áo",
    "price": 180000,
    "stock": 879,
    "images": [
      "assets/catalog-06286aa6ef76abd0da6b6dd4.jpg",
      "assets/catalog-5acd0f2916a902f5f081f57d.jpg"
    ],
    "fabric": "☁️ÁO THUN WELLDONE QUẢNG CHÂU\n__________________________________\n🍀Form rộng, Mix đồ cực xinh.\n🍀chất liệu Thun quảng châu dày dặn, mềm mượt, đứng form.\n🍀Hàng Freesize\n__________________________________\n💖jancarandas - thời trang nữ\n🏪 Shop: Số 7 đường số 6 Tăng Nhơn Phú B, TP. Thủ Đức (Q9 Cũ)",
    "sizes": [
      "M (45- 52Kg)",
      "L (53 -59Kg)",
      "XL Trên 60kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (45- 52Kg)",
        "sku": "",
        "price": 180000,
        "stock": 295
      },
      {
        "name": "L (53 -59Kg)",
        "sku": "",
        "price": 180000,
        "stock": 292
      },
      {
        "name": "XL Trên 60kg)",
        "sku": "",
        "price": 180000,
        "stock": 292
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-19095556461",
    "name": "[Thanh Nga Clothing] Váy Tay Dài Phối Chân Váy Lông Vũ Sang Trọng - Hàng Quảng Châu Loại 1",
    "type": "Set",
    "price": 320000,
    "stock": 1496,
    "images": [
      "assets/catalog-2104effd5db10bf562a4d29a.jpg",
      "assets/catalog-00238f1e911d48e68bb69e5c.jpg",
      "assets/catalog-27a294de913a6f8ae2163346.jpg",
      "assets/catalog-2e88a78d5c71de5fbd70107a.jpg"
    ],
    "fabric": "Dưới đây là mô tả chi tiết về sản phẩm \"Váy Tay Dài Phối Chân Váy Lông Vũ Sang Trọng - Hàng Quảng Châu Loại 1\":\n\n1. Mô tả Chất Liệu:\n\nVáy được làm từ chất liệu cao cấp, thoáng khí và dễ chịu.\nChân váy được phối lông vũ tự nhiên, tạo cảm giác ấm áp và sang trọng.\n2. Thiết Kế Sang Trọng:\n\nVáy tay dài mang lại sự quý phái và lịch lãm.\nChân váy được cắt may tinh tế, tôn lên vóc dáng và đường cong của người mặc.\nPhối chân váy lông vũ tinh tế, làm tăng thêm sự quyến rũ và thu hút.\n3. Kiểu Dáng Độc Đáo:\n\nThiết kế độc đáo và mới mẻ, phù hợp cho các dịp quan trọng và sự kiện.\nĐường may chắc chắn, tạo nên sản phẩm chất lượng cao.\n4. Màu Sắc Đa Dạng:\n\nSản phẩm có sẵn trong nhiều màu sắc phong cách, từ những tông màu truyền thống đến những gam màu hiện đại và thời trang.\n5. Thích Hợp Cho Nhiều Dịp:\n\nPhù hợp để mặc trong các dịp tiệc tùng, lễ hội, hoặc các sự kiện quan trọng khác.\nDễ dàng kết hợp với phụ kiện để tạo nên nhiều phong cách khác nhau.\n6. Xuất Xứ:\n\nHàng Quảng Châu Loại 1, cam kết về chất lượng sản phẩm.\n7. Kích Thước:\n\nCó nhiều size để phù hợp với đa dạng các hình thể.\n8. Chăm Sóc Sản Phẩm:\n\nĐề xuất giặt tay hoặc giặt máy ở chế độ nhẹ nhàng để bảo quản độ mềm mại của lông vũ và giữ cho sản phẩm luôn mới mẻ.\nVới sự kết hợp hoàn hảo giữa kiểu dáng thời trang, chất liệu cao cấp và chi tiết tinh tế, sản phẩm \"Váy Tay Dài Phối Chân Váy Lông Vũ Sang Trọng - Hàng Quảng Châu Loại 1\" là lựa chọn hoàn hảo cho những người phụ nữ muốn tỏa sáng và nổi bật trong mọi dịp.",
    "sizes": [
      "Trắng,L ( 54-60kg)",
      "Đen,S (Dưới 46kg)",
      "Đen,M (47-53kg)",
      "Đen,L ( 54-60kg)",
      "Trắng,S (Dưới 46kg)",
      "Trắng,M (47-53kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "Trắng,L ( 54-60kg)",
        "sku": "1729819209849670638",
        "price": 320000,
        "stock": 498
      },
      {
        "name": "Đen,S (Dưới 46kg)",
        "sku": "1729819209849474030",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "Đen,M (47-53kg)",
        "sku": "1729819209849539566",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "Đen,L ( 54-60kg)",
        "sku": "1729819209849605102",
        "price": 320000,
        "stock": 0
      },
      {
        "name": "Trắng,S (Dưới 46kg)",
        "sku": "1729819209849801710",
        "price": 320000,
        "stock": 499
      },
      {
        "name": "Trắng,M (47-53kg)",
        "sku": "1729819209849736174",
        "price": 320000,
        "stock": 499
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-17789675302",
    "name": "Váy Xòe Jacarandas V1",
    "type": "Váy",
    "price": 210000,
    "stock": 290,
    "images": [
      "assets/catalog-53f15cf7d41e4cb82ab01e0e.jpg",
      "assets/catalog-3b83947e6f42e79df3d38c86.jpg",
      "assets/catalog-b1cf7cda6c3f82758c614260.jpg",
      "assets/catalog-08798403c93d86e74dd40718.jpg",
      "assets/catalog-bcb5b8bc2a45a84537dc30af.jpg"
    ],
    "fabric": "🖊  Set đầm thiết kế từ Jacarandas \n________________________\n- Tôn dáng, dễ Mix đồ đi tiệc, đi chơi đều được\n- Hàng thiết kế từ Jacarandas, Form chuẩn\n- Chất liệu vải xô bột cực đẹp\n_________________________\nJacarandas - Thương hiệu thời trang thiết kế\n💒: Số 7 Đường Số 6 Tăng Nhơn Phú B, TP. Thủ Đức Thủ Đức",
    "sizes": [
      "M (45-51Kg)",
      "L (52-58Kg)",
      "S (Dưới 44Kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "M (45-51Kg)",
        "sku": "",
        "price": 210000,
        "stock": 96
      },
      {
        "name": "L (52-58Kg)",
        "sku": "",
        "price": 210000,
        "stock": 95
      },
      {
        "name": "S (Dưới 44Kg)",
        "sku": "",
        "price": 210000,
        "stock": 99
      }
    ],
    "sizeChartImage": "",
    "hidden": false
  },
  {
    "id": "GE-16784362780",
    "name": "Váy Dạ Thiết Kế Jacarandas V102",
    "type": "Váy",
    "price": 200000,
    "stock": 294,
    "images": [
      "assets/catalog-0932bb4da9637d8ad6f5aa8f.jpg",
      "assets/catalog-6bb60115e9e027d89a66e983.jpg",
      "assets/catalog-5ea9d6ef28d46348138fe4c2.jpg",
      "assets/catalog-6bd1103f792202cc32d5add9.jpg"
    ],
    "fabric": "🌸 VÁY THIẾT KẾ JACARANDAS🌸\nGiá: 350.000 VNĐ / Váy\n☘️ Thiết kế tôn dáng, Form váy khoẻ khoắn rất năng động\n☘️Chất vải mềm Canvas bắt form đẹp\n☘️ Hàng thiết kế từ Jacarandas\n--------------------------------------\nJacarandas - Thương hiệu thời trang thiết kế\n☎️",
    "sizes": [
      "S (Dưới 44Kg)",
      "M (45-51Kg)",
      "L (52-58Kg)"
    ],
    "colors": [
      "Mặc định"
    ],
    "color": "Mặc định",
    "variants": [
      {
        "name": "S (Dưới 44Kg)",
        "sku": "",
        "price": 200000,
        "stock": 99
      },
      {
        "name": "M (45-51Kg)",
        "sku": "",
        "price": 200000,
        "stock": 95
      },
      {
        "name": "L (52-58Kg)",
        "sku": "",
        "price": 200000,
        "stock": 100
      }
    ],
    "sizeChartImage": "assets/catalog-2756db7849d96e1847a696f6.jpg",
    "hidden": false
  }
];

if(typeof module!=='undefined'&&module.exports)module.exports=seedProducts;
