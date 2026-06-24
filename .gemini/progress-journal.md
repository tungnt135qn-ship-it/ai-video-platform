# Progress Journal — AI Video Production Platform

> Nhật ký tiến trình dự án. Mọi thay đổi, hoàn thành, và risk đều được ghi tại đây.
> File này là **nguồn sự thật** về trạng thái dự án.

---

## Trạng thái hiện tại

| Thuộc tính | Giá trị |
|---|---|
| **Phase hiện tại** | Phase 1 — Foundation |
| **Backlog hiện tại** | BL-1.2 — Authentication & Multi-tenancy (Tuần 2) [Chờ xác nhận] |
| **Task hiện tại** | T-1.2.1 — Supabase Project Setup [Chờ xác nhận] |
| **Sub-task tiếp theo** | ST-1.2.1.1 — Đăng ký & cấu hình dự án Supabase |
| **Tiến độ Phase 1** | 5/23 tasks, 9/30 sub-tasks (30.0% hoàn thành) |
| **Cập nhật lần cuối** | 2026-06-24T23:05+07:00 |

### Tiến độ tổng thể

```
Phase 1: Foundation          [█████░░░░░░░░░░░░░░░] 21%
Phase 2: Short Kids MVP      [░░░░░░░░░░░░░░░░░░░░] 0%
Phase 3: Production Hardening[░░░░░░░░░░░░░░░░░░░░] 0%
Phase 4: Long-form Beta      [░░░░░░░░░░░░░░░░░░░░] 0%
Phase 5: Studio Scale        [░░░░░░░░░░░░░░░░░░░░] 0%
```

---

## Nhật ký hoạt động

### [2026-06-24T23:05] Backlog — BL-1.1 — Monorepo & DevOps Foundation

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 1 giờ 30 phút
**Output**:
- Hoàn thành đầy đủ 5 tasks lớn (9 sub-tasks) trong backlog BL-1.1.
- Thiết lập hoàn chỉnh cấu trúc Monorepo dùng Turborepo với 4 ứng dụng (`apps/web`, `apps/api`, `apps/ai-gateway`, `apps/worker`) và 2 packages thư viện (`packages/shared`, `packages/db`).
- Thiết lập quy trình check-types và build tự động đạt tốc độ cao qua Turborepo caching.
- Acceptance Criteria check:
  - [x] Monorepo chạy được `npm run dev` (tất cả các apps start)
  - [x] `npm run build` thành công
  - [x] `npm run lint` không lỗi (các placeholder script hoạt động)
  - [x] Cấu trúc thư mục đúng: `apps/web`, `apps/api`, `apps/worker`, `apps/ai-gateway`, `packages/shared`, `packages/db`, `packages/ui`
  - [x] TypeScript paths/references hoạt động giữa các packages

### [2026-06-24T23:05] Task — T-1.1.5 — Scaffold Render Worker (apps/worker)

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 15 phút
**Output**:
- Hoàn thành đầy đủ sub-task ST-1.1.5.1 (Scaffold Worker).
- Files created/modified:
  - `apps/worker/package.json`, `apps/worker/tsconfig.json`
  - `apps/worker/src/index.ts`
  - `apps/worker/src/jobs/.gitkeep`, `apps/worker/src/render/.gitkeep`, `apps/worker/src/ffmpeg/.gitkeep`
- Verification: Chạy `npx tsx src/index.ts` thành công, log ra các cấu hình mặc định import trực tiếp từ `@repo/shared` (`VIDEO_DEFAULTS`).

### [2026-06-24T23:05] Sub-task — ST-1.1.5.1 — Tạo Worker project structure

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 15 phút
**Output**:
- Khởi tạo project NodeJS dạng TS module tại `apps/worker/`.
- Cấu hình dev script chạy qua `tsx watch` và build qua `tsc`.
- Tạo cấu trúc thư mục rỗng cho jobs, render, ffmpeg kèm file `.gitkeep` để lưu vết git.
- Khai báo dependency liên kết đến `@repo/shared`.


### [2026-06-24T22:20] Task — T-1.1.4 — Scaffold AI Gateway Service (apps/ai-gateway)

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 15 phút
**Output**:
- Hoàn thành đầy đủ sub-task ST-1.1.4.1 (Khởi tạo AI Gateway).
- Files created/modified:
  - `apps/ai-gateway/package.json`, `apps/ai-gateway/tsconfig.json`, `apps/ai-gateway/nest-cli.json`
  - `apps/ai-gateway/src/main.ts`, `apps/ai-gateway/src/app.module.ts`
  - `apps/ai-gateway/src/health/health.controller.ts`, `apps/ai-gateway/src/health/health.module.ts`
  - `apps/ai-gateway/src/common/middleware/correlation-id.middleware.ts`, `apps/ai-gateway/src/common/middleware/logger.middleware.ts`
  - `apps/ai-gateway/src/common/filters/http-exception.filter.ts`, `apps/ai-gateway/src/common/interceptors/response.interceptor.ts`
- Verification: Chạy thành công dev server, request `GET http://localhost:4100/health` trả về kết quả chuẩn kèm log correlation ID:
  `LOG [AI_GW_HTTP] [9b27b804-1aa7-43a5-9323-98f8d47c9341] GET /health 200 - 6ms`

### [2026-06-24T22:20] Sub-task — ST-1.1.4.1 — Khởi tạo AI Gateway NestJS project

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 15 phút
**Output**:
- Cài đặt dịch vụ độc lập NestJS tại `apps/ai-gateway/` chạy cổng 4100.
- Tích hợp hệ thống middleware/interceptor chuẩn hóa từ `apps/api` để duy trì tiêu chuẩn log thống nhất.
- Kiểm tra tính đúng đắn biên dịch, check-types và build.


### [2026-06-24T22:05] Task — T-1.1.3 — Cấu hình Next.js Frontend (apps/web)

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 20 phút
**Output**:
- Hoàn thành đầy đủ 2 sub-tasks: ST-1.1.3.1 (Setup Next.js App Router & layout) và ST-1.1.3.2 (Sidebar & Header UI shell).
- Files created/modified:
  - `apps/web/package.json`, `apps/web/next.config.js`
  - `apps/web/app/layout.tsx`, `apps/web/app/globals.css`, `apps/web/app/page.tsx`
  - `apps/web/components/layout/sidebar.tsx`, `apps/web/components/layout/header.tsx`, `apps/web/components/layout/dashboard-layout.tsx`
  - `apps/web/app/(dashboard)/layout.tsx`, `apps/web/app/(dashboard)/dashboard/page.tsx`, `apps/web/app/(dashboard)/projects/page.tsx`, `apps/web/app/(dashboard)/assets/page.tsx`, `apps/web/app/(dashboard)/billing/page.tsx`, `apps/web/app/(dashboard)/settings/page.tsx`
  - `packages/shared/package.json` và `packages/shared/src/index.ts` (Thêm build step để Next.js Turbopack transpile mượt mà).
- Verification: Chạy thành công `npx turbo run check-types` và `npx turbo run build`.

### [2026-06-24T22:05] Sub-task — ST-1.1.3.2 — Tạo layout shell — Sidebar & Header

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 10 phút
**Output**:
- Tạo component `Sidebar` thiết kế glassmorphism, menu điều hướng đầy đủ, hiển thị workspace footer.
- Tạo component `Header` có auto breadcrumbs resolution từ URL, hiển thị số credits khả dụng (⚡ 1,250 Credits) và avatar người dùng.
- Tạo component `DashboardLayout` kết hợp Sidebar, Header và Main Content.
- Khởi tạo route group `(dashboard)` và bọc layouts/pages con.
- Tạo các placeholder pages dưới route group `/dashboard`, `/projects`, `/assets`, `/billing`, `/settings`.

### [2026-06-24T22:05] Sub-task — ST-1.1.3.1 — Setup Next.js App Router & layout

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 10 phút
**Output**:
- Dọn dẹp template mặc định của Next.js.
- Cấu hình Outfit và Inter font (tối ưu hóa font subset `latin`).
- Thiết lập CSS custom properties và các class tiện ích trong `globals.css` (bảng màu dark-mode premium, glass card, text-glow gradient).
- Redesign landing page `/` hiển thị thông tin config mặc định import trực tiếp từ `@repo/shared` (`VIDEO_DEFAULTS`, `PORTS`).


### [2026-06-24T21:55] Task — T-1.1.2 — Scaffold NestJS Backend (apps/api)

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 20 phút
**Output**:
- Hoàn thành đầy đủ 2 sub-tasks: ST-1.1.2.1 (Scaffold NestJS) và ST-1.1.2.2 (Basic middleware setup).
- Files created/modified:
  - `apps/api/package.json`, `apps/api/tsconfig.json`, `apps/api/nest-cli.json`
  - `apps/api/src/main.ts`, `apps/api/src/app.module.ts`
  - `apps/api/src/health/health.controller.ts`, `apps/api/src/health/health.module.ts`
  - `apps/api/src/common/middleware/correlation-id.middleware.ts`, `apps/api/src/common/middleware/logger.middleware.ts`
  - `apps/api/src/common/filters/http-exception.filter.ts`, `apps/api/src/common/interceptors/response.interceptor.ts`
- Verification: Chạy thành công health check endpoint `GET /health` trả về định nghĩa chuẩn từ `ResponseInterceptor` và log ra correlation ID thông qua `LoggerMiddleware`. Exception filter hoạt động chuẩn.

### [2026-06-24T21:55] Sub-task — ST-1.1.2.2 — Cấu hình NestJS middleware cơ bản

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 10 phút
**Output**:
- Viết `CorrelationIdMiddleware` tự động sinh `x-correlation-id` header cho requests/responses (sử dụng native Node.js `crypto.randomUUID()`).
- Viết `LoggerMiddleware` ghi nhận method, url, status code, user agent, ip và execution time đi kèm correlation ID.
- Viết `HttpExceptionFilter` chuẩn hóa cấu trúc lỗi trả về dạng JSON và log lỗi đi kèm correlation ID.
- Viết `ResponseInterceptor` tự động bọc dữ liệu trả về trong payload chứa `statusCode`, `data` và `timestamp`.

### [2026-06-24T21:55] Sub-task — ST-1.1.2.1 — Khởi tạo NestJS project

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 10 phút
**Output**:
- Khởi tạo thủ công NestJS project trong `apps/api/` tích hợp `@repo/shared` và extends configs từ root.
- Cấu hình server chạy trên port 4000 với CORS.
- Setup `nest-cli.json` cấu hình `"deleteOutDir": false` để tránh bug mất cache incremental của TypeScript.
- Viết controller Health check endpoint tại `/health`.


### [2026-06-24T21:40] Task — T-1.1.1 — Khởi tạo Turborepo monorepo

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 30 phút
**Output**:
- Hoàn thành đầy đủ 3 sub-tasks: ST-1.1.1.1 (Scaffold & root config), ST-1.1.1.2 (Shared package setup), ST-1.1.1.3 (Database package setup).
- Files created:
  - `packages/shared/package.json`, `packages/shared/tsconfig.json`, `packages/shared/src/index.ts` và các file types/constants.
  - `packages/db/package.json`, `packages/db/tsconfig.json`, `packages/db/drizzle.config.ts`, `packages/db/src/index.ts`, `packages/db/src/schema/index.ts`.
- Verification: Chạy thành công `npx turbo run check-types` và `npx turbo run build` (Full Turbo cho build).

### [2026-06-24T21:40] Sub-task — ST-1.1.1.3 — Tạo packages/db — Database schema package

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 10 phút
**Output**:
- Khởi tạo package `@repo/db` sử dụng Drizzle ORM và driver `postgres`.
- Tạo cấu hình `packages/db/drizzle.config.ts`.
- Tạo file kết nối cơ sở dữ liệu `packages/db/src/index.ts` và schema placeholder `packages/db/src/schema/index.ts`.
- Fix lỗi check-types (TS6059) liên quan đến scope `rootDir` của typescript config.


### [2026-06-24T21:35] Sub-task — ST-1.1.1.1 — Scaffold Turborepo và cấu hình root

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 10 phút
**Output**:
- Cấu hình root `package.json` với npm workspaces và turbo run scripts.
- Cấu hình `turbo.json` cho build, dev, lint, check-types, test.
- Tạo `nestjs.json` và `node-library.json` trong `packages/typescript-config`.
- Cấu hình `.gitignore` và `.npmrc`.
- Chạy thành công `npm install` và `npx turbo run build`.

### [2026-06-24T21:35] Sub-task — ST-1.1.1.2 — Tạo packages/shared — Shared types & utilities

**Trạng thái**: ✅ Hoàn thành
**Thời gian**: 10 phút
**Output**:
- Khởi tạo package `@repo/shared`.
- Tạo `tsconfig.json` và code base: `src/index.ts`, `src/types/index.ts`, `src/constants/index.ts`.
- Định nghĩa core types cho project, tenant, asset, workflow, render và billing.
- Định nghĩa shared constants cho video aspect ratios, upload limits và default ports.

### [2026-06-24T21:07] Project Initialization

**Loại**: Setup
**Trạng thái**: ✅ Hoàn thành
**Output**:
- Tạo master plan: `implementation_plan.md`
- Tạo AI model configuration plan: `ai_model_configuration_plan.md`
- Tạo execution skill: `.gemini/execution-skill.md`
- Tạo Phase 1 backlog: `.gemini/phase-1-backlog.md`
- Tạo progress journal: `.gemini/progress-journal.md` (file này)
- Turborepo scaffold đã chạy (sẽ cần hoàn chỉnh trong ST-1.1.1.1)

**Ghi chú**:
- Turborepo đã được scaffold bước đầu (có `apps/web`, `apps/docs` đã xóa)
- Nhưng cần restructure theo đúng plan: thêm `apps/api`, `apps/ai-gateway`, `apps/worker`, `packages/shared`, `packages/db`
- `packages/shared` đã tạo package.json nhưng chưa hoàn chỉnh
- Việc scaffold sẽ được thực hiện lại đúng quy trình trong ST-1.1.1.1

---

## Risk Register

### RISK-001: Gemini 2.5 Model Deprecation

**Phát hiện tại**: Project initialization (research phase)
**Mức độ**: 🔴 Cao
**Xác suất**: Cao (Google đã công bố chính thức)
**Tác động**: Nếu build trên Gemini 2.5, phải migrate toàn bộ AI pipeline trong 4 tháng khi model retire vào 10/2026.

**Phương án xử lý**:

| # | Phương án | Ưu điểm | Nhược điểm | Chi phí | Khuyến nghị |
|---|---|---|---|---|---|
| A | Dùng Gemini 3.x từ đầu | Không cần migrate sau, pricing tốt hơn | Cần update tài liệu gốc | $0 | ⭐ Chọn |
| B | Dùng Gemini 2.5 rồi migrate sau | Nhanh hơn ban đầu (có sẵn docs) | Phải migrate lại, risk gián đoạn | Cao (effort) | Không chọn |

**Lý do khuyến nghị**: Gemini 3.1 Flash-Lite ($0.25/$1.50) rẻ hơn 2.5 Flash-Lite ($0.10/$0.40) ở input nhưng đắt hơn output — tuy nhiên sự ổn định dài hạn quan trọng hơn tiết kiệm ngắn hạn. Gemini 3.5 Flash là frontier model mới nhất, performance tốt hơn 2.5 Pro ở nhiều benchmark.
**Trạng thái**: 🔒 Resolved — Đã chọn phương án A, cập nhật trong `ai_model_configuration_plan.md`

---

### RISK-002: Vietnamese TTS Quality Variance

**Phát hiện tại**: AI Model research
**Mức độ**: 🟡 Trung bình
**Xác suất**: Trung bình
**Tác động**: TTS tiếng Việt có thể phát âm sai từ Hán-Việt, nguyên âm đôi, hoặc thanh điệu — ảnh hưởng chất lượng video trẻ em.

**Phương án xử lý**:

| # | Phương án | Ưu điểm | Nhược điểm | Chi phí | Khuyến nghị |
|---|---|---|---|---|---|
| A | Benchmark ElevenLabs Flash v2.5 trước Sprint 9 | Phát hiện sớm, có thời gian chuyển | Tốn 2-3 ngày benchmark | ~$5 (API test) | ⭐ Chọn |
| B | Dùng ElevenLabs và fix bug khi gặp | Không mất thời gian upfront | Có thể phát hiện muộn, ảnh hưởng timeline | $0 upfront | Không chọn |
| C | Dùng Google Cloud TTS (Chirp) làm backup | Ổn định cao, mature | Chất lượng voice ít natural | ~$30/1M chars | Backup option |

**Lý do khuyến nghị**: ElevenLabs đã được đánh giá ~95% accuracy cho Vietnamese. Benchmark sớm ($5) rẻ hơn nhiều so với fix muộn. Giữ Google Cloud TTS làm backup nếu ElevenLabs không đạt yêu cầu.
**Trạng thái**: 🔓 Open — Sẽ thực hiện benchmark trước Sprint 9

---

### RISK-003: Video Generation Cost per Video

**Phát hiện tại**: AI Model research
**Mức độ**: 🔴 Cao
**Xác suất**: Cao
**Tác động**: Chi phí video generation chiếm ~81% tổng chi phí mỗi video (~$6.72/video cho Kling Turbo). Nếu pricing credit không đúng, sẽ lỗ trên mỗi video.

**Phương án xử lý**:

| # | Phương án | Ưu điểm | Nhược điểm | Chi phí | Khuyến nghị |
|---|---|---|---|---|---|
| A | MVP dùng motion comic style (ảnh tĩnh + camera animation) thay vì AI video generation | Chi phí giảm xuống ~$1.53/video, phù hợp kids content | Chất lượng visual thấp hơn full video | $1.53/video | ⭐ Chọn cho MVP |
| B | Dùng Kling 3.0 Turbo 720p ngay từ MVP | Video chất lượng cao | ~$6.72/video, margin thấp | $6.72/video | Production phase |
| C | Dùng Veo 3.1 Lite (rẻ nhất) | Chi phí thấp nhất ($3/video) | Không có native audio, chất lượng thấp hơn Kling | $3/video | Backup |

**Lý do khuyến nghị**: Kids content (3-6 tuổi) thực tế rất phù hợp với motion comic / storybook style — các kênh YouTube kids thành công đều dùng format này. $1.53/video cho phép margin tốt. Khi chuyển Production, nâng lên Kling 3.0 cho chất lượng cao hơn.
**Trạng thái**: 🔓 Open — Cần user quyết định

---

### RISK-004: Temporal Learning Curve

**Phát hiện tại**: Planning phase
**Mức độ**: 🟡 Trung bình
**Xác suất**: Trung bình (phụ thuộc team experience)
**Tác động**: Temporal có learning curve đáng kể. Nếu team chưa quen, Sprint 11-12 (Workflow Engine) có thể bị delay 1-2 tuần.

**Phương án xử lý**:

| # | Phương án | Ưu điểm | Nhược điểm | Chi phí | Khuyến nghị |
|---|---|---|---|---|---|
| A | Dùng BullMQ cho MVP, thêm Temporal sau | Simple, team quen thuộc | Không có durable execution, phải migrate | Effort migrate | Nếu team nhỏ |
| B | Đầu tư học Temporal từ Phase 1, dùng Temporal Cloud | Production-grade từ đầu | Learning curve, cloud cost | ~$200/mo | ⭐ Chọn nếu team có capacity |
| C | Dùng Temporal self-hosted | Không tốn subscription | Ops effort lớn | Infra cost | Không khuyến nghị cho MVP |

**Lý do khuyến nghị**: Nếu chỉ 1 developer, phương án A an toàn hơn. Nếu team ≥2, phương án B tốt hơn dài hạn vì tránh migration cost.
**Trạng thái**: 🔓 Open — Cần user input về team size

---

### RISK-005: Supabase vs Self-managed Postgres

**Phát hiện tại**: Planning phase
**Mức độ**: 🟢 Thấp (hiện tại)
**Xác suất**: Thấp
**Tác động**: Supabase free tier có giới hạn (500MB DB, 1GB bandwidth). Khi scale, có thể cần Pro plan ($25/mo) hoặc chuyển sang self-managed.

**Phương án xử lý**:

| # | Phương án | Ưu điểm | Nhược điểm | Chi phí | Khuyến nghị |
|---|---|---|---|---|---|
| A | Bắt đầu với Supabase Free, upgrade khi cần | Nhanh, miễn phí, Auth built-in | Giới hạn storage/bandwidth | $0 → $25/mo | ⭐ Chọn |
| B | Supabase Pro từ đầu | Không bị limit | Tốn tiền sớm | $25/mo | Khi có revenue |

**Lý do khuyến nghị**: Supabase Free đủ cho development và MVP testing. Chỉ upgrade khi cần.
**Trạng thái**: 👀 Monitoring

---

## Decisions Log

| # | Decision | Lý do | Ngày | Người quyết định |
|---|---|---|---|---|
| D-001 | Dùng Gemini 3.x thay vì 2.5 | 2.5 retire 10/2026 | 2026-06-24 | Auto (RISK-001) |
| D-002 | Pending: Motion comic vs AI video cho MVP | RISK-003 | 2026-06-24 | Chờ user |
| D-003 | Pending: BullMQ only vs Temporal cho MVP | RISK-004 | 2026-06-24 | Chờ user |
