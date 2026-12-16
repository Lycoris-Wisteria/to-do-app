# Báo cáo bài thực hành CI/CD

> Ảnh đặt trong `docs/images/`.

## Thông tin

- Họ tên: Võ Kiều Oanh
- Mã số sinh viên: 24521286
- Link repo: https://github.com/Lycoris-Wisteria/to-do-app
- Link website production (Vercel): https://to-do-app-oanhvk.vercel.app?_vercel_share=TfdytmeB0xJ6Tto3fMdBhjBwRjxvdZQa


## Phần 1: Website và test

- Ảnh chạy `npm test`: `docs\images\Phan_1\Kết quả npm test.png`
- Ảnh chạy `npm run test:e2e`: `docs\images\Phan_1\Kết quả npm run test_e2e.png`

## Phần 2: GitHub Actions

- Ảnh workflow xanh: `docs\images\Phan_2\Kết quả workflow GitHub Actions.png`
- Ảnh pull request bị CI báo đỏ, kèm dòng log chỉ ra test sai: `docs\images\Phan_2\Pull Request có kết quả kiểm thử thất bại.png`

`docs\images\Phan_2\Log chi tiết lỗi kiểm thử.png`

## Phần 3: Pull request và bảo vệ nhánh main

- Ảnh cấu hình bảo vệ nhánh: `docs\images\Phan_3\Cấu hình bảo vệ nhánh main.png`
- Thông báo GitHub khi push thẳng lên main: `docs\images\Phan_3\Kết quả từ chối thao tác push trực tiếp lên nhánh main.png`

- Các pull request đã merge (≥ 3):
  1. `docs\images\Phan_3\Pull Request thứ nhất.png`
  2. `docs\images\Phan_3\Pull Request thứ hai.png`
  3. `docs\images\Phan_3\Pull Request thứ ba.png`

## Phần 4: Vercel

- Link một bản preview: https://to-do-app-git-feature-doi-tieu-de-oanhvk.vercel.app
- Link bản production: https://to-do-app-oanhvk.vercel.app?_vercel_share=TfdytmeB0xJ6Tto3fMdBhjBwRjxvdZQa
- Thời gian đo được từ lúc bấm merge đến lúc production cập nhật: 8 - 9 giây

## Phần 5: Trả lời vấn đáp

#### 1.	Trong ci.yml, dòng nào quyết định khi nào workflow chạy? Bỏ needs thì chuyện gì xảy ra?  

Dòng on quyết định thời điểm workflow được kích hoạt. Trong bài thực hành, workflow được thiết lập chạy khi: có Pull Request hoặc có sự kiện push lên nhánh main.
Thuộc tính needs quy định sự phụ thuộc giữa các job. Trong bài, job e2e có needs: unit-and-build, nghĩa là chỉ được chạy khi job unit-and-build hoàn thành thành công.

Nếu bỏ needs, hai job có thể chạy song song, không cần chờ job kiểm thử và build hoàn thành. Điều này khiến E2E Test vẫn có thể chạy dù Unit Test hoặc Build đã thất bại.

#### 2.	Vì sao dùng npm ci mà không dùng npm install trên GitHub Actions? 

npm ci được sử dụng vì lệnh này cài đặt các thư viện dựa chính xác trên phiên bản đã được ghi trong file package-lock.json. So với npm install, npm ci có một số ưu điểm:
-	Đảm bảo môi trường cài đặt nhất quán giữa các lần chạy.
-	Tránh tự động thay đổi package-lock.json.
-	Thường có tốc độ cài đặt nhanh hơn trong môi trường CI.
-	Nếu package.json và package-lock.json không đồng bộ, lệnh sẽ báo lỗi thay vì tự điều chỉnh.

#### 3.	Bản preview khác bản production thế nào, người nào dùng bản nào?  

Bản preview dành cho lập trình viên, người kiểm thử hoặc người dùng thử, mục đích để kiểm tra trước bản thay đổi có lỗi hoặc ảnh hưởng đến các phần còn lại của website.
Bản production dành cho người dùng thực tế, là phiên bản chính thức sau khi các nhánh khác được merge vào main.

#### 4.	Nếu CI đỏ nhưng vẫn merge được thì cấu hình nào đang sai?  

Có thể cấu hình bảo vệ nhánh main chưa chính xác, cần kiểm tra các mục trong  ruleset:
-	Đã bật yêu cầu Pull Request trước khi merge chưa.
-	Đã bật yêu cầu status check phải thành công chưa.
-	Đã chọn đúng hai status check unit-and-build và e2e chưa.
