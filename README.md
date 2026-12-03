# Lionel Messi — eMagazine FINAL POLISHED / Cinematic Scrollytelling

## Khởi chạy
1. Giải nén ZIP, mở thư mục `messi-web-polished` bằng Visual Studio Code.
2. Nhấn chuột phải vào `index.html` → Open with Live Server (cũng có thể mở file HTML trực tiếp trên máy).
3. Cuộn trang để đọc. Mục lục và thanh tiến trình ở header; nút Hiệu ứng bật/tắt chuyển động.

## Các thay đổi FINAL POLISHED
- Header theo sketch: nền đen, nút quay lại nền cam, logo eMagazine chính giữa (chữ e màu cam); giữ tên chương hiện tại trên desktop, mục lục, bật/tắt hiệu ứng và hai thanh tiến trình. Mobile thu gọn nút thành icon. Nút quay lại dùng lịch sử trình duyệt nếu có trang/điều hướng trước; nếu không có thì về đầu trang.
- Chapter II: dùng ảnh 16:9 nguyên tỷ lệ, tiêu đề 4 dòng lớn với chữ NẶNG căn phải, chữ CỦA màu xanh; kích thước tự co theo chiều rộng. Hiệu ứng từng dòng cách nhau 0,16 giây.
- Reveal dài hơn: opacity 1,12 giây, trượt 1,35 giây, mask 1,45 giây; đoạn lắng đọng tới 1,65 giây. Stagger 0,17 giây. Điểm kích hoạt ở trong màn hình thay vì sát mép dưới. Các hiệu ứng chạy một lần để không làm gián đoạn việc đọc, trừ credit và hiệu ứng tương tác.
- Tăng thời gian chuyển ảnh/tỷ số chung kết và credit; giữ chế độ giảm chuyển động. Bỏ cập nhật parallax cho ảnh Chapter II và các artwork đã ghép chữ.
- Kiểm tra Chromium bằng nội dung nạp nội bộ ở 6 chiều rộng (320–1920 px): logo căn giữa, không chồng điều khiển, tiêu đề Chapter II nằm trong khung, không tràn ngang, đủ 15 phân đoạn. Kiểm tra reveal có trạng thái trung gian và kết thúc, mục lục, cột mốc luân lưu và chuyển sang chế độ tĩnh. Không phát hiện lỗi JavaScript. Môi trường chặn Google Fonts và điều hướng web trực tiếp nên chưa kiểm tra Live Server/font tải qua mạng.

## Các thay đổi bản FINAL trước đó
- Chapter I: tách ba đoạn văn HTML, tăng kích thước chữ (17–27 px), lề trong 18–42 px và nền gradient có độ tương phản tốt hơn.
- Chapter V: đặt nhãn chương phía trên tiêu đề trong ảnh, căn theo đúng tỷ lệ ảnh gốc. Cũng áp dụng tỷ lệ ảnh và vùng chữ an toàn cho Chapter III, IV, VI; tắt parallax trên các artwork đã ghép chữ để không xô lệch bố cục.
- Rà soát ngắt dòng, bố cục tablet/mobile, khoảng cách thẻ, trạng thái focus bàn phím và dừng pháo giấy khi rời phân đoạn hoặc tab bị ẩn.
- Kiểm tra Chromium bằng HTML/CSS/JS và ảnh nhúng nội bộ ở các kích thước 320, 390, 768, 1024, 1440 và 1920 px (không truy cập được Live Server/Google Fonts trong môi trường kiểm tra). Không thấy lỗi JavaScript, tràn ngang hoặc chữ tràn khung trong các tiêu đề/đoạn văn được kiểm tra. Đã thử cột mốc cuối chung kết, ẩn/hiện credit và chế độ đọc tĩnh trên desktop.

## Các thay đổi V3 được giữ lại
- Chapter II: bố cục tiêu đề 4 dòng lớn hơn, tỷ lệ ảnh 16:9 gốc, overlay tối có kiểm soát ở phía phải.
- Lusail: bố cục dẫn nhập lớn hơn, ảnh và chữ lấp đầy vùng giấy; bổ sung phần dẫn 90+.
- Chung kết: 7 cột mốc với ảnh toàn khung, sticky scroll, chuyển cảnh, tỷ số động, màu theo diễn biến và pháo giấy ở loạt luân lưu. Có nút chọn phút, trước/tiếp và xem lại từ đầu; không tự ép cuộn. Nếu tắt chuyển động thì hiển thị toàn bộ các mốc dạng card có ảnh.
- Credit: lớp HTML thật, tự hiện khi vào viewport và ẩn khi rời đi. Một lớp gradient che phần credit nằm sẵn trong ảnh kết gốc.
- Hiệu ứng: parallax nhẹ cho bìa/ảnh đầu chương, reveal theo hướng và theo ngữ cảnh, mask ảnh/giấy, ánh sáng vàng ở đoạn đăng quang, giảm chuyển động ở đoạn kết. Hỗ trợ prefers-reduced-motion, mobile, IntersectionObserver và cập nhật tiến trình bằng requestAnimationFrame; ảnh lazy-load có kích thước khai báo trước.

## Cấu trúc
- `index.html`: 15 phân đoạn gốc; phần chung kết nằm trong `#lusail-film`, dữ liệu mốc trong `.film-step`.
- `style.css`: UI và hiệu ứng, các quy tắc V3 ở phần cuối file.
- `script.js`: tương tác, chuyển động, mục lục và lightbox.
- `assets/`: 83 hình/texture WebP giữ từ V2. Không cần URL ảnh bên ngoài.

Font Barlow / Barlow Condensed nạp qua Google Fonts nếu có mạng, fallback Arial/Impact nếu không; font gốc chưa được cung cấp. Một số ảnh bìa/đầu chương vẫn chứa chữ có sẵn trong hình gốc. Không thêm âm thanh/video vì chưa có asset. Nội dung 2026 được giữ theo bản thiết kế, chưa được kiểm chứng (không phải xác nhận sự kiện); hai nhãn trên giao diện đã được gỡ theo yêu cầu. Credit gốc: Nguyễn Tuấn Trọng.


## Cập nhật cuối
- Cân bằng dòng của 5 câu trích dẫn, giữ hai từ cuối cùng trên một dòng; tối ưu cỡ chữ câu đầu Chapter IV.
- Gỡ hai khung chú thích 2026 khỏi giao diện, không thay đổi nội dung bài viết.

### Chapter III — sửa thứ tự xuất hiện
Ba box Chapter III dùng một bộ điều phối riêng: “Một lần nữa lỡ hẹn” → “Nỗi đau lặp lại” → “Lời chia tay và sự trở lại”. Mỗi box chờ đến vùng đọc và bắt đầu sau box trước tối thiểu 0,17 giây nếu đang hiển thị (cùng nhịp stagger với các nhóm khác; không chờ hiệu ứng trước kết thúc). Không thay đổi nội dung hoặc bố cục. Khi tắt hiệu ứng, toàn bộ nội dung hiển thị ngay. Điều hướng bằng bàn phím ưu tiên khả năng đọc.

## MOTION EDITION — nâng cấp từ SYNC
- Tất cả 8 poster chương có hiệu ứng chữ: Chapter I, II, VII, VIII mở từng dòng/nhãn; Chapter III–VI dùng mask trên artwork gốc, với 4 ảnh nền tạm đã xử lý vùng chữ. Ảnh gốc không bị ghi đè. Nền tạm chỉ là xấp xỉ, có thể có vết ảnh mờ trước lúc lớp chữ gốc mở hết; nếu chưa tải được, poster dùng fade dự phòng. 
- 30 khối nội dung có motion riêng theo chương: slide trái/phải, page reveal, shutter, lift, mở tâm, split, depth, sweep, unfold. Reveal khoảng 1,28–1,38 giây, nhịp stagger 170 ms. Chapter III vẫn theo đúng trình tự SYNC. Các mốc chung kết và credit giữ logic riêng.
- Giữ nguyên các chỉnh sửa nội dung, header, toàn bộ 83 tài nguyên cũ; bổ sung 4 ảnh nền tạm (87 tài nguyên). Có chế độ đọc tĩnh, ưu tiên reduced motion, không tạo tràn ngang từ hiệu ứng.
- Kiểm tra bằng Chromium với tài nguyên nạp nội bộ và font dự phòng: cả 8 poster kích hoạt ở 1440 và 390 px, bốn lớp artwork có trạng thái clip trung gian, nút tắt hiệu ứng hoạt động, không lỗi JS hay tràn ngang trong bài kiểm tra. Chưa kiểm tra trực tiếp qua Live Server / Google Fonts hoặc FPS trên máy người dùng.
- Bản UPDATE: giải nén vào thư mục SYNC hiện tại, ghi đè index.html, style.css, script.js và README.md; hợp nhất thư mục assets (giữ nguyên các ảnh cũ).


## MOTION FIX — Khắc phục ảnh và box không xuất hiện
Giữ nguyên HTML, CSS và 87 ảnh/texture của MOTION. Thay bộ kích hoạt reveal theo hình học vùng bố cục, không phụ thuộc vùng đã bị clip-path cắt. Khi cuộn qua, mọi khối đã đi qua đều được hiển thị. Chapter III vẫn theo thứ tự, stagger 170ms.
