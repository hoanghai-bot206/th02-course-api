# TH02 – DANH SÁCH HỌC LIỆU REST API

## 1. Giới thiệu

**Tên bài thực hành:** TH02 – Ứng dụng danh sách học liệu lấy từ REST API.

**Tên ứng dụng:** Course API – Danh sách học liệu.

**Mô tả:** Ứng dụng được xây dựng bằng React Native và Expo, cho phép lấy dữ liệu học liệu từ REST API, hiển thị danh sách, tìm kiếm và xử lý trạng thái tải dữ liệu hoặc lỗi kết nối.

## 2. Danh sách chức năng

### Đã thực hiện

-  Gọi REST API để lấy danh sách học liệu.
-  Hiển thị danh sách bằng FlatList.
-  Hiển thị trạng thái Loading khi tải dữ liệu.
-  Hiển thị thông báo khi xảy ra lỗi kết nối.
-  Tìm kiếm học liệu theo tiêu đề.
-  Tìm kiếm học liệu theo nội dung mô tả.
-  Hiển thị thông báo khi không có kết quả.
-  Có nút Tải lại / Thử lại dữ liệu.
-  Kiểm tra dữ liệu JSON trả về từ API.

### Chưa thực hiện

- Chưa có chức năng đăng nhập và quản lý tài khoản.
- Chưa có chức năng thêm, sửa, xóa học liệu.

## 3. Công nghệ sử dụng

- React Native.
- Expo.
- JavaScript.
- React Hooks: useState, useEffect, useMemo.
- Fetch API.
- FlatList.
- REST API.

### API sử dụng

JSONPlaceholder – Posts API:

https://jsonplaceholder.typicode.com/posts?_limit=24

Các trường dữ liệu sử dụng:

| Trường | Mô tả |
|---|---|
| id | Mã học liệu |
| userId | Mã người đăng |
| title | Tiêu đề học liệu |
| body | Nội dung mô tả |

## 4. Cấu trúc thư mục

```text
th02-course-api/
│
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
│
└── src/
    ├── api/
    │   └── coursesApi.js
    │
    └── components/
        └── CourseCard.js
```

## 5. Hướng dẫn cài đặt và chạy chương trình

### Bước 1: Cài đặt thư viện

```bash
npm install
```

### Bước 2: Khởi chạy ứng dụng

```bash
npx expo start
```

### Bước 3: Mở ứng dụng

- Sử dụng Expo Go trên điện thoại Android.
- Quét mã QR được hiển thị trong Terminal.
- Đảm bảo điện thoại có kết nối Internet để lấy dữ liệu từ API.

### Môi trường thực hiện

- Hệ điều hành: Windows.
- Trình soạn thảo: Visual Studio Code.
- Nền tảng: React Native + Expo.
- Thiết bị kiểm thử: [Điền thiết bị thực tế đã sử dụng].

## 6. Kiểm thử và kết quả

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng khi có Internet | PASS |
| 2 | Tải danh sách 24 học liệu từ API | PASS |
| 3 | Tìm kiếm học liệu có kết quả | PASS |
| 4 | Tìm kiếm không có kết quả | PASS |
| 5 | Tắt Internet và nhấn Tải lại | PASS |
| 6 | Bật Internet và nhấn Thử lại | PASS |
| 7 | Kéo danh sách xuống để tải lại | PASS |

*Lưu ý: Sau khi kiểm thử thực tế, thay CHƯA THỬ bằng PASS hoặc FAIL đúng với kết quả.*

## 7. Ghi chú quá trình học với PLAI

Trong quá trình thực hiện bài thực hành TH02, em đã sử dụng PLAI để tìm hiểu cách xây dựng ứng dụng React Native kết nối với REST API.

Một số kiến thức đã tìm hiểu:

- Cách sử dụng async/await để xử lý bất đồng bộ.
- Cách sử dụng fetch() để gửi yêu cầu đến API.
- Cách kiểm tra response.ok và chuyển đổi dữ liệu JSON.
- Cách sử dụng useState để quản lý trạng thái loading, error và courses.
- Cách sử dụng FlatList để hiển thị danh sách.
- Cách sử dụng filter() để tìm kiếm dữ liệu.

Sau khi nhận được gợi ý từ PLAI, em đã tự viết và điều chỉnh mã nguồn, chạy thử ứng dụng và kiểm tra các trạng thái tải dữ liệu, tìm kiếm và xử lý lỗi kết nối.

## 8. Kết luận

Qua bài thực hành TH02, em đã hiểu cách xây dựng ứng dụng React Native sử dụng REST API để lấy và hiển thị dữ liệu.

Đồng thời, em đã thực hành xử lý bất đồng bộ, quản lý trạng thái Loading/Error, tìm kiếm dữ liệu và tải lại khi xảy ra lỗi kết nối.#
