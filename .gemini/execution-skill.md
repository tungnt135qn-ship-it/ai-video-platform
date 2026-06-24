# Execution Skill — AI Video Production Platform

> Tài liệu này là **luật thực thi bắt buộc** cho mọi phiên làm việc trên dự án.
> Mọi agent/developer PHẢI đọc file này trước khi bắt đầu bất kỳ công việc nào.

---

## 1. Cấu trúc phân cấp công việc

```
Master Plan (implementation_plan.md)
  └── Phase (1–5)
        └── Backlog (nhóm chức năng lớn, tương ứng Sprint)
              └── Task (đơn vị công việc có output rõ ràng)
                    └── Sub-task (bước thực thi nhỏ nhất, có thể hoàn thành trong 1 phiên)
```

### Quy ước trạng thái

| Ký hiệu | Ý nghĩa |
|---|---|
| `[ ]` | Chưa bắt đầu |
| `[/]` | Đang thực hiện |
| `[x]` | Hoàn thành |
| `[!]` | Blocked / Cần quyết định |
| `[~]` | Bỏ qua (đã ghi lý do) |

---

## 2. Quy tắc thực thi (PHẢI tuân thủ)

### 2.1 Nguyên tắc "One-at-a-time"

- **Mặc định**: Mỗi phiên làm việc chỉ thực hiện **1 sub-task** (hoặc 1 task nếu task đủ nhỏ).
- **Ngoại lệ**: Chỉ khi user yêu cầu rõ ràng "làm nhiều hơn" hoặc "làm hết backlog này".
- **Không được nhảy cóc**: Phải hoàn thành sub-task hiện tại trước khi chuyển sang sub-task tiếp theo.

### 2.2 Pre-flight Check (Bắt buộc mỗi phiên)

Trước khi bắt đầu BẤT KỲ công việc nào, PHẢI thực hiện:

```
1. Đọc file execution-skill.md này (nếu chưa có trong context)
2. Đọc file backlog của phase hiện tại (vd: phase-1-backlog.md)
3. Đọc file progress-journal.md → xác định:
   a. Phase hiện tại
   b. Backlog hiện tại
   c. Task hiện tại
   d. Sub-task tiếp theo cần làm
4. Xác nhận không có item nào đang [!] Blocked
5. Báo cáo ngắn cho user: "Đang ở Phase X > Backlog Y > Task Z > Sub-task W"
```

### 2.3 Quy trình hoàn thành

#### Khi hoàn thành 1 Sub-task:
```
1. Đánh dấu sub-task: [ ] → [x]
2. Ghi vào progress-journal.md:
   - Timestamp
   - Sub-task đã hoàn thành
   - Output / kết quả
   - Vấn đề gặp phải (nếu có)
3. Kiểm tra: Còn sub-task nào trong task cha không?
   → Nếu CÒN: Báo cho user sub-task tiếp theo
   → Nếu HẾT: Chuyển sang bước "Hoàn thành Task"
```

#### Khi hoàn thành 1 Task (tất cả sub-tasks đã [x]):
```
1. Tổng hợp output của task
2. Chạy verification nếu có (test, build, lint...)
3. Đánh dấu task: [ ] → [x]
4. Ghi vào progress-journal.md:
   - Task summary
   - Files changed / created
   - Verification result
5. ⚡ YÊU CẦU XÁC NHẬN từ user trước khi chuyển task tiếp theo
```

#### Khi hoàn thành 1 Backlog (tất cả tasks đã [x]):
```
1. Tổng hợp toàn bộ output của backlog
2. Chạy integration test / review tổng thể
3. Đánh dấu backlog: [ ] → [x]
4. Ghi vào progress-journal.md:
   - Backlog summary
   - Acceptance criteria check
   - Risks phát sinh
5. ⚡ YÊU CẦU XÁC NHẬN từ user trước khi chuyển backlog tiếp theo
```

#### Khi hoàn thành 1 Phase (tất cả backlogs đã [x]):
```
1. Tổng hợp Phase milestone
2. Review acceptance criteria của phase (từ master plan)
3. Đánh dấu phase: [ ] → [x]
4. Ghi vào progress-journal.md:
   - Phase summary
   - Lessons learned
   - Điều chỉnh cho phase tiếp theo (nếu có)
5. ⚡ YÊU CẦU XÁC NHẬN + REVIEW từ user trước khi bắt đầu phase tiếp
```

---

## 3. Format mô tả công việc

### Backlog

```markdown
## BL-{phase}.{số}: {Tên backlog}

**Phase**: {số}
**Sprint**: {tuần bắt đầu}–{tuần kết thúc}
**Mục tiêu**: {Mô tả rõ ràng output kỳ vọng khi hoàn thành backlog}
**Phụ thuộc**: {Danh sách backlog phải hoàn thành trước}
**Acceptance Criteria**:
- {Tiêu chí 1}
- {Tiêu chí 2}
```

### Task

```markdown
### T-{phase}.{backlog}.{số}: {Tên task}

**Backlog**: BL-{ref}
**Mô tả**: {Chi tiết về task — đủ context để làm việc độc lập}
**Input**: {Dữ liệu / file / service cần có trước}
**Output**: {File / code / config sẽ tạo ra}
**Verification**: {Cách kiểm tra task đã đúng}
```

### Sub-task

```markdown
#### ST-{phase}.{backlog}.{task}.{số}: {Tên sub-task}

**Task**: T-{ref}
**Scope**: {Phạm vi cụ thể — file nào, function nào, config nào}
**Steps**:
1. {Bước 1}
2. {Bước 2}
**Done when**: {Điều kiện hoàn thành rõ ràng}
```

---

## 4. Progress Journal Format

Mỗi entry trong progress-journal.md theo format:

```markdown
### [{timestamp}] {Loại: Sub-task/Task/Backlog/Phase} — {Mã} — {Tên}

**Trạng thái**: ✅ Hoàn thành | ⚠️ Hoàn thành có issue | ❌ Thất bại
**Thời gian**: {ước tính bao lâu}
**Output**:
- {File/code/config đã tạo hoặc thay đổi}

**Ghi chú**:
- {Vấn đề, quyết định, thay đổi so với plan}

**Risks phát sinh**:
- {Nếu có risk mới, ghi vào đây VÀ cập nhật Risk Register}
```

---

## 5. Risk Register Format

Mỗi risk trong progress-journal.md section "Risk Register":

```markdown
### RISK-{số}: {Tên risk}

**Phát hiện tại**: {Phase/Backlog/Task}
**Mức độ**: 🔴 Cao | 🟡 Trung bình | 🟢 Thấp
**Xác suất**: Cao / Trung bình / Thấp
**Tác động**: {Mô tả hậu quả nếu xảy ra}

**Phương án xử lý**:

| # | Phương án | Ưu điểm | Nhược điểm | Chi phí | Khuyến nghị |
|---|---|---|---|---|---|
| A | {Mô tả chi tiết} | {ưu} | {nhược} | {$} | ⭐ Chọn / Không chọn |
| B | {Mô tả chi tiết} | {ưu} | {nhược} | {$} | |

**Lý do khuyến nghị**: {Giải thích tại sao chọn phương án đó}
**Trạng thái**: 🔓 Open | 🔒 Resolved | 👀 Monitoring
```

---

## 6. Tham chiếu file

| File | Vị trí | Mục đích |
|---|---|---|
| Master Plan | `{artifact_dir}/implementation_plan.md` | Kế hoạch tổng thể — KHÔNG chỉnh sửa trực tiếp |
| AI Model Config | `{artifact_dir}/ai_model_configuration_plan.md` | Chi tiết cấu hình AI — tham chiếu |
| Execution Skill | `.gemini/execution-skill.md` | File này — quy trình thực thi |
| Phase Backlog | `.gemini/phase-{n}-backlog.md` | Chi tiết backlog cho từng phase |
| Progress Journal | `.gemini/progress-journal.md` | Nhật ký tiến trình + Risk Register |
| Task Tracker | `{artifact_dir}/task.md` | Artifact tổng hợp tiến độ |

---

## 7. Quy tắc đặc biệt

### Khi gặp vấn đề không nằm trong plan:
1. DỪNG sub-task hiện tại
2. Đánh dấu `[!]` Blocked
3. Ghi vào Risk Register
4. Đề xuất phương án cho user
5. KHÔNG tự ý thay đổi scope mà không có xác nhận

### Khi cần thay đổi master plan:
1. Ghi đề xuất thay đổi vào progress journal
2. Giải thích lý do + tác động
3. ĐỢI user duyệt
4. Sau khi duyệt, cập nhật master plan VÀ backlog tương ứng

### Khi user yêu cầu "làm nhanh hơn":
1. Có thể gộp nhiều sub-tasks trong 1 phiên
2. Có thể gộp nhiều tasks nếu chúng độc lập
3. KHÔNG được bỏ qua verification
4. VẪN phải ghi progress journal
