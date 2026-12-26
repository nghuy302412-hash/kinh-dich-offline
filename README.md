# Kinh Dịch Offline

Ứng dụng web tiến bộ (PWA) để gieo quẻ và tra cứu 64 quẻ Kinh Dịch. Sau khi tải lần đầu, ứng dụng có thể dùng offline trên thiết bị.

## Cài trên iPhone/iPad

1. Mở `https://nghuy302412-hash.github.io/kinh-dich-offline/` bằng Safari.
2. Chọn **Chia sẻ** → **Thêm vào màn hình chính**.
3. Mở biểu tượng Kinh Dịch trên màn hình chính. Hãy tải trang khi có mạng ít nhất một lần trước khi dùng offline.

Nếu đường dẫn chưa mở được, chủ kho cần vào **Settings → Pages**, chọn **GitHub Actions** ở mục **Build and deployment**, sau đó chạy lại workflow **Deploy to GitHub Pages**.

## Cài trên Android

Mở cùng đường dẫn bằng Chrome, chọn **Cài đặt ứng dụng** hoặc **Thêm vào màn hình chính** trong menu trình duyệt.

## Chạy cục bộ

Tải ZIP của kho mã nguồn, giải nén rồi chạy máy chủ web tĩnh trong thư mục dự án, ví dụ:

```sh
python3 -m http.server 8000
```

Mở `http://localhost:8000`. Không mở `index.html` trực tiếp dưới dạng `file://`, vì Service Worker cần một máy chủ HTTP hoặc HTTPS.

## Kiểm tra

Workflow **App checks** kiểm tra cú pháp JavaScript bằng Node.js. Workflow **Deploy to GitHub Pages** phát hành ứng dụng từ nhánh `main`.
