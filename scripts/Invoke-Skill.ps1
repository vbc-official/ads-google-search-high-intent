<#
.SYNOPSIS
PowerShell runner for standalone skill repository ads-google-search-high-intent.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ads-google-search-high-intent'
)

$ErrorActionPreference = 'Stop'
$SkillId = '132'
$SkillSlug = 'ads-google-search-high-intent'
$RepoUrl = 'https://github.com/vbc-official/ads-google-search-high-intent.git'

$RequiredInputs = @(
    @{ Field = 'Sản phẩm/Dịch vụ & Landing Page'; Detail = 'URL trang đích cụ thể cho từng nhóm dịch vụ, USP nổi bật và điểm chuyển đổi (Form, Hotline, Đặt hàng).' },
    @{ Field = 'Bộ từ khóa hạt giống & Khu vực địa lý'; Detail = 'Danh sách dịch vụ cốt lõi, phạm vi địa lý phục vụ (toàn quốc hay tỉnh/thành phố cụ thể) và ngôn ngữ.' },
    @{ Field = 'Ngân sách ngày & CPA mục tiêu'; Detail = 'Ngân sách chạy Search hàng ngày và mức giá/chuyển đổi tối đa cho phép.' },
    @{ Field = 'Dữ liệu Search Terms (nếu đã chạy)'; Detail = 'Báo cáo Search Terms 30 ngày gần nhất để lọc từ khóa thắng và từ khóa phủ định.' }
)
$Checklist = @(
    'Bảng cấu trúc chiến dịch Search Ads theo mô hình STAG (Campaign - Ad Group - Keywords - Match Type - Final URL).',
    'Bộ danh sách Negative Keywords dùng chung (tối thiểu 50-100 từ khóa loại trừ theo ngành).',
    'Bộ mẫu quảng cáo RSA (15 Headlines, 4 Descriptions) + 4 loại Ad Assets đi kèm.',
    'Checklist cấu hình kỹ thuật (Location Presence, tắt Display/Search Partners, Conversion Tracking).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Triển khai Google Search Ads từ khóa ý định mua cao và từ khóa phủ định'
            Category = 'Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
