# Lab 04 – Thực hành CSS Cơ Bản (Introduction to CSS)

## 1. Thông tin sinh viên
- **Họ và tên:** Nguyễn Thị Thanh Vân
- **Mã số sinh viên (MSSV):** 88243020313
- **Lớp học phần:** 26C3INF50902701
- **Học phần:** Phát triển ứng dụng Thương mại điện tử (Chương 3: CSS) – UEH
- **Giảng viên hướng dẫn:** TS. Nguyễn Mạnh Tuấn
- **GitHub Repository:** https://github.com/thanhvan291020-stack/thanhvan291020-portfolio
- **Đường dẫn GitHub Pages (Trang chủ CSS-CoBan):** https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/CSS-CoBan/
- **Đường dẫn GitHub Pages (Danh mục Lab 04):** https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/CSS-CoBan/Lab04/
- **Đường dẫn Portfolio cá nhân (bài thực hành trước đó):** https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/

---

## 2. Mục tiêu thực hiện Lab 04
Trong bài thực hành này, em hoàn thành đầy đủ 13 bài tập (Exercise 4.1 – 4.13) dựa trên bộ tài liệu chuẩn `Lab04.pdf` (*Fundamentals of Web Development*) cùng các tệp HTML/CSS mẫu và tài nguyên hình ảnh đi kèm nhằm:
- Hiểu rõ bản chất và cách phân biệt 3 phương pháp áp dụng CSS: Inline CSS, Embedded Style Sheets và External Style Sheets.
- Thành thạo các nhóm bộ chọn CSS: phần tử (Element), lớp (Class), định danh (ID), thuộc tính (Attribute), lớp giả (Pseudo-class) và bộ chọn theo ngữ cảnh phân cấp (Contextual Selectors).
- Nắm vững nguyên tắc xếp tầng (Cascade), tính kế thừa (Inheritance) và trọng số ưu tiên (Specificity) của trình duyệt.
- Vận dụng CSS Reset cùng mô hình CSS Box Model (`margin`, `border`, `padding`), kỹ thuật định dạng nền chuyển ảnh và cắt biểu tượng bằng CSS Sprite (`glyphicons-halflings.png`).
- Thiết lập kích thước chữ theo đơn vị tương đối (`rem`), nhúng font chữ ngoài từ Google Fonts (*Lobster*, *Lato*) và định dạng trình bày đoạn văn bản thẩm mỹ, dễ đọc.
- Tổ chức mã nguồn rõ ràng trong thư mục `CSS-CoBan` thuộc repository hiện có (giữ nguyên vẹn toàn bộ nội dung bài Portfolio trước đó), xây dựng trang chủ `index.html` mang dấu ấn cá nhân và triển khai trực tuyến trên GitHub Pages.

---

## 3. Cấu trúc thư mục
Toàn bộ sản phẩm bài Lab 04 được em tổ chức khoa học trong thư mục `CSS-CoBan`, tách riêng từng bài Exercise từ `Exercise01` đến `Exercise13` và lưu tập trung toàn bộ tài nguyên hình ảnh chuẩn trong `Lab04/images/` với đường dẫn tương đối (`../images/...`) hoạt động chính xác:

```text
thanhvan291020-portfolio/
├── (Các tệp và thư mục của bài Portfolio trước đó — giữ nguyên không thay đổi)
└── CSS-CoBan/
    ├── index.html                  # Trang chủ giới thiệu cá nhân, kiến thức đã học & điều hướng Lab 04
    ├── README.md                   # Tài liệu mô tả cấu trúc, nội dung thực hành và hướng dẫn truy cập
    ├── css/
    │   └── style.css               # Tệp CSS dùng chung định dạng giao diện & responsive cho trang chủ
    └── Lab04/
        ├── index.html              # Trang danh mục truy cập nhanh 13 bài Exercise của Lab 04
        ├── images/                 # Toàn bộ hình ảnh chuẩn từ file ZIP (central-park, flags, social, square, sprite...)
        ├── Exercise01/
        │   └── lab04-exercise01.html
        ├── Exercise02/
        │   └── lab04-exercise02.html       # Tự tạo dựa trên Exercise 4.1 theo hướng dẫn Lab04.pdf
        ├── Exercise03/
        │   ├── lab04-exercise03.html
        │   └── lab04-exercise03.css
        ├── Exercise04/ ... Exercise13/
        │   └── (Mỗi thư mục chứa đầy đủ tệp lab04-exerciseXX.html và lab04-exerciseXX.css tương ứng)
```

---

## 4. Mô tả chi tiết các nhóm bài tập thực hành

### Nhóm 1: Các cách nhúng CSS (Exercise 4.1 – 4.3)
- **Exercise 4.1 – Adding Styles:** Em sử dụng thuộc tính `style="..."` trực tiếp trên thẻ `<h1>` (Inline CSS) trong trang *Share Your Travels* để đổi màu chữ sang đỏ (`red`) và nền xám (`gray`).
- **Exercise 4.2 – Embedded Style Sheets:** Do file ZIP mẫu không có sẵn `lab04-exercise02.html`, em tự tạo mới từ bài 4.1, khai báo CSS trong thẻ `<style>` ở phần `<head>`, gỡ inline style để kiểm chứng độ ưu tiên, sau đó áp dụng bộ chọn nhóm `h1, h2, h3` và `body` theo nguyên tắc Cascade.
- **Exercise 4.3 – External Style Sheets:** Em tạo tệp `lab04-exercise03.css` riêng để định dạng `header, footer`, `nav`, `h1, h2, h3` và `body`, rồi liên kết với `lab04-exercise03.html` bằng thẻ `<link rel="stylesheet" href="lab04-exercise03.css" />`.

### Nhóm 2: Các bộ chọn CSS Selectors (Exercise 4.4 – 4.7)
- **Exercise 4.4 – Element, Class, and ID Selectors:** Em gắn `id="reviews"` cho tiêu đề Reviews, định dạng bằng bộ chọn cụ thể `h3#reviews` và thêm `class="first"` cho các dòng thông tin tác giả đánh giá để định dạng in nghiêng màu xám xanh.
- **Exercise 4.5 – Attribute Selectors:** Trên trang giới thiệu Canada kèm ảnh quốc kỳ và ảnh thành phố Calgary, em thực hành các cách so khớp thuộc tính `[title]`, `[title="Calgary"]`, `[title*="Calgary"]` và hoàn thiện với `[title^="Calgary"]` (tạo viền chấm xanh dương và con trỏ `help`).
- **Exercise 4.6 – Pseudo Selectors and Lists:** Em định dạng các trạng thái liên kết (`a:link`, `a:visited`, `a:hover`), đồng thời chuyển danh sách `<ul>/<li>` trong `<nav>` thành thanh menu điều hướng ngang bằng `list-style: none`, `display: inline`, `margin` và `padding`.
- **Exercise 4.7 – Contextual Selectors:** Em lần lượt thử nghiệm các bộ chọn theo cấu trúc cây tài liệu (`p`, `section p`, `div p`, `section > p`, `h3 + p`) và hoàn thiện với bộ chọn phần tử cùng cấp đứng sau `h3 ~ p` đổi màu chữ sang `#983C2A`.

### Nhóm 3: Cascade, Box Model và Background (Exercise 4.8 – 4.10)
- **Exercise 4.8 – CSS Cascade:** Em thực hành kiểm chứng tính kế thừa và thứ tự ưu tiên (Specificity) qua các quy tắc xung đột màu sắc giữa `body` (đỏ, in đậm), `div` (tím hồng), `p` (xanh lá), `.last` (xanh dương) và `#verylast` (cam, cỡ `16pt`).
- **Exercise 4.9 – Borders, Margins, and Padding:** Em thêm đoạn CSS Reset ở đầu tệp `lab04-exercise09.css` để đưa `margin`, `padding`, `border` mặc định về `0`; sau đó áp dụng Box Model (`margin: 2em`, `padding: 1.5em`, `border: solid 1px #999999`, nền `#EEEEEE`) cho khung ảnh `<figure>` và quan sát hiện tượng gộp lề dọc với `h3 + p + p`.
- **Exercise 4.10 – Background Style:** Em tạo khung chia sẻ bo góc trong `<figure>` chứa các biểu tượng mạng xã hội (`images/social/`), thêm thẻ `<span class="share"></span>` và vận dụng kỹ thuật CSS Sprite cắt đúng biểu tượng chia sẻ từ ảnh gộp `glyphicons-halflings.png` thông qua `display: inline-block` và tọa độ `background-position: -120px -72px`.

### Nhóm 4: Font chữ và Định dạng đoạn văn (Exercise 4.11 – 4.13)
- **Exercise 4.11 – CSS Font Sizes:** Em thiết lập cỡ chữ gốc `body { font-size: 100%; }` và áp dụng song song đơn vị dự phòng `px` cùng đơn vị tương đối `rem` cho `h1` (`1.5rem`), `h2` (`1.125rem`), `h3`, `p` (`1rem`) và nhóm chữ phụ `.first, figcaption, h3 + p` (`.875rem`), đồng thời kết hợp ảnh nền chuyển sắc `gray-gradient.gif`.
- **Exercise 4.12 – CSS Fonts:** Em nhúng trực tiếp hai bộ font ngoài từ Google Fonts là **Lobster** (áp dụng cho tiêu đề `h1, h2, h3`) và **Lato** (áp dụng cho văn bản `body`) thông qua thẻ `<link>` sử dụng giao thức HTTPS.
- **Exercise 4.13 – CSS Paragraphs:** Trên bài viết *Fall Colors in Calgary*, em định dạng khoảng cách đoạn văn (`margin-bottom: 0.5em`), căn lề phải (`text-align: right`) cho đoạn `#first`, thụt đầu dòng (`text-indent: 2em`) kết hợp giãn dòng (`line-height: 1.5em`) cho đoạn `#second`, cùng tiêu đề `h1` in hoa (`uppercase`), giãn chữ `10px` và đổ bóng chữ (`text-shadow`).

---

## 5. Hướng dẫn truy cập và kiểm tra bài thực hành
1. **Mở trang chủ bài Lab CSS Cơ bản:**  
   https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/CSS-CoBan/
2. **Xem từng bài Exercise:** Tại trang chủ, nhấn vào nút **"Xem 13 bài Exercise"** (hoặc mở trực tiếp trang danh mục [Lab04/index.html](https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/CSS-CoBan/Lab04/)) để truy cập lần lượt từ **Exercise 4.1** đến **Exercise 4.13**.
3. **Điều hướng quay lại thuận tiện:** Cuối mỗi trang bài tập đều có thanh điều hướng giúp quay nhanh về **Trang chủ CSS-CoBan** hoặc **Danh sách Lab 04**.
4. **Kiểm tra Portfolio cũ không bị ảnh hưởng:** Nhấn nút **"Portfolio chính"** trên thanh menu để kiểm tra trang web cá nhân trước đó vẫn hoạt động nguyên vẹn.
