import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
