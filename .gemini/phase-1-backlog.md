# Phase 1 Backlog — Foundation (Tuần 1–6)

> **Mục tiêu Phase**: Dựng nền tảng kỹ thuật cốt lõi. Chưa có AI workflow, nhưng mọi service đều sẵn sàng kết nối.
> **Tham chiếu**: [implementation_plan.md](file:///C:/Users/ADMIN/.gemini/antigravity-ide/brain/1f360263-d4e3-482d-b645-148615c3918c/implementation_plan.md) — Phase 1 (Line 67–156)

---

## BL-1.1: Monorepo & DevOps Foundation

**Phase**: 1
**Sprint**: Tuần 1
**Mục tiêu**: Thiết lập monorepo Turborepo hoàn chỉnh với cấu trúc apps/packages, toolchain (TypeScript, ESLint, Prettier), và dev scripts chạy được. Đây là nền tảng mà mọi code sau này sẽ nằm trong.
**Phụ thuộc**: Không (backlog đầu tiên)
**Acceptance Criteria**:
- Monorepo chạy được `npm run dev` (tất cả apps start)
- `npm run build` thành công
- `npm run lint` không lỗi
- Cấu trúc thư mục đúng: `apps/web`, `apps/api`, `apps/worker`, `apps/ai-gateway`, `packages/shared`, `packages/db`, `packages/ui`
- TypeScript paths/references hoạt động giữa packages

### T-1.1.1: Khởi tạo Turborepo monorepo

**Backlog**: BL-1.1
**Mô tả**: Tạo monorepo bằng Turborepo với npm workspaces. Cấu hình turbo.json cho các pipeline tasks (build, dev, lint, check-types). Đảm bảo workspace resolution hoạt động.
**Input**: Không
**Output**: Thư mục gốc `ai-video-platform/` với `package.json`, `turbo.json`, `.gitignore`, `tsconfig.base.json`
**Verification**: `npm install` thành công, `npx turbo run build` không lỗi (có thể empty builds)

#### ST-1.1.1.1: Scaffold Turborepo và cấu hình root

**Task**: T-1.1.1
**Scope**: `package.json`, `turbo.json`, `tsconfig.base.json`, `.gitignore`, `.npmrc`
**Steps**:
1. Chạy `npx create-turbo` hoặc tạo thủ công
2. Cấu hình `turbo.json` với pipeline: build, dev, lint, check-types, test
3. Tạo `tsconfig.base.json` dùng chung cho tất cả packages
4. Cấu hình `.gitignore` (node_modules, .next, dist, .env*)
5. Cấu hình `.npmrc` (workspace resolution)
**Done when**: `npm install` thành công, cấu trúc thư mục đúng

#### ST-1.1.1.2: Tạo packages/shared — Shared types & utilities

**Task**: T-1.1.1
**Scope**: `packages/shared/package.json`, `packages/shared/tsconfig.json`, `packages/shared/src/index.ts`
**Steps**:
1. Tạo `package.json` cho `@repo/shared`
2. Tạo `tsconfig.json` extends từ root
3. Tạo `src/index.ts` với placeholder exports
4. Tạo `src/types/` — thư mục cho shared TypeScript types (project, tenant, asset, etc.)
5. Tạo `src/constants/` — thư mục cho shared constants
**Done when**: Package import được từ các apps khác: `import { ... } from "@repo/shared"`

#### ST-1.1.1.3: Tạo packages/db — Database schema package

**Task**: T-1.1.1
**Scope**: `packages/db/package.json`, `packages/db/tsconfig.json`, `packages/db/src/`
**Steps**:
1. Tạo `package.json` cho `@repo/db`
2. Cài đặt Drizzle ORM + drizzle-kit (hoặc Prisma — quyết định tại đây)
3. Tạo cấu hình database connection
4. Tạo thư mục `src/schema/` cho table definitions
5. Tạo thư mục `src/migrations/` cho migration files
**Done when**: Package biên dịch được, drizzle-kit hoặc prisma cli chạy được

---

### T-1.1.2: Scaffold NestJS Backend (apps/api)

**Backlog**: BL-1.1
**Mô tả**: Khởi tạo NestJS project trong `apps/api/`. Cấu hình module structure cơ bản (AppModule, HealthModule). Đảm bảo NestJS server start được trên port 4000.
**Input**: Monorepo đã có (T-1.1.1)
**Output**: `apps/api/` chạy NestJS server, trả về health check endpoint
**Verification**: `GET /health` trả 200 OK, `npm run build` thành công trong turbo pipeline

#### ST-1.1.2.1: Khởi tạo NestJS project

**Task**: T-1.1.2
**Scope**: `apps/api/` — toàn bộ cấu trúc NestJS mới
**Steps**:
1. Tạo NestJS project bằng `@nestjs/cli` hoặc tạo thủ công
2. Cấu hình `package.json` với scripts: dev, build, start, lint, check-types
3. Cấu hình `tsconfig.json` extends từ root
4. Tạo `src/main.ts` — NestJS bootstrap, port 4000
5. Tạo `src/app.module.ts` — root module
6. Tạo `src/health/health.controller.ts` — GET /health
**Done when**: Server start trên port 4000, `GET /health` trả JSON `{ "status": "ok" }`

#### ST-1.1.2.2: Cấu hình NestJS middleware cơ bản

**Task**: T-1.1.2
**Scope**: `apps/api/src/` — middleware, filters, interceptors
**Steps**:
1. Tạo `src/common/filters/http-exception.filter.ts` — global exception filter
2. Tạo `src/common/interceptors/response.interceptor.ts` — response wrapper
3. Tạo `src/common/middleware/correlation-id.middleware.ts` — inject X-Correlation-ID
4. Tạo `src/common/middleware/logger.middleware.ts` — request logging
5. Register tất cả trong `app.module.ts`
**Done when**: Mọi request có correlation ID trong log, errors trả format chuẩn `{ error, message, statusCode }`

---

### T-1.1.3: Cấu hình Next.js Frontend (apps/web)

**Backlog**: BL-1.1
**Mô tả**: Cấu hình lại Next.js app đã có từ Turborepo template. Setup App Router, layout shell cơ bản, design system tokens. Chưa có auth, chỉ có shell UI.
**Input**: Monorepo đã có (T-1.1.1)
**Output**: `apps/web/` Next.js app với layout shell, design tokens, chạy được trên port 3000
**Verification**: `http://localhost:3000` hiển thị layout shell, CSS custom properties hoạt động

#### ST-1.1.3.1: Setup Next.js App Router & layout

**Task**: T-1.1.3
**Scope**: `apps/web/app/` — layout, page, fonts, globals
**Steps**:
1. Dọn dẹp template code mặc định
2. Tạo `app/layout.tsx` — root layout với HTML lang="vi", meta tags
3. Tạo `app/page.tsx` — landing page placeholder
4. Setup Google Fonts (Inter hoặc Outfit)
5. Tạo `app/globals.css` — CSS reset, custom properties (colors, spacing, typography)
**Done when**: App chạy trên port 3000, font và CSS custom properties hoạt động

#### ST-1.1.3.2: Tạo layout shell — Sidebar & Header

**Task**: T-1.1.3
**Scope**: `apps/web/app/(dashboard)/layout.tsx`, `components/sidebar.tsx`, `components/header.tsx`
**Steps**:
1. Tạo route group `(dashboard)` cho authenticated pages
2. Tạo `components/layout/sidebar.tsx` — sidebar navigation (Dashboard, Projects, Assets, Billing, Settings)
3. Tạo `components/layout/header.tsx` — top header (breadcrumb, user avatar placeholder)
4. Tạo `components/layout/dashboard-layout.tsx` — compose sidebar + header + main content
5. Tạo CSS cho sidebar: collapsible, dark theme, responsive
**Done when**: Dashboard layout hiển thị với sidebar + header + main area, responsive trên mobile

---

### T-1.1.4: Scaffold AI Gateway Service (apps/ai-gateway)

**Backlog**: BL-1.1
**Mô tả**: Khởi tạo NestJS service riêng cho AI Gateway trong `apps/ai-gateway/`. Đây sẽ là service xử lý mọi AI model routing, caching, fallback. Ở bước này chỉ scaffold, chưa có logic.
**Input**: Monorepo đã có (T-1.1.1)
**Output**: `apps/ai-gateway/` chạy NestJS server trên port 4100 với health check
**Verification**: `GET localhost:4100/health` trả 200 OK

#### ST-1.1.4.1: Khởi tạo AI Gateway NestJS project

**Task**: T-1.1.4
**Scope**: `apps/ai-gateway/` — toàn bộ structure
**Steps**:
1. Tạo NestJS project cho AI Gateway
2. Cấu hình port 4100 (tách biệt với API)
3. Tạo `src/main.ts`, `src/app.module.ts`
4. Tạo `src/health/health.controller.ts`
5. Tạo folder structure chuẩn bị cho modules: `src/registry/`, `src/routing/`, `src/cache/`, `src/providers/`, `src/audit/`
6. Link `@repo/shared` dependency
**Done when**: Server start trên 4100, folder structure đúng, import `@repo/shared` thành công

---

### T-1.1.5: Scaffold Render Worker (apps/worker)

**Backlog**: BL-1.1
**Mô tả**: Khởi tạo Node.js worker process trong `apps/worker/`. Đây sẽ consume BullMQ jobs để render video. Ở bước này chỉ scaffold, chưa có BullMQ.
**Input**: Monorepo đã có (T-1.1.1)
**Output**: `apps/worker/` biên dịch được, có entry point
**Verification**: `npm run build` thành công trong turbo pipeline

#### ST-1.1.5.1: Tạo Worker project structure

**Task**: T-1.1.5
**Scope**: `apps/worker/` — package.json, tsconfig, entry point
**Steps**:
1. Tạo `package.json` với scripts
2. Tạo `tsconfig.json`
3. Tạo `src/index.ts` — entry point placeholder
4. Tạo folder structure: `src/jobs/`, `src/render/`, `src/ffmpeg/`
5. Link `@repo/shared` dependency
**Done when**: `npm run build` thành công, TypeScript biên dịch

---

## BL-1.2: Authentication & Multi-tenancy

**Phase**: 1
**Sprint**: Tuần 2
**Mục tiêu**: Hệ thống xác thực hoạt động end-to-end. User đăng ký, đăng nhập, JWT được validate ở backend. Multi-tenant middleware inject tenant context vào mọi request. RBAC cơ bản (Owner, Admin, Viewer).
**Phụ thuộc**: BL-1.1 (Monorepo hoàn thành)
**Acceptance Criteria**:
- User đăng ký → đăng nhập → nhận JWT
- Backend validate JWT từ Supabase
- Mọi request có `tenant_id` và `user_id` trong context
- RBAC middleware chặn truy cập không đúng role
- Frontend hiển thị trạng thái login/logout

### T-1.2.1: Supabase Project Setup & Auth Configuration

**Backlog**: BL-1.2
**Mô tả**: Tạo Supabase project, cấu hình Auth (email/password, MFA), lấy API keys, cấu hình environment variables cho cả frontend và backend.
**Input**: Supabase account
**Output**: Supabase project live, `.env` files cho apps/web và apps/api
**Verification**: Supabase dashboard hiển thị project, Auth settings đúng

#### ST-1.2.1.1: Tạo Supabase project và cấu hình Auth

**Task**: T-1.2.1
**Scope**: Supabase Dashboard, `.env.local` files
**Steps**:
1. Tạo Supabase project (region: Singapore/SEA nếu có)
2. Enable Email Auth, disable social auth ban đầu
3. Cấu hình email templates (tiếng Việt)
4. Tạo `.env.local` cho `apps/web`: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Tạo `.env` cho `apps/api`: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`
6. Thêm `.env*` vào `.gitignore` (đã có)
**Done when**: Environment variables đúng, Supabase project accessible

### T-1.2.2: Backend Auth — JWT Validation & Guards

**Backlog**: BL-1.2
**Mô tả**: Implement JWT validation guard trong NestJS. Mọi request tới protected routes phải có valid JWT từ Supabase. Extract user_id, tenant_id từ JWT payload.
**Input**: Supabase project (T-1.2.1), NestJS backend (T-1.1.2)
**Output**: `AuthModule` với JwtGuard, decorators `@CurrentUser()`, `@Public()`
**Verification**: Protected endpoint trả 401 khi không có JWT, 200 với valid JWT

#### ST-1.2.2.1: Implement AuthModule với JwtGuard

**Task**: T-1.2.2
**Scope**: `apps/api/src/auth/` — module, guard, strategy, decorators
**Steps**:
1. Cài `@nestjs/passport`, `passport-jwt`, `@supabase/supabase-js`
2. Tạo `auth.module.ts`
3. Tạo `jwt.strategy.ts` — validate Supabase JWT, extract user metadata
4. Tạo `jwt-auth.guard.ts` — apply globally
5. Tạo `decorators/current-user.decorator.ts` — `@CurrentUser()` param decorator
6. Tạo `decorators/public.decorator.ts` — `@Public()` bypass auth
7. Register JwtGuard as APP_GUARD
**Done when**: `GET /health` (public) trả 200, `GET /projects` (protected) trả 401 khi không có JWT

### T-1.2.3: Multi-tenant Context & Middleware

**Backlog**: BL-1.2
**Mô tả**: Implement middleware inject `tenant_id` vào request context. User thuộc tenant nào dựa vào `tenant_memberships` table. Backend service luôn scope query theo tenant.
**Input**: AuthModule (T-1.2.2), Database schema cho `tenant`, `tenant_membership`
**Output**: `TenantModule` với middleware, service, và `@CurrentTenant()` decorator
**Verification**: Request có JWT → tenant context injected, query scoped theo tenant

#### ST-1.2.3.1: Tạo DB schema cho tenant & membership

**Task**: T-1.2.3
**Scope**: `packages/db/src/schema/tenant.ts`
**Steps**:
1. Định nghĩa schema `tenant` (id, name, slug, created_at)
2. Định nghĩa schema `tenant_membership` (user_id, tenant_id, role, joined_at)
3. Tạo migration
4. Tạo RLS policy: users chỉ thấy tenants mình thuộc về
**Done when**: Migration chạy thành công, RLS policy active

#### ST-1.2.3.2: Implement TenantModule middleware

**Task**: T-1.2.3
**Scope**: `apps/api/src/tenant/` — module, middleware, service, decorator
**Steps**:
1. Tạo `tenant.module.ts`
2. Tạo `tenant.middleware.ts` — resolve tenant từ JWT hoặc header
3. Tạo `tenant.service.ts` — CRUD tenant, membership lookup
4. Tạo `@CurrentTenant()` decorator
5. Apply middleware globally sau AuthGuard
**Done when**: Mọi protected request có `req.tenant` populated

### T-1.2.4: RBAC Guard cơ bản

**Backlog**: BL-1.2
**Mô tả**: Implement role-based access control. Roles: Owner, Admin, Producer, Editor, Reviewer, Billing Manager, Viewer. Guard kiểm tra role của user trong tenant hiện tại.
**Input**: TenantModule (T-1.2.3)
**Output**: `RbacGuard`, `@Roles()` decorator
**Verification**: User với role Viewer bị chặn khi gọi endpoint cần role Producer

#### ST-1.2.4.1: Implement RBAC guard và decorator

**Task**: T-1.2.4
**Scope**: `apps/api/src/auth/` — rbac guard, roles decorator, roles enum
**Steps**:
1. Tạo `enums/role.enum.ts` — định nghĩa tất cả roles
2. Tạo `decorators/roles.decorator.ts` — `@Roles(Role.Producer, Role.Admin)`
3. Tạo `guards/rbac.guard.ts` — kiểm tra user role trong tenant
4. Register guard (apply manual via decorator, không global)
**Done when**: Endpoint gắn `@Roles(Role.Admin)` chặn user với role Viewer

### T-1.2.5: Frontend Auth Flow

**Backlog**: BL-1.2
**Mô tả**: Implement auth UI trong Next.js — login, register, logout. Sử dụng Supabase Auth Client. Protected routes redirect tới login.
**Input**: Supabase project (T-1.2.1), Layout shell (T-1.1.3)
**Output**: Functional login/register/logout, auth state management
**Verification**: User đăng ký → đăng nhập → thấy dashboard → logout → redirect về login

#### ST-1.2.5.1: Implement Supabase Auth client & hooks

**Task**: T-1.2.5
**Scope**: `apps/web/lib/supabase/`, `apps/web/hooks/`
**Steps**:
1. Cài `@supabase/ssr` cho server/client components
2. Tạo `lib/supabase/client.ts` — browser client
3. Tạo `lib/supabase/server.ts` — server component client
4. Tạo `lib/supabase/middleware.ts` — Next.js middleware refresh session
5. Tạo `hooks/use-auth.ts` — auth state hook
**Done when**: Auth client hoạt động, session persist qua refresh

#### ST-1.2.5.2: Tạo Login & Register pages

**Task**: T-1.2.5
**Scope**: `apps/web/app/(auth)/login/page.tsx`, `apps/web/app/(auth)/register/page.tsx`
**Steps**:
1. Tạo route group `(auth)` với layout riêng (centered, no sidebar)
2. Tạo `login/page.tsx` — email/password form, Supabase signIn
3. Tạo `register/page.tsx` — email/password/confirm form, Supabase signUp
4. Tạo error handling (invalid credentials, email exists, etc.)
5. Redirect tới dashboard sau login thành công
**Done when**: Login/register functional, error states hiển thị

---

## BL-1.3: Database Schema — Core Entities

**Phase**: 1
**Sprint**: Tuần 3
**Mục tiêu**: Triển khai database schema cho tất cả entities cốt lõi của hệ thống: project, season, episode, scene, shot, asset, timeline. RLS policies hoạt động. Migration tooling ổn định.
**Phụ thuộc**: BL-1.2 (Auth & Tenant)
**Acceptance Criteria**:
- Tất cả bảng core đã tạo với DDL đúng theo research report
- RLS policies active trên mọi bảng
- Migration có thể rollback
- Seed data cho testing

### T-1.3.1: Schema — Film Production Hierarchy

**Backlog**: BL-1.3
**Mô tả**: Tạo schema cho cấu trúc phim: `project`, `season`, `episode`, `scene`, `shot`. Đây là backbone data model.
**Input**: Database connection (Supabase), `packages/db` (T-1.1.1)
**Output**: Migration files, schema definitions, RLS policies
**Verification**: Migrate up/down thành công, insert/select hoạt động với RLS

#### ST-1.3.1.1: Định nghĩa schema project & season & episode

**Task**: T-1.3.1
**Scope**: `packages/db/src/schema/project.ts`, migration file
**Steps**:
1. Định nghĩa table `project` (id, tenant_id, owner_user_id, code, name, project_type, language, target_age, aspect_ratio, status, active_story_bible_id, active_timeline_id, timestamps)
2. Định nghĩa table `season` (id, project_id, season_no, title, synopsis, status, timestamps)
3. Định nghĩa table `episode` (id, season_id, episode_no, title, synopsis, duration_target_sec, status, timestamps)
4. Tạo unique constraints, indexes, foreign keys
5. Tạo RLS policies: tenant isolation
6. Tạo migration file
**Done when**: Tables created trong Supabase, RLS active

#### ST-1.3.1.2: Định nghĩa schema scene & shot

**Task**: T-1.3.1
**Scope**: `packages/db/src/schema/scene.ts`, migration file
**Steps**:
1. Định nghĩa table `scene` (id, episode_id, scene_no, title, objective, location_code, mood, status, timestamps)
2. Định nghĩa table `shot` (id, scene_id, shot_no, shot_type, camera_instruction, motion_instruction, duration_target_ms, status, timestamps)
3. Unique constraints, indexes, foreign keys
4. RLS policies
5. Migration file
**Done when**: Tables created, queries through project→season→episode→scene→shot chain hoạt động

### T-1.3.2: Schema — Asset & Timeline

**Backlog**: BL-1.3
**Mô tả**: Tạo schema cho `asset` (immutable, versioned) và `timeline` (versioned JSON composition). Đây là hai entity quan trọng nhất cho render pipeline.
**Input**: Project schema (T-1.3.1)
**Output**: Migration files cho asset và timeline tables
**Verification**: Asset record tạo được, timeline JSON lưu/load thành công

#### ST-1.3.2.1: Định nghĩa schema asset

**Task**: T-1.3.2
**Scope**: `packages/db/src/schema/asset.ts`
**Steps**:
1. Định nghĩa table `asset` (id, project_id, asset_type, category, storage_provider, storage_key, mime_type, file_size, checksum_sha256, width, height, duration_ms, created_by_type, source_provider, source_job_ref, version_group, version_no, status, timestamps)
2. Indexes cho: project_id, asset_type, category, version_group
3. RLS policies
**Done when**: Asset records insertable, queryable by type/category

#### ST-1.3.2.2: Định nghĩa schema timeline

**Task**: T-1.3.2
**Scope**: `packages/db/src/schema/timeline.ts`
**Steps**:
1. Định nghĩa table `timeline` (id, project_id, scope_type, scope_id, version_no, timeline_json, hash, status, created_by, timestamps)
2. Unique constraint: (project_id, scope_type, scope_id, version_no)
3. RLS policies
**Done when**: Timeline JSON lưu/load thành công, versioning hoạt động

### T-1.3.3: Schema — Workflow & Render Job

**Backlog**: BL-1.3
**Mô tả**: Tạo schema cho `workflow_run`, `workflow_task_run`, và `render_job`. Đây là tracking layer cho Temporal workflows và BullMQ render jobs.
**Input**: Project schema (T-1.3.1)
**Output**: Migration files
**Verification**: Workflow run records insertable với idempotency key

#### ST-1.3.3.1: Định nghĩa schema workflow & render

**Task**: T-1.3.3
**Scope**: `packages/db/src/schema/workflow.ts`, `packages/db/src/schema/render.ts`
**Steps**:
1. Định nghĩa `workflow_run` (id, project_id, workflow_type, status, current_step, idempotency_key, credit_reservation_id, timestamps)
2. Định nghĩa `workflow_task_run` (id, workflow_run_id, step_code, attempt_no, status, input/output_snapshot_uri, error_code/message, timestamps)
3. Định nghĩa `render_job` (id, project_id, timeline_id, render_type, status, progress_percent, output_asset_id, worker_ref, error_code, attempt_no, timestamps)
4. RLS policies
**Done when**: Records insertable, idempotency key unique constraint works

### T-1.3.4: Seed data cho development

**Backlog**: BL-1.3
**Mô tả**: Tạo seed script để insert dữ liệu mẫu cho development: 1 tenant, 1 user, 1 project with season/episode/scene/shot chain.
**Input**: Tất cả schema (T-1.3.1 – T-1.3.3)
**Output**: Seed script chạy được
**Verification**: Query từ tenant → project → shot trả dữ liệu đúng

#### ST-1.3.4.1: Viết seed script

**Task**: T-1.3.4
**Scope**: `packages/db/src/seed.ts`
**Steps**:
1. Insert tenant "Acme Studio"
2. Insert user membership
3. Insert project "Bé học chữ" (type: short_kids)
4. Insert 1 season → 1 episode → 3 scenes → 9 shots
5. Insert sample assets (placeholder URLs)
**Done when**: Seed chạy thành công, queries trả dữ liệu đúng hierarchy

---

## BL-1.4: Asset Service & R2 Storage

**Phase**: 1
**Sprint**: Tuần 3–4
**Mục tiêu**: Upload/download file media hoạt động end-to-end qua Cloudflare R2 với presigned URLs. Asset metadata tracked trong Postgres. File upload từ frontend trực tiếp lên R2 (không qua backend).
**Phụ thuộc**: BL-1.3 (Database schema)
**Acceptance Criteria**:
- Frontend upload file → R2 (presigned URL) → backend confirm → asset record created
- Download file qua presigned read URL
- Asset list/filter hoạt động
- Mime validation chặn file không hợp lệ
- File size limit enforced

### T-1.4.1: Cloudflare R2 Setup

**Backlog**: BL-1.4
**Mô tả**: Tạo R2 bucket, cấu hình CORS, lifecycle policies. Lấy R2 credentials cho backend.
**Input**: Cloudflare account
**Output**: R2 bucket ready, credentials trong `.env`
**Verification**: S3-compatible client kết nối thành công

#### ST-1.4.1.1: Tạo R2 bucket và cấu hình

**Task**: T-1.4.1
**Scope**: Cloudflare Dashboard, `.env` files
**Steps**:
1. Tạo R2 bucket `aivideo-dev` (development)
2. Cấu hình CORS: allow origins từ localhost:3000
3. Tạo R2 API token (S3 Auth)
4. Thêm credentials vào `.env` của `apps/api`: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`
**Done when**: Credentials valid, S3 client kết nối thành công

### T-1.4.2: Backend Storage Module

**Backlog**: BL-1.4
**Mô tả**: NestJS module wrap R2 operations: generate presigned URLs (upload/download), verify uploads, manage bucket paths.
**Input**: R2 bucket (T-1.4.1), NestJS backend (T-1.1.2)
**Output**: `StorageModule` trong `apps/api`
**Verification**: API generate presigned URL → upload thành công → verify object exists

#### ST-1.4.2.1: Implement StorageModule — R2 client wrapper

**Task**: T-1.4.2
**Scope**: `apps/api/src/storage/` — module, service
**Steps**:
1. Cài `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`
2. Tạo `storage.module.ts`
3. Tạo `storage.service.ts`:
   - `generateUploadUrl(key, contentType, maxSize)` → presigned PUT URL (TTL 15 min)
   - `generateDownloadUrl(key)` → presigned GET URL (TTL 1 hour)
   - `verifyObjectExists(key)` → boolean
   - `deleteObject(key)` → void
4. Implement bucket path builder: `tenants/{tenant_id}/projects/{project_id}/{category}/...`
**Done when**: Unit test — generate URL, mock upload, verify exists

### T-1.4.3: Backend Asset Module

**Backlog**: BL-1.4
**Mô tả**: NestJS module quản lý asset metadata. Endpoints: request upload URL, confirm upload, list assets, get asset download URL.
**Input**: StorageModule (T-1.4.2), Asset schema (T-1.3.2)
**Output**: `AssetModule` với full CRUD + upload flow
**Verification**: Full upload flow hoạt động via API testing

#### ST-1.4.3.1: Implement AssetModule — upload flow

**Task**: T-1.4.3
**Scope**: `apps/api/src/asset/` — module, service, controller, DTOs
**Steps**:
1. Tạo `asset.module.ts`, `asset.service.ts`, `asset.controller.ts`
2. Endpoint: `POST /assets/upload-url` — trả presigned upload URL + asset_id
3. Endpoint: `POST /assets/:id/confirm` — client xác nhận upload xong, backend verify object exists, update status
4. Endpoint: `GET /assets/:id/download-url` — trả presigned download URL
5. Endpoint: `GET /assets` — list assets (filter by project, type, category)
6. DTOs: `RequestUploadDto`, `ConfirmUploadDto`, `AssetListQueryDto`
7. Mime validation: chỉ chấp nhận image/*, audio/*, video/*, application/json
8. File size limit: 100MB mặc định
**Done when**: Full upload flow test: request URL → upload → confirm → list → download

---

## BL-1.5: Project CRUD & Basic UI

**Phase**: 1
**Sprint**: Tuần 4–5
**Mục tiêu**: User tạo/xem/sửa project từ UI. Backend có full CRUD cho project → season → episode → scene → shot. Frontend hiển thị project dashboard.
**Phụ thuộc**: BL-1.2 (Auth), BL-1.3 (Database schema)
**Acceptance Criteria**:
- Tạo project mới từ UI
- Xem danh sách projects trên dashboard
- Xem chi tiết project
- API CRUD cho project hierarchy (season → episode → scene → shot)

### T-1.5.1: Backend Project Module

**Backlog**: BL-1.5
**Mô tả**: NestJS module cho Project CRUD. Scoped theo tenant. Hỗ trợ 2 project types: `short_kids`, `long_form`.
**Input**: Database schema (T-1.3.1), Auth (T-1.2.2)
**Output**: `ProjectModule` với full CRUD endpoints
**Verification**: API test: create, list, get, update project — all tenant-scoped

#### ST-1.5.1.1: Implement ProjectModule CRUD

**Task**: T-1.5.1
**Scope**: `apps/api/src/project/` — module, service, controller, DTOs
**Steps**:
1. Tạo module, service, controller
2. Endpoints: POST/GET/GET:id/PATCH:id/DELETE:id `/projects`
3. DTOs: `CreateProjectDto`, `UpdateProjectDto`, `ProjectListQueryDto`
4. Service methods scoped theo `tenant_id` từ context
5. Validation: project_type enum, language, aspect_ratio
**Done when**: CRUD hoạt động, tenant isolation verified

### T-1.5.2: Backend Hierarchy Modules (Season/Episode/Scene/Shot)

**Backlog**: BL-1.5
**Mô tả**: CRUD modules cho season, episode, scene, shot — nested resources.
**Input**: Project module (T-1.5.1)
**Output**: Nested CRUD endpoints
**Verification**: Create full hierarchy: project → season → episode → scene → shot

#### ST-1.5.2.1: Implement Season & Episode modules

**Task**: T-1.5.2
**Scope**: `apps/api/src/season/`, `apps/api/src/episode/`
**Steps**:
1. `SeasonModule`: CRUD `/projects/:projectId/seasons`
2. `EpisodeModule`: CRUD `/seasons/:seasonId/episodes`
3. Validation: season_no unique per project, episode_no unique per season
**Done when**: Create season within project, episode within season — all working

#### ST-1.5.2.2: Implement Scene & Shot modules

**Task**: T-1.5.2
**Scope**: `apps/api/src/scene/`, `apps/api/src/shot/`
**Steps**:
1. `SceneModule`: CRUD `/episodes/:episodeId/scenes`
2. `ShotModule`: CRUD `/scenes/:sceneId/shots`
3. Validation: scene_no, shot_no unique per parent
**Done when**: Full hierarchy CRUD working

### T-1.5.3: Frontend Project Dashboard

**Backlog**: BL-1.5
**Mô tả**: UI page hiển thị danh sách projects, tạo project mới, xem chi tiết project.
**Input**: Auth UI (T-1.2.5), Project API (T-1.5.1)
**Output**: Dashboard UI với project cards
**Verification**: Tạo project → thấy trên dashboard → click vào xem chi tiết

#### ST-1.5.3.1: Implement Project List & Create UI

**Task**: T-1.5.3
**Scope**: `apps/web/app/(dashboard)/projects/` — page, components
**Steps**:
1. Tạo `projects/page.tsx` — project list (cards grid)
2. Tạo `projects/new/page.tsx` — create project form (name, type, language, target_age, aspect_ratio)
3. Tạo `components/project/project-card.tsx` — card component
4. API client: fetch projects, create project
5. Loading states, empty states, error states
**Done when**: Dashboard hiển thị projects, tạo project mới thành công

---

## BL-1.6: Timeline Service & Render Foundation

**Phase**: 1
**Sprint**: Tuần 5–6
**Mục tiêu**: Timeline JSON lưu/load/version hoạt động. Render worker consume được BullMQ job và render video preview cơ bản bằng Remotion. FFmpeg post-processing chain hoạt động.
**Phụ thuộc**: BL-1.4 (Asset Service), BL-1.5 (Project CRUD)
**Acceptance Criteria**:
- Timeline JSON validate và lưu vào DB với versioning
- BullMQ queue setup, worker consume job
- Remotion render 1 composition cơ bản → output MP4
- FFmpeg post-process (mux audio, normalize) hoạt động
- Upload render output lên R2

### T-1.6.1: Backend Timeline Module

**Backlog**: BL-1.6
**Mô tả**: Module quản lý timeline versions. Mỗi edit tạo version mới (immutable). Schema validate timeline JSON.
**Input**: Timeline schema (T-1.3.2)
**Output**: `TimelineModule` với version management
**Verification**: Tạo timeline → update → 2 versions tồn tại, JSON validated

#### ST-1.6.1.1: Implement TimelineModule

**Task**: T-1.6.1
**Scope**: `apps/api/src/timeline/`
**Steps**:
1. Module, service, controller
2. Endpoints: POST/GET/GET:id `/timelines`, GET `/timelines/:id/versions`
3. JSON schema validation cho timeline structure
4. Hash computation cho dedup detection
5. Immutable versioning: update = create new version
**Done when**: Create → update → list versions → compare hashes

### T-1.6.2: BullMQ Queue Setup

**Backlog**: BL-1.6
**Mô tả**: Setup Redis + BullMQ cho render job queue. Producer (API) enqueue jobs. Consumer (Worker) process jobs.
**Input**: Worker scaffold (T-1.1.5)
**Output**: Queue infrastructure operational
**Verification**: API enqueue job → Worker picks up → logs processing

#### ST-1.6.2.1: Setup Redis & BullMQ producer/consumer

**Task**: T-1.6.2
**Scope**: `apps/api/src/queue/`, `apps/worker/src/`
**Steps**:
1. Cài Redis (local Docker hoặc cloud)
2. Cài `bullmq`, `ioredis` trong api và worker
3. API side: `QueueModule` — `renderQueue.add(jobId, data)`
4. Worker side: `Worker('render', processor)` — consume jobs
5. Thêm `REDIS_URL` vào `.env`
**Done when**: API enqueue → Worker consume → log job data

### T-1.6.3: Remotion Render Foundation

**Backlog**: BL-1.6
**Mô tả**: Setup Remotion trong worker. Tạo 1 basic composition template. Render ra MP4 file. Integrate FFmpeg cho post-processing.
**Input**: Worker (T-1.1.5), BullMQ (T-1.6.2)
**Output**: Worker render MP4 từ timeline data
**Verification**: Enqueue render job → Worker produces MP4 → upload R2

#### ST-1.6.3.1: Setup Remotion trong worker

**Task**: T-1.6.3
**Scope**: `apps/worker/src/render/`
**Steps**:
1. Cài `remotion`, `@remotion/renderer`, `@remotion/cli`
2. Tạo `src/render/compositions/` — thư mục Remotion compositions
3. Tạo basic composition: `TestComposition` — hiển thị text + background color
4. Tạo `src/render/renderer.ts` — wrapper `renderMedia()` call
5. Test: render TestComposition → output MP4
**Done when**: MP4 file sinh ra từ Remotion composition

#### ST-1.6.3.2: FFmpeg post-processing chain

**Task**: T-1.6.3
**Scope**: `apps/worker/src/ffmpeg/`
**Steps**:
1. Cài `fluent-ffmpeg` hoặc dùng native ffmpeg CLI
2. Tạo `src/ffmpeg/processor.ts`:
   - `normalizeAudio(input, targetLufs)` → normalized audio
   - `muxAudioVideo(video, audio)` → combined MP4
   - `generateThumbnail(video, timestamp)` → JPEG
3. Test pipeline: Remotion output → FFmpeg normalize → final MP4
**Done when**: Full pipeline: Remotion → FFmpeg → final MP4 có audio normalized

#### ST-1.6.3.3: Integrate render pipeline với BullMQ + R2

**Task**: T-1.6.3
**Scope**: `apps/worker/src/jobs/render-job.processor.ts`
**Steps**:
1. Tạo `render-job.processor.ts`:
   - Nhận job data (timeline_id, render_type)
   - Fetch timeline JSON từ API/DB
   - Verify assets exist
   - Checkpoint: PREPARING → RENDERING → UPLOADING → COMPLETED
   - Call Remotion renderer
   - Call FFmpeg post-process
   - Upload output lên R2
   - Update render_job record
2. Error handling: retry logic, checkpoint recovery
**Done when**: Full flow: enqueue → render → upload R2 → DB record updated

---

## Tổng kết Phase 1

| Backlog | Tasks | Sub-tasks | Sprint |
|---|---:|---:|---|
| BL-1.1: Monorepo & DevOps | 5 | 8 | Tuần 1 |
| BL-1.2: Auth & Multi-tenancy | 5 | 7 | Tuần 2 |
| BL-1.3: Database Schema | 4 | 4 | Tuần 3 |
| BL-1.4: Asset Service & R2 | 3 | 3 | Tuần 3–4 |
| BL-1.5: Project CRUD & UI | 3 | 4 | Tuần 4–5 |
| BL-1.6: Timeline & Render | 3 | 4 | Tuần 5–6 |
| **Tổng Phase 1** | **23** | **30** | **6 tuần** |
