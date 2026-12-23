# A00 MASTER

Nền tảng học tập A00 (Toán – Vật lí – Hóa học), chạy trên trình duyệt và tương thích màn hình điện thoại.

## Tính năng hiện có
- Dashboard theo dõi tiến độ học và số câu đã làm.
- Chọn môn, xem bài học mẫu và nội dung cốt lõi.
- Ngân hàng câu hỏi mẫu có đáp án, giải thích và chấm điểm tức thì.
- Thư viện công thức.
- Lưu tiến độ trên thiết bị bằng `localStorage`.
- Giao diện responsive, không cần tài khoản hay API key để chạy bản đầu.

## Yêu cầu
- Node.js 20 trở lên
- npm

## Chạy trên máy
```bash
npm install
npm run dev
```
Mở địa chỉ local mà Vite hiển thị.

## Build production
```bash
npm run build
npm run preview
```
Thư mục deploy là `dist/`.

## Đưa lên GitHub
1. Tạo repository mới tại https://github.com/new
2. Giải nén ZIP này.
3. Trong thư mục dự án, chạy:
```bash
git init
git add .
git commit -m "Initial A00 MASTER learning platform"
git branch -M main
git remote add origin https://github.com/TEN_TAI_KHOAN/TEN_REPOSITORY.git
git push -u origin main
```
Thay URL remote bằng URL repository của bạn.

## Deploy bằng Vercel
1. Đẩy source lên GitHub.
2. Vào https://vercel.com/ và import repository.
3. Framework preset: Vite; Build command: `npm run build`; Output directory: `dist`.

## Lưu ý về dữ liệu
Đây là bản MVP có nội dung học mẫu và câu hỏi minh họa, chưa phải bộ dữ liệu đầy đủ toàn bộ chương trình lớp 10–12. Cần bổ sung, đối chiếu nội dung theo chương trình GDPT 2018 và sách giáo khoa đang học trước khi dùng làm nguồn ôn thi chính thức.

## Bảo mật và AI
Bản này chưa kết nối AI hoặc backend. Khi bổ sung AI, hãy gọi API qua backend/server function và lưu API key trong secret manager; không commit khóa bí mật vào GitHub.
