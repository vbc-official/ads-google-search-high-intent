#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="132"
SKILL_SLUG="ads-google-search-high-intent"
REPO_URL="https://github.com/vbc-official/ads-google-search-high-intent.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Sản phẩm/Dịch vụ & Landing Page" "URL trang đích cụ thể cho từng nhóm dịch vụ, USP nổi bật và điểm chuyển đổi (Form, Hotline, Đặt hàng)."
  printf '  - %s: %s\n' "Bộ từ khóa hạt giống & Khu vực địa lý" "Danh sách dịch vụ cốt lõi, phạm vi địa lý phục vụ (toàn quốc hay tỉnh/thành phố cụ thể) và ngôn ngữ."
  printf '  - %s: %s\n' "Ngân sách ngày & CPA mục tiêu" "Ngân sách chạy Search hàng ngày và mức giá/chuyển đổi tối đa cho phép."
  printf '  - %s: %s\n' "Dữ liệu Search Terms (nếu đã chạy)" "Báo cáo Search Terms 30 ngày gần nhất để lọc từ khóa thắng và từ khóa phủ định."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng cấu trúc chiến dịch Search Ads theo mô hình STAG (Campaign - Ad Group - Keywords - Match Type - Final URL)."
  printf '%s\n' "2. [ ] Bộ danh sách Negative Keywords dùng chung (tối thiểu 50-100 từ khóa loại trừ theo ngành)."
  printf '%s\n' "3. [ ] Bộ mẫu quảng cáo RSA (15 Headlines, 4 Descriptions) + 4 loại Ad Assets đi kèm."
  printf '%s\n' "4. [ ] Checklist cấu hình kỹ thuật (Location Presence, tắt Display/Search Partners, Conversion Tracking)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
