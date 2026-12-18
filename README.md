# Triển khai Google Search Ads từ khóa ý định mua cao và từ khóa phủ định

> **Nhóm chuyên môn:** Quảng cáo Trả phí Đa kênh (Paid Ads & Growth) | **Kho độc lập:** `vbc-official/ads-google-search-high-intent` | **Giấy phép:** MIT

Thiết kế chiến dịch Google Search Ads nhắm đúng từ khóa có ý định mua hàng cao (High-Intent Keywords), cấu trúc nhóm quảng cáo theo chủ đề (STAG), tối ưu RSA và danh sách từ khóa phủ định chống đốt tiền.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Triển khai Google Search Ads từ khóa ý định mua cao và từ khóa phủ định** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp dịch vụ, B2B, y tế, giáo dục, bất động sản hoặc thương mại điện tử muốn bắt trọn nhu cầu khách hàng đang chủ động tìm kiếm trên Google.
- Tài khoản Google Ads đang chi nhiều tiền cho các cụm từ tìm kiếm (Search Terms) rác, hỏi thông tin miễn phí, tuyển dụng hoặc đối thủ không liên quan.
- Điểm chất lượng (Quality Score) thấp (< 6/10) khiến giá thầu CPC đắt hơn đối thủ.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ads-google-search-high-intent` để thực hiện: Triển khai Google Search Ads từ khóa ý định mua cao và từ khóa phủ định."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Triển khai Google Search Ads từ khóa ý định mua cao và từ khóa phủ định."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Triển khai Google Search Ads từ khóa ý định mua cao và từ khóa phủ định."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nguyên tắc đấu thầu và xếp hạng quảng cáo Google Ads: Ad Rank = Max CPC Bid * Quality Score (Expected CTR + Ad Relevance + Landing Page Experience) + Impact of Assets.
- Cơ chế khớp từ khóa (Keyword Match Types): Exact Match [tu khoa], Phrase Match "tu khoa", Broad Match (chỉ dùng khi kết hợp Smart Bidding đủ dữ liệu).
- Cấu trúc Responsive Search Ads (RSA): tối đa 15 Headlines và 4 Descriptions với Asset Extensions (Sitelinks, Callouts, Structured Snippets, Call).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Sản phẩm/Dịch vụ & Landing Page** | URL trang đích cụ thể cho từng nhóm dịch vụ, USP nổi bật và điểm chuyển đổi (Form, Hotline, Đặt hàng). |
| **Bộ từ khóa hạt giống & Khu vực địa lý** | Danh sách dịch vụ cốt lõi, phạm vi địa lý phục vụ (toàn quốc hay tỉnh/thành phố cụ thể) và ngôn ngữ. |
| **Ngân sách ngày & CPA mục tiêu** | Ngân sách chạy Search hàng ngày và mức giá/chuyển đổi tối đa cho phép. |
| **Dữ liệu Search Terms (nếu đã chạy)** | Báo cáo Search Terms 30 ngày gần nhất để lọc từ khóa thắng và từ khóa phủ định. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Sản phẩm/Dịch vụ & Landing Page": "<URL trang đích cụ thể cho từng nhóm dịch vụ, USP>",
  "Bộ từ khóa hạt giống & Khu vực địa lý": "<Danh sách dịch vụ cốt lõi, phạm vi địa lý phục v>",
  "Ngân sách ngày & CPA mục tiêu": "<Ngân sách chạy Search hàng ngày và mức giá/chuyể>",
  "Dữ liệu Search Terms (nếu đã chạy)": "<Báo cáo Search Terms 30 ngày gần nhất để lọc từ >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân loại từ khóa theo ý định tìm kiếm (Search Intent)
  - Ưu tiên nhóm High-Intent (Bottom of Funnel): từ khóa chứa 'báo giá', 'mua', 'thuê', 'dịch vụ', 'uy tín', 'gần đây', 'tại [Thành phố]', mã sản phẩm cụ thể.
  - Loại bỏ hoặc tách riêng nhóm Informational ('là gì', 'cách làm', 'miễn phí', 'tải về') để không làm loãng ngân sách bán hàng.

### Bước 2: Cấu trúc Ad Group theo chủ đề chặt chẽ (STAG - Single Theme Ad Groups)
  - Gom các từ khóa có cùng ý định và cùng trang đích vào 1 Ad Group (5-15 từ khóa/nhóm), tránh nhồi nhét hàng trăm từ khóa khác nhau vào 1 nhóm.
  - Khởi đầu bằng Phrase Match và Exact Match khi tài khoản chưa có >= 30 chuyển đổi/tháng; chỉ bật Broad Match khi đã chạy Target CPA/ROAS ổn định.

### Bước 3: Thiết lập Negative Keywords (Từ khóa phủ định) ngay từ ngày đầu
  - Tạo sẵn Shared Negative Keyword List gồm các nhóm: Tuyển dụng (tuyển dụng, việc làm, lương, thực tập), Miễn phí (free, crack, lậu, cũ, thanh lý), Học thuật (định nghĩa, pdf, giáo trình).
  - Kiểm tra báo cáo Search Terms mỗi 2-3 ngày trong 2 tuần đầu để bổ sung từ khóa phủ định kịp thời.

### Bước 4: Viết mẫu quảng cáo RSA tối ưu Quality Score và Ad Strength
  - Đưa từ khóa chính vào ít nhất 2-3 Headlines đầu tiên, kết hợp Headlines nêu USP/Giá/Ưu đãi và Headlines CTA rõ ràng.
  - Cài đặt đầy đủ Ad Assets (Extensions): tối thiểu 4 Sitelinks, 4 Callouts, Structured Snippets và Call Asset (nếu nhận cuộc gọi).

### Bước 5: Cấu hình Bidding, Location Options và theo dõi tối ưu
  - Trong Location Options, chọn 'Presence: People in or regularly in your targeted locations' (tránh chọn Presence or interest gây hiển thị ra nước ngoài/tỉnh khác).
  - Tắt tùy chọn 'Include Google Search Partners' và 'Include Google Display Network' trong chiến dịch Search để đảm bảo traffic sạch 100% từ Google Search.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quality Score (1-10) = Expected CTR + Ad Relevance + Landing Page Experience. Mục tiêu >= 7/10 để giảm CPC thực tế.
- Ngưỡng chuyển đổi để bật Smart Bidding (tCPA/tROAS): tối thiểu 30 chuyển đổi thực trong 30 ngày gần nhất.
- Tỷ lệ lãng phí Search Terms cho phép: < 10% chi phí rơi vào các cụm từ không liên quan sau tuần thứ 2.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Để mặc định Location là 'Presence or interest' và bật Display Network trong chiến dịch Search, gây đốt 30%-40% ngân sách vào click kém chất lượng.
- [!] Chạy Broad Match ngay từ đầu với chiến lược Maximize Clicks, khiến Google khớp sang hàng loạt từ khóa thông tin không có nhu cầu mua.
- [!] Trỏ tất cả các nhóm quảng cáo về chung một Trang chủ (Homepage) thay vì Landing Page chuyên biệt cho từng từ khóa.

### Checklist đầu ra bắt buộc
- [ ] Bảng cấu trúc chiến dịch Search Ads theo mô hình STAG (Campaign - Ad Group - Keywords - Match Type - Final URL).
- [ ] Bộ danh sách Negative Keywords dùng chung (tối thiểu 50-100 từ khóa loại trừ theo ngành).
- [ ] Bộ mẫu quảng cáo RSA (15 Headlines, 4 Descriptions) + 4 loại Ad Assets đi kèm.
- [ ] Checklist cấu hình kỹ thuật (Location Presence, tắt Display/Search Partners, Conversion Tracking).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ads-google-search-high-intent.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ads-google-search-high-intent` (Windows) hoặc `~/.gemini/config/plugins/ads-google-search-high-intent` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ads-google-search-high-intent/` vào `.agents/skills/ads-google-search-high-intent` hoặc `.claude/skills/ads-google-search-high-intent`.

### Cấu trúc tệp trong Repository
```text
ads-google-search-high-intent/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ads-google-search-high-intent/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
