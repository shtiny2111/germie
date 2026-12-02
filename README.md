# Chạy Germie trên máy của bạn

Mở Start-Germie.cmd hoặc chạy node server.cjs trong thư mục này. Máy cần có Node.js.

- Cửa hàng: http://localhost:4173/
- Quản trị: http://localhost:4173/admin
- Nếu là lần chạy đầu tiên, cửa sổ máy chủ in tên tài khoản admin và mật khẩu ngẫu nhiên. Dùng nút Đổi mật khẩu sau khi đăng nhập.
- Muốn tắt máy chủ, nhấn Ctrl+C trong cửa sổ đang chạy. Mở lại bằng cùng lệnh.
- Mật khẩu được băm và lưu trong thư mục .local riêng của bản cài. Phiên đăng nhập hết hạn khi khởi động lại máy chủ hoặc sau tám giờ.
- Danh mục đã lưu và đơn hàng mới được đọc từ máy chủ. Bài viết, hội viên và các bản chỉnh cũ chưa đồng bộ vẫn nằm trong trình duyệt.

## Theo dõi quảng cáo

Vào Quản trị → Theo dõi quảng cáo để cấu hình Meta Pixel ID, GA4 và Google Ads.
Chế độ Kiểm thử nội bộ chỉ ghi nhật ký trên trình duyệt. Chế độ gửi chỉ nạp mã
sau khi khách đồng ý. Đơn mô phỏng không được gửi thành sự kiện Purchase.
Sau khi lưu cấu hình, tải lại cửa hàng để áp dụng. Liên kết Quyền riêng tư ở
cuối cửa hàng cho phép đổi lựa chọn. Công cụ UTM tạo liên kết theo chiến dịch.

## Ảnh sản phẩm

Vào Quản trị → Sản phẩm → thêm hoặc sửa sản phẩm → Chọn ảnh từ máy.
Mỗi sản phẩm có tối đa 10 ảnh JPEG, PNG hoặc WebP, tối đa 8 MB mỗi ảnh.
Ảnh đầu tiên là ảnh bìa. Ảnh được ghi vào .local/uploads khi lưu sản phẩm.
Gỡ ảnh chỉ tháo ảnh khỏi sản phẩm. Tệp được giữ lại để tránh xóa ảnh dùng chung.
Khi sao lưu bản đang sử dụng, giữ thư mục .local và lưu ý danh mục chỉnh sửa
vẫn nằm trong bộ nhớ của trình duyệt sử dụng địa chỉ localhost.

## SEO và tìm kiếm AI

Máy chủ tạo HTML có nội dung sẵn trên /, /danh-muc và /san-pham/<ma>.
Trong quản trị, mở SEO và tìm kiếm AI rồi Đồng bộ danh mục cho bot để cập nhật
snapshot máy chủ sau khi chỉnh sản phẩm. Snapshot nằm ở .local/public-catalog.json.
Các URL hỗ trợ kiểm tra là /robots.txt, /sitemap.xml và /catalog.json.
catalog.json là dữ liệu tham khảo của Germie, chưa phải feed đã kết nối với
Google Merchant Center hoặc ChatGPT Shopping.

Bản localhost mặc định gắn noindex. Khi đưa máy chủ lên một môi trường HTTPS
công khai, cấu hình GERMIE_PUBLIC_ORIGIN bằng tên miền thật của cửa hàng và cấu
hình hosting để bot truy cập được HTML, ảnh và sitemap. Máy chủ localhost hiện
chỉ lắng nghe loopback. Chỉ khai báo Offer và đồng bộ feed mua sắm khi có
giá, tồn kho và thông tin bán hàng đã xác minh.

## Đặt hàng độc lập, VietQR và Telegram

Đơn mới được lưu vào .local/orders.json của máy chủ và xuất hiện ở Quản trị →
Đơn hàng. Giữ thư mục .local khi sao lưu. Các đơn mô phỏng cũ trong trình
duyệt không được nhập vào danh sách đơn mới.

Quản trị → Thanh toán có cấu hình COD, chuyển khoản VietQR và phí giao hàng.
Nhập BIN 6 số, số tài khoản nhận và tên chủ tài khoản trước khi bật QR. Mỗi
đơn QR hiển thị số tiền và mã chuyển khoản riêng. Ảnh QR lấy từ VietQR.io.
Sau khi thấy tiền vào tài khoản, cập nhật trạng thái tại Quản trị → Đơn hàng.
Tích hợp POS Cake và đối soát tự động chưa được cấu hình trong bản localhost.

Bật báo đơn qua Telegram bằng bot token từ BotFather và Chat ID mà bot có
quyền gửi. Lưu rồi bấm Gửi tin thử. Bot chỉ gửi mã đơn, số tiền và phương thức
thanh toán. Token nằm trong .local/commerce.json và không được đưa vào gói ZIP.

## Menu và mạng xã hội

Vào Quản trị → Menu và mạng xã hội để thêm, sửa, gỡ và sắp thứ tự mục con.
Nhập liên kết Facebook, Instagram, TikTok hoặc Zalo chính thức. Ô trống được
ẩn ở cửa hàng. Cấu hình được lưu trong .local/navigation.json.

## Triển khai Render

Mã nguồn deploy gồm package.json, render.yaml, các tệp .cjs và dist/.
Đẩy đúng thư mục gốc này lên một repo Git được Render hỗ trợ. Tại Render,
chọn New → Blueprint và chọn repo chứa render.yaml. Blueprint tạo Node Web
Service ở Singapore cùng ổ lưu trữ bền vững 1 GB. Đây là cấu hình trả phí.

Đặt GERMIE_ADMIN_PASSWORD trong phần Environment của Render khi tạo, tối thiểu
16 ký tự. Dùng tài khoản admin tại /admin. Ứng dụng chỉ dùng mật khẩu môi trường
để khởi tạo lần đầu, lưu bản băm trên ổ dữ liệu, và không ghi mật khẩu ra log.

Kiểm tra /healthz và trang chủ sau khi deploy. Trang mới khởi tạo dùng danh mục
mẫu. Đơn hàng, ảnh tải lên và cấu hình localhost chưa được chuyển lên Render.
Không đẩy thư mục .local, storage, .env hoặc mật khẩu vào repo.
