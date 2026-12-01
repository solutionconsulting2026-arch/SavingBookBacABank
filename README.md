# BAC A BANK — Vay Cầm Cố Sổ Tiết Kiệm (CCSTK) — Customer Digital Journey

Hành trình số hóa trải nghiệm khách hàng cho sản phẩm **Vay cầm cố sổ tiết kiệm (Vay CCSTK)** của **Ngân hàng TMCP Bắc Á (BAC A BANK)**. 

Hệ thống được thiết kế theo chuẩn tư vấn cấp cao (Consulting-grade), giao diện ngân hàng cao cấp, kế thừa cấu trúc từ tài liệu chuẩn mực nhưng khoác lên nhận diện thương hiệu đặc trưng của BAC A BANK (Cam Bắc Á `#F26F21`, Xanh Navy `#0B2C5F`, Vàng Ánh Kim `#F7A823`).

---

## 1. Điểm nổi bật & Giá trị cốt lõi

1. **O2O (Online-to-Offline liền mạch)**: Khách hàng có thể khởi tạo trực tuyến và tiếp tục tại bất kỳ phòng giao dịch nào của Bắc Á Bank thông qua **Mã QR định danh `CCSTK-2026-000418`** mà không cần khai báo lại thông tin.
2. **Không giấy tờ & Phê duyệt tự động (STP - Straight-Through Processing)**:
   - eForm thông minh + Đọc chip CCCD qua NFC hoặc OCR đạt chuẩn C06 Bộ Công an.
   - Xác thực sinh trắc học khuôn mặt Liveness Check đạt độ khớp `98,6%` tuân thủ Quyết định 2345/QĐ-NHNN.
   - Động cơ ra quyết định tự động 7 tiêu chí (CIC Nhóm 1, AML/PEP, Danh sách đen nội bộ, Tài sản bảo đảm Core Banking, Quy tắc hạn mức LTV).
   - 3 kịch bản kết quả: **Phê duyệt tức thì (Auto-approved)**, **Chuyển thẩm định (Referred)**, hoặc **Từ chối lịch sự (Declined)**.
3. **Minh bạch xuyên suốt hành trình (Live Application Tracker)**:
   - Theo dõi tiến độ hồ sơ theo thời gian thực với cam kết SLA rõ ràng.
   - Hộp thư thông báo tích hợp SMS Brandname `BAC A BANK` và Email.
   - Trực tiếp bổ sung tài liệu trong ứng dụng khi ngân hàng yêu cầu.
4. **Ký số OTP & Giải ngân Core Banking tức thì**:
   - Bộ hợp đồng điện tử 4 tài liệu (HĐ tín dụng, HĐ cầm cố, Khế ước nhận nợ KUNN, Biên bản bàn giao STK giấy).
   - Đóng dấu chứng thư số mật mã học SHA-256.
   - Tự động phong tỏa sổ tiết kiệm trên Core Banking và giải ngân tiền vào tài khoản thanh toán trong &lt; 3 phút.

---

## 2. Hướng dẫn cài đặt & Khởi chạy (Run Steps)

Dự án phát triển bằng **React 19 + TypeScript + Vite + Tailwind CSS + Zustand + Lucide Icons**.

```bash
# 1. Cài đặt các thư viện phụ thuộc
npm install

# 2. Khởi chạy môi trường phát triển (Dev server)
npm run dev

# 3. Mở trình duyệt tại địa chỉ hiển thị trên terminal (thường là http://localhost:5173/)
```

Hoặc đóng gói sản phẩm thương mại:
```bash
npm run build
npm run preview
```

---

## 3. Bảng điều khiển Demo bí mật (Demo Scenario Controller)

Dành cho **Báo cáo viên / Giảng viên / Ban dự án** trình diễn trực tiếp cho Hội đồng quản trị và Ban điều hành BAC A BANK:

- **Phím tắt kích hoạt**: Bấm tổ hợp phím **`Shift + D`** ở bất kỳ màn hình nào.
- Hoặc bấm vào nút **`Demo [Shift+D]`** ở góc trên bên phải thanh Header.
- Bảng điều khiển cho phép:
  - Chuyển đổi qua lại giữa **5 kịch bản kinh doanh**.
  - **Tua nhanh phê duyệt (Fast-Forward)** hồ sơ qua Chi nhánh và Hội sở chính.
  - **Chuyển nhanh (Quick Jump)** đến bất kỳ bước nào (B1 đến B7).
  - **Khôi phục dữ liệu ban đầu (Reset Demo)** chỉ với 1 cú click.

---

## 4. Kịch bản & Lời thoại trình diễn (5 Demo Scripts)

### Kịch bản 1: Phê duyệt tức thì (Happy Path — 600 Triệu)
*Mục tiêu: Chứng minh trải nghiệm vay thần tốc trong dưới 3 phút cho khách hàng hiện hữu.*
1. Mở trang chủ (`#landing`), dùng thanh trượt ước tính hạn mức 600 triệu trên sổ 800 triệu (75% LTV), lãi suất 7,80%/năm. Bấm **Bắt đầu đăng ký trực tuyến**.
2. **Bước 1**: Nhập SĐT `0912 345 678`, CCCD `001188012345`, bấm **Gửi OTP**. Nhập OTP `123456`. Hệ thống chào mừng Chị Lan (CIF `BAB0045821`). Bấm Tiếp tục.
3. **Bước 2**: Chọn **Đọc chip NFC**, hệ thống kết nối C06 Bộ Công an xác thực chính chủ. Thực hiện kiểm tra Liveness khuôn mặt (khớp `98,6%`).
4. **Bước 3**: Chọn sổ `STK-2025-118742` (800 triệu). Lưu ý thông báo phong tỏa bảo đảm nhưng vẫn sinh lãi tiền gửi.
5. **Bước 4**: Điều chỉnh hạn mức 600 triệu, kỳ hạn 12 tháng, chọn tài khoản nhận `1210 0458 2101`.
6. **Bước 5**: Động cơ thẩm định chạy 7 bước kiểm tra -> Hiển thị **Phê duyệt tự động tức thì**.
7. **Bước 6**: Xem bộ 3 tài liệu hợp đồng, cuộn đọc văn bản, bấm **Ký số điện tử bằng OTP** (`123456`) -> Xuất hiện con dấu chứng thư số BAC A BANK.
8. **Bước 7**: Hệ thống mô phỏng 4 bước hạch toán Core Banking -> Pháo hoa chúc mừng giải ngân thành công, tải hợp đồng PDF và đánh giá 5 sao.

---

### Kịch bản 2: Khoản vay lớn chuyển thẩm định Chi nhánh & Hội sở (1,5 Tỷ)
*Mục tiêu: Minh bạch quy trình phân cấp tín dụng theo hạn mức & vai trò của Tracker.*
1. Mở bảng demo (`Shift + D`), chọn **Kịch bản 2: Thẩm định Chi nhánh & Hội sở (1,5 Tỷ)**.
2. Khoản vay được nâng lên 1,5 tỷ đồng (kết hợp 2 sổ và sổ bên thứ ba).
3. Tại **Bước 5**, hệ thống thông báo: **Hồ sơ được chuyển thẩm định tại đơn vị kinh doanh**.
4. Bấm **Xem Trạng Thái Tại Hồ Sơ Của Tôi**: Timeline hiển thị trạng thái đang thẩm định tại Chi nhánh Hà Nội và Ban Thẩm định Hội sở chính (vượt ngưỡng 1 tỷ đồng) kèm SLA dự kiến.
5. Bấm nút **Tua nhanh phê duyệt** trên bảng Demo -> Hồ sơ chuyển sang trạng thái đã phê duyệt -> Khách hàng tiếp tục ký hợp đồng số.

---

### Kịch bản 3: Yêu cầu bổ sung chứng từ mục đích vay vốn
*Mục tiêu: Thể hiện khả năng tương tác hai chiều không cần đến quầy.*
1. Mở bảng demo (`Shift + D`), chọn **Kịch bản 3: Yêu cầu bổ sung chứng từ**.
2. Mở **Hồ sơ của tôi** (Tracker), banner cảnh báo xuất hiện: *"Ngân hàng yêu cầu bổ sung chứng từ mục đích vay vốn để hoàn tất phê duyệt"*.
3. Chọn tệp hóa đơn `Hoa_don_mua_sam_noi_that.pdf` và bấm **Tải lên chứng từ bổ sung**.
4. Tracker cập nhật: *"Đã nhận chứng từ bổ sung. Hồ sơ đang tiếp tục thẩm định!"* và tự động mở khóa bước phê duyệt.

---

### Kịch bản 4: Từ chối do nợ quá hạn CIC Nhóm 3
*Mục tiêu: Thể hiện việc quản trị rủi ro tự động và cách xử lý tinh tế với khách hàng.*
1. Mở bảng demo (`Shift + D`), chọn **Kịch bản 4: Từ chối do nợ quá hạn CIC Nhóm 3**.
2. Đến **Bước 5** (Thẩm định tự động), bước kiểm tra CIC chuyển màu đỏ: *"Phát hiện nợ quá hạn Nhóm 3 tại TCTD khác"*.
3. Thẻ kết quả hiển thị thông điệp lịch sự và gợi ý: **Yêu cầu Chuyên viên tư vấn hỗ trợ lại**.
4. Khách hàng bấm gửi yêu cầu -> Hệ thống ghi nhận và hẹn liên hệ lại trong vòng 30 phút.

---

### Kịch bản 5: Trải nghiệm O2O (Lưu & Tiếp tục tại quầy)
*Mục tiêu: Thể hiện cam kết chuyển đổi số liên kênh không gián đoạn.*
1. Tại **Bước 4** (Thiết lập khoản vay), bấm nút **Lưu & Tiếp tục tại quầy (O2O)**.
2. Hộp thoại đặt lịch xuất hiện: Khách hàng chọn Chi nhánh Hà Nội - PGD Lý Thường Kiệt, chọn ngày hẹn và khung giờ tiếp đón.
3. Bấm **Xác nhận đặt lịch hẹn** -> Hệ thống tạo mã QR tiếp nhận kèm mã hồ sơ `CCSTK-2026-000418`.
4. Tin nhắn SMS gửi đến khách hàng: *"Mang theo CCCD, giao dịch viên quét mã QR sẽ mở lại đúng hồ sơ này mà không cần khai báo lại"*.
5. Khách hàng cũng có thể bấm **Tiếp tục làm trực tuyến ngay** để quay trở lại quy trình bất kỳ lúc nào với toàn bộ dữ liệu được bảo lưu.

---

## 5. Dữ liệu hạt giống (Seed Data)

- **Khách hàng**: Nguyễn Thị Lan, CCCD `001188012345`, SĐT `0912 345 678`, CIF `BAB0045821`, Tài khoản thanh toán `1210 0458 2101`.
- **Sổ tiết kiệm Core Banking**:
  - `STK-2025-118742`: 12 tháng, 800.000.000 ₫, 5,80%/năm (Đủ điều kiện).
  - `STK-2026-004519`: 6 tháng, 350.000.000 ₫, 5,10%/năm (Đủ điều kiện).
  - `STK-2025-097310`: 3 tháng, 120.000.000 ₫, 4,20%/năm (Không khả dụng: còn &lt; 30 ngày).
  - `STK-2024-066201`: 24 tháng, 1.500.000.000 ₫ (Không khả dụng: đang phong tỏa).
  - Hỗ trợ thêm sổ giấy OCR (`STK-2026-009941`) và sổ người thân bên thứ 3 (`STK-2025-883192`).
- **Mã OTP thử nghiệm toàn hệ thống**: `123456`.
