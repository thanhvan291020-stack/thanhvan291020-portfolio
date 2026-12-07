# JavaScript Labs

Bài thực hành JavaScript của học phần **Phát triển ứng dụng thương mại điện tử**, gồm **29 Exercise** trong Lab 08, Lab 09 và Lab 10.

## 1. Thông tin sinh viên

- **Họ và tên:** Nguyễn Thị Thanh Vân
- **Mã số sinh viên (MSSV):** 88243020313
- **Lớp học phần:** 26C3INF50902701
- **Học phần:** Phát triển ứng dụng Thương mại điện tử (Chương 4: JavaScript) – UEH
- **Giảng viên hướng dẫn:** TS. Nguyễn Mạnh Tuấn
- **GitHub Repository:** https://github.com/thanhvan291020-stack/thanhvan291020-portfolio
- **Đường dẫn GitHub Pages (Trang chủ JavaScript-Labs):** https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/JavaScript-Labs/
- **Đường dẫn GitHub Pages (Danh mục Lab 08):** https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/JavaScript-Labs/Lab08/
- **Đường dẫn GitHub Pages (Danh mục Lab 09):** https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/JavaScript-Labs/Lab09/
- **Đường dẫn GitHub Pages (Danh mục Lab 10):** https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/JavaScript-Labs/Lab10/
- **Đường dẫn Bài thực hành trước đó (CSS cơ bản – Lab 04):** https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/CSS-CoBan/

## 2. Mục tiêu

- **Lab 08** gồm 11 bài về cách chạy và nhúng JavaScript, Console, đối tượng dựng sẵn, mảng, hàm và đối tượng tự tạo.
- **Lab 09** gồm 8 bài về chọn và cập nhật DOM, sự kiện chuột, vòng đời tải trang và kiểm tra biểu mẫu.
- **Lab 10** gồm 10 bài về jQuery selectors, sự kiện, chèn phần tử, animation và tải dữ liệu JSON bằng GET. Bài cuối dùng jqXHR để xử lý các trạng thái thành công và lỗi.

## 3. Cấu trúc thư mục

```text
JavaScript-Labs/
├── index.html              Trang chủ, thông tin sinh viên và danh mục ba Lab
├── README.md               Hướng dẫn đọc, chạy và triển khai bài
├── css/                    Giao diện các trang danh mục, điều hướng và thư viện CSS
├── fonts/                  Phông chữ Noto Sans và biểu tượng Font Awesome
├── images/                 Ảnh đại diện và ảnh dùng ở cấp dự án
├── js/                     Bản jQuery 3.1.1 dùng chung
├── Lab08/
│   ├── index.html          Danh mục 8.1–8.11
│   └── Exercise01/…Exercise11/
├── Lab09/
│   ├── index.html          Danh mục 9.1–9.8
│   └── Exercise01/…Exercise08/
└── Lab10/
    ├── index.html          Danh mục 10.1–10.10
    ├── data/cities.json    Dữ liệu mẫu để thử yêu cầu GET
    └── Exercise01/…Exercise10/
```

Trang trình bày có tên dạng `Exercise 8.1.html`. Các tệp `labXX-walkthroughYY.html` và mã đi kèm được dùng để đối chiếu ví dụ trong từng bài. CSS và ảnh giống nhau được dùng chung theo Lab khi các đường dẫn có thể cập nhật an toàn. Tài nguyên đặc thù, như quốc kỳ của Exercise 8.11, nằm ở thư mục bài sử dụng chúng.

## 4. Cách chạy và kiểm tra trên máy

1. Giải nén toàn bộ gói mã nguồn. Trong VS Code, mở thư mục chứa `JavaScript-Labs`.
2. Mở `JavaScript-Labs/index.html` bằng Live Server. Có thể chạy lệnh dưới đây **từ thư mục chứa** `JavaScript-Labs`, rồi truy cập [trang chủ cục bộ](http://localhost:8000/JavaScript-Labs/index.html).

   ```bash
   python -m http.server 8000
   ```

3. Từ trang chủ, mở Lab 08, Lab 09 hoặc Lab 10. Trong mỗi bài có link sang bài liền kề, danh mục Lab và trang chủ.
4. Trên mỗi Exercise, dùng phần **Kết quả** để thử thao tác. Nếu có nút xem hình, bấm để mở ảnh minh chứng và dùng **Thu hình** để trở về phần hướng dẫn.
5. Với 8.1 và 8.4, dùng cài đặt DevTools để tạm tắt JavaScript rồi tải lại. Bật JavaScript trước khi chuyển sang bài khác. Ở 8.5 và 9.6, mở Console hoặc Sources để xem thông báo và đặt breakpoint.
6. Hai bài 10.9 và 10.10 cần được mở qua HTTP(S) để yêu cầu GET đọc được tệp JSON. Bấm **Consume Web Service** để xem danh sách. Ở 10.10, bấm **Mở chế độ kiểm tra lỗi**, sau đó bấm lại nút tải để chạy nhánh `fail()`. Chọn **Về chế độ tải dữ liệu** để chạy lại nhánh thành công.

## 5. Danh sách bài tập

Các liên kết tương đối dưới đây mở tệp trên GitHub để xem mã. Để chạy bài, dùng trang danh mục trên GitHub Pages hoặc máy cục bộ.

### Lab 08 – Language Foundations

| Exercise | Nội dung và cách quan sát |
| --- | --- |
| [8.1 – Enabling/Disabling JavaScript](Lab08/Exercise01/Exercise%208.1.html) | Em mở cùng một trang khi JavaScript bật và khi JavaScript tắt để so sánh hai trạng thái. Thông báo do mã JavaScript tạo chỉ xuất hiện khi trình duyệt cho phép chạy script. |
| [8.2 – Embedded JavaScript](Lab08/Exercise02/Exercise%208.2.html) | Em đặt alert() trong phần head ở ví dụ nhúng và thử mở lại hộp thoại trên trang trình bày. Hộp thoại hiển thị Hello World! và có thể đóng bằng nút OK. |
| [8.3 – External JavaScript](Lab08/Exercise03/Exercise%208.3.html) | Em tách mã JavaScript ra thành hello.js rồi dùng thuộc tính src để liên kết tệp. Trang hiển thị dòng chữ từ tệp JavaScript cùng giá trị Count. |
| [8.4 – Using Noscript](Lab08/Exercise04/Exercise%208.4.html) | Em thêm thẻ <noscript> và tải lại trang sau khi thay đổi cài đặt JavaScript. Thông báo dự phòng xuất hiện khi JavaScript bị tắt. |
| [8.5 – Using Browser Console](Lab08/Exercise05/Exercise%208.5.html) | Em dùng Console để truy vấn biến, quan sát lỗi viết sai document và thử console.log(), console.warn(), console.error(). Console hiển thị lỗi minh họa và phân biệt các nhóm thông báo. |
| [8.6 – Using Built-in JavaScript Objects](Lab08/Exercise06/Exercise%208.6.html) | Em khởi tạo và dùng các đối tượng dựng sẵn để thao tác với chuỗi và giá trị ngày giờ. Khối kết quả in ra các giá trị để đối chiếu cách mỗi thao tác hoạt động. |
| [8.7 – Arrays](Lab08/Exercise07/Exercise%208.7.html) | Em dùng mảng lưu tên các ngày và dùng vòng lặp để xây dựng một bảng lịch. Bảng hiển thị hàng tiêu đề và các ô ngày theo thứ tự. |
| [8.8 – JavaScript Functions](Lab08/Exercise08/Exercise%208.8.html) | Em định nghĩa hàm, thử giá trị trả về và quan sát phạm vi của biến. Các lần gọi hàm tạo đầu ra theo tham số và phạm vi biến tương ứng. |
| [8.9 – Functions as Objects](Lab08/Exercise09/Exercise%208.9.html) | Em thử gán hàm cho biến và truyền hàm vào hàm khác khi tính thuế. Kết quả tính cho thấy hàm có thể được gọi hoặc truyền như một giá trị. |
| [8.10 – Creating JavaScript Objects](Lab08/Exercise10/Exercise%208.10.html) | Em tạo đối tượng bằng object literal và hàm tạo, rồi đọc các thuộc tính. Trang hiển thị dữ liệu lấy từ các đối tượng đã khởi tạo. |
| [8.11 – Arrays of Objects](Lab08/Exercise11/Exercise%208.11.html) | Em duyệt mảng đối tượng và dùng thuộc tính động để lấy thông tin từng mục. Các mục được tạo từ dữ liệu mảng, kèm hình quốc kỳ tương ứng. |

### Lab 09 – DOM and Events

| Exercise | Nội dung và cách quan sát |
| --- | --- |
| [9.1 – Basic DOM Selection](Lab09/Exercise01/Exercise%209.1.html) | Em dùng ID, tên thẻ và bộ chọn CSS để lấy phần tử DOM và thay đổi thuộc tính. Trang cho thấy phần tử được chọn thay đổi theo yêu cầu của từng thao tác. |
| [9.2 – DOM Family Relations](Lab09/Exercise02/Exercise%209.2.html) | Em truy xuất nút cha, nút con và nút cùng cấp, sau đó duyệt childNodes. Các nút phần tử trong vùng thử được đổi màu để quan sát quan hệ DOM. |
| [9.3 – Modifying the DOM](Lab09/Exercise03/Exercise%209.3.html) | Em dùng JavaScript tạo đoạn văn rồi xóa một mục trong danh sách biểu tượng. Đoạn văn mới xuất hiện và danh sách còn ba mục. |
| [9.4 – Simple Event Handling](Lab09/Exercise04/Exercise%209.4.html) | Em gắn sự kiện chuột cho ảnh và kết hợp thay đổi lớp CSS với chuyển cảnh. Ảnh phản hồi khi di chuột vào, rời ảnh hoặc tương tác theo hướng dẫn. |
| [9.5 – Responding to Load Events](Lab09/Exercise05/Exercise%209.5.html) | Em so sánh việc truy xuất DOM sớm với việc xử lý sau sự kiện load. Khi trang tải xong, mã có thể lấy phần tử và gắn sự kiện vào ảnh. |
| [9.6 – Debugging Events](Lab09/Exercise06/Exercise%209.6.html) | Em đặt breakpoint để theo dõi thời điểm xử lý và thử sự kiện của nút trên trang. DevTools cho phép quan sát luồng thực thi và đối chiếu kết quả sau khi tiếp tục chạy. |
| [9.7 – Working with Forms](Lab09/Exercise07/Exercise%209.7.html) | Em lắng nghe focus và blur để đổi trạng thái trực quan của trường nhập. Ô nhập được làm nổi bật khi nhận tiêu điểm và đổi lại khi rời ô. |
| [9.8 – Form Validation](Lab09/Exercise08/Exercise%209.8.html) | Em xử lý sự kiện submit, kiểm tra ô văn bản và mật khẩu, rồi hiển thị lỗi trong vùng thông báo. Khi còn trường trống, biểu mẫu dừng gửi và chỉ rõ trường cần điền. |

### Lab 10 – jQuery

| Exercise | Nội dung và cách quan sát |
| --- | --- |
| [10.1 – Set Up jQuery](Lab10/Exercise01/Exercise%2010.1.html) | Em nhúng jQuery theo mẫu bài học. Gói nộp tải bản jQuery 3.1.1 đi kèm để chạy ổn định. Trang ví dụ tải thư viện và hiển thị nội dung mẫu để tiếp tục các bài dùng bộ chọn. |
| [10.2 – Basic Selectors](Lab10/Exercise02/Exercise%2010.2.html) | Em chọn phần tử theo ID, tên thẻ và lớp, rồi thử đọc hoặc thay đổi giá trị, nội dung và CSS. Các phần tử đích thay đổi khi áp dụng lệnh trong ví dụ. |
| [10.3 – Advanced Selectors](Lab10/Exercise03/Exercise%2010.3.html) | Em thực hành bộ chọn biểu mẫu và dùng phương thức lọc để thu hẹp tập phần tử. Các nhóm trường nhập được chọn theo điều kiện của bài. |
| [10.4 – jQuery Listeners](Lab10/Exercise04/Exercise%2010.4.html) | Em gắn trình lắng nghe với jQuery và thử nhiều sự kiện trên ảnh. Ảnh thay đổi trạng thái khi con trỏ vào hoặc rời vùng tương tác. |
| [10.5 – Inserting DOM Elements](Lab10/Exercise05/Exercise%2010.5.html) | Em tạo và chèn phần tử vào cây DOM bằng các phương thức của jQuery. Nội dung hoặc hình ảnh mới xuất hiện tại vị trí được chỉ định. |
| [10.6 – Simple jQuery Animation](Lab10/Exercise06/Exercise%2010.6.html) | Em dùng các phương thức fade và slide để điều khiển ảnh bằng các nút thử. Ảnh chuyển giữa hai trạng thái hiển thị và ẩn với hiệu ứng mờ hoặc trượt. |
| [10.7 – More jQuery Animation](Lab10/Exercise07/Exercise%2010.7.html) | Em tạo khung xem trước khi đưa chuột lên ảnh và cập nhật vị trí theo con trỏ. Khung xem trước xuất hiện cạnh ảnh và biến mất khi rời chuột. |
| [10.8 – Complex Animations](Lab10/Exercise08/Exercise%2010.8.html) | Em nối các lần animate() để nhiều thuộc tính CSS thay đổi theo từng chặng. Vùng minh họa đổi trạng thái theo chuỗi hiệu ứng đã thiết lập. |
| [10.9 – GET Requests](Lab10/Exercise09/Exercise%2010.9.html) | Em dùng $.get() đọc JSON rồi duyệt dữ liệu để tạo danh sách thành phố. Khi bấm Consume Web Service, danh sách hiện ra. Bản nộp đọc dữ liệu JSON mẫu đi kèm. |
| [10.10 – jqXHR Handling](Lab10/Exercise10/Exercise%2010.10.html) | Em dùng done(), fail() và always() để hiển thị kết quả, báo lỗi và kết thúc trạng thái tải. Chế độ thường hiển thị danh sách. Chế độ kiểm tra lỗi phát thông báo và vẫn kết thúc trạng thái tải. |

## 6. GitHub Pages

Đưa nguyên thư mục `JavaScript-Labs/` vào cấp gốc của repository học phần hiện có. Giữ tên thư mục cùng chữ hoa và dấu gạch nối. Kiểm tra cấu hình **Settings → Pages** của repository và dùng nguồn xuất bản đang phục vụ bài CSS. Nếu nguồn hiện tại là nhánh `main` và thư mục `/ (root)`, chỉ cần cập nhật mã vào đúng nhánh đó.

Các địa chỉ dưới đây hoạt động sau khi phiên bản chứa thư mục JavaScript-Labs xuất bản thành công.

| Trang | Đường dẫn |
| --- | --- |
| Trang chủ | [JavaScript Labs](https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/JavaScript-Labs/) |
| Danh mục Lab 08 | [Language Foundations](https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/JavaScript-Labs/Lab08/) |
| Danh mục Lab 09 | [DOM and Events](https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/JavaScript-Labs/Lab09/) |
| Danh mục Lab 10 | [jQuery](https://thanhvan291020-stack.github.io/thanhvan291020-portfolio/JavaScript-Labs/Lab10/) |

Sau khi xuất bản, mở trang trong cửa sổ ẩn danh để kiểm tra quyền truy cập. Thử một lượt từ trang chủ đến ba danh mục, qua các điểm nối 8.11 → 9.1 và 9.8 → 10.1, rồi kiểm tra hai bài GET. Nộp kèm Word minh chứng, URL repository và URL trang chủ theo yêu cầu học phần.

## 7. Tài liệu và dữ liệu thực hành

- Các thư mục ví dụ Lab 08, Lab 09 và Lab 10 bám theo ba gói mẫu do giảng viên cung cấp.
- jQuery 3.1.1 lấy từ gói mẫu Lab 10. Một số giao diện mẫu dùng Bootstrap 3.3.5 và Font Awesome 4.4.0.
- `cities.json` là dữ liệu mẫu cục bộ dựa trên những tên thành phố thấy trong ảnh minh chứng gốc. Hai bài GET dùng chính tệp này để chạy trên GitHub Pages qua HTTPS. Chế độ thử lỗi của 10.10 chủ động gọi một đường dẫn 404 để minh họa xử lý lỗi.

