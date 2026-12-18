#!/usr/bin/env python3
"""Python runner and input validator for ads-google-search-high-intent."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "132",
  "slug": "ads-google-search-high-intent",
  "title": "Triển khai Google Search Ads từ khóa ý định mua cao và từ khóa phủ định",
  "description": "Thiết kế chiến dịch Google Search Ads nhắm đúng từ khóa có ý định mua hàng cao (High-Intent Keywords), cấu trúc nhóm quảng cáo theo chủ đề (STAG), tối ưu RSA và danh sách từ khóa phủ định chống đốt tiền.",
  "category": "Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Sản phẩm/Dịch vụ & Landing Page",
      "detail": "URL trang đích cụ thể cho từng nhóm dịch vụ, USP nổi bật và điểm chuyển đổi (Form, Hotline, Đặt hàng)."
    },
    {
      "field": "Bộ từ khóa hạt giống & Khu vực địa lý",
      "detail": "Danh sách dịch vụ cốt lõi, phạm vi địa lý phục vụ (toàn quốc hay tỉnh/thành phố cụ thể) và ngôn ngữ."
    },
    {
      "field": "Ngân sách ngày & CPA mục tiêu",
      "detail": "Ngân sách chạy Search hàng ngày và mức giá/chuyển đổi tối đa cho phép."
    },
    {
      "field": "Dữ liệu Search Terms (nếu đã chạy)",
      "detail": "Báo cáo Search Terms 30 ngày gần nhất để lọc từ khóa thắng và từ khóa phủ định."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân loại từ khóa theo ý định tìm kiếm (Search Intent)",
      "actions": [
        "Ưu tiên nhóm High-Intent (Bottom of Funnel): từ khóa chứa 'báo giá', 'mua', 'thuê', 'dịch vụ', 'uy tín', 'gần đây', 'tại [Thành phố]', mã sản phẩm cụ thể.",
        "Loại bỏ hoặc tách riêng nhóm Informational ('là gì', 'cách làm', 'miễn phí', 'tải về') để không làm loãng ngân sách bán hàng."
      ]
    },
    {
      "stepTitle": "Cấu trúc Ad Group theo chủ đề chặt chẽ (STAG - Single Theme Ad Groups)",
      "actions": [
        "Gom các từ khóa có cùng ý định và cùng trang đích vào 1 Ad Group (5-15 từ khóa/nhóm), tránh nhồi nhét hàng trăm từ khóa khác nhau vào 1 nhóm.",
        "Khởi đầu bằng Phrase Match và Exact Match khi tài khoản chưa có >= 30 chuyển đổi/tháng; chỉ bật Broad Match khi đã chạy Target CPA/ROAS ổn định."
      ]
    },
    {
      "stepTitle": "Thiết lập Negative Keywords (Từ khóa phủ định) ngay từ ngày đầu",
      "actions": [
        "Tạo sẵn Shared Negative Keyword List gồm các nhóm: Tuyển dụng (tuyển dụng, việc làm, lương, thực tập), Miễn phí (free, crack, lậu, cũ, thanh lý), Học thuật (định nghĩa, pdf, giáo trình).",
        "Kiểm tra báo cáo Search Terms mỗi 2-3 ngày trong 2 tuần đầu để bổ sung từ khóa phủ định kịp thời."
      ]
    },
    {
      "stepTitle": "Viết mẫu quảng cáo RSA tối ưu Quality Score và Ad Strength",
      "actions": [
        "Đưa từ khóa chính vào ít nhất 2-3 Headlines đầu tiên, kết hợp Headlines nêu USP/Giá/Ưu đãi và Headlines CTA rõ ràng.",
        "Cài đặt đầy đủ Ad Assets (Extensions): tối thiểu 4 Sitelinks, 4 Callouts, Structured Snippets và Call Asset (nếu nhận cuộc gọi)."
      ]
    },
    {
      "stepTitle": "Cấu hình Bidding, Location Options và theo dõi tối ưu",
      "actions": [
        "Trong Location Options, chọn 'Presence: People in or regularly in your targeted locations' (tránh chọn Presence or interest gây hiển thị ra nước ngoài/tỉnh khác).",
        "Tắt tùy chọn 'Include Google Search Partners' và 'Include Google Display Network' trong chiến dịch Search để đảm bảo traffic sạch 100% từ Google Search."
      ]
    }
  ],
  "rules": [
    "Quality Score (1-10) = Expected CTR + Ad Relevance + Landing Page Experience. Mục tiêu >= 7/10 để giảm CPC thực tế.",
    "Ngưỡng chuyển đổi để bật Smart Bidding (tCPA/tROAS): tối thiểu 30 chuyển đổi thực trong 30 ngày gần nhất.",
    "Tỷ lệ lãng phí Search Terms cho phép: < 10% chi phí rơi vào các cụm từ không liên quan sau tuần thứ 2."
  ],
  "pitfalls": [
    "Để mặc định Location là 'Presence or interest' và bật Display Network trong chiến dịch Search, gây đốt 30%-40% ngân sách vào click kém chất lượng.",
    "Chạy Broad Match ngay từ đầu với chiến lược Maximize Clicks, khiến Google khớp sang hàng loạt từ khóa thông tin không có nhu cầu mua.",
    "Trỏ tất cả các nhóm quảng cáo về chung một Trang chủ (Homepage) thay vì Landing Page chuyên biệt cho từng từ khóa."
  ],
  "checklist": [
    "Bảng cấu trúc chiến dịch Search Ads theo mô hình STAG (Campaign - Ad Group - Keywords - Match Type - Final URL).",
    "Bộ danh sách Negative Keywords dùng chung (tối thiểu 50-100 từ khóa loại trừ theo ngành).",
    "Bộ mẫu quảng cáo RSA (15 Headlines, 4 Descriptions) + 4 loại Ad Assets đi kèm.",
    "Checklist cấu hình kỹ thuật (Location Presence, tắt Display/Search Partners, Conversion Tracking)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
