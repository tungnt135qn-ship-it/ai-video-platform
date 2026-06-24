// =====================================================
// Shared Type Definitions — AI Video Production Platform
// =====================================================

// --- Enums ---

export enum ProjectType {
  SHORT_KIDS = 'short_kids',
  LONG_FORM = 'long_form',
}

export enum ProjectStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  ARCHIVED = 'archived',
}

export enum ShotType {
  WIDE = 'wide',
  MEDIUM = 'medium',
  CLOSEUP = 'closeup',
}

export enum AssetType {
  IMAGE = 'image',
  AUDIO = 'audio',
  VIDEO = 'video',
  JSON = 'json',
  SUBTITLE = 'subtitle',
  THUMBNAIL = 'thumbnail',
}

export enum AssetCategory {
  BACKGROUND = 'background',
  CHARACTER_FACE = 'character_face',
  VOICE = 'voice',
  PREVIEW = 'preview',
  FINAL_RENDER = 'final_render',
}

export enum Role {
  OWNER = 'owner',
  ADMIN = 'admin',
  PRODUCER = 'producer',
  EDITOR = 'editor',
  REVIEWER = 'reviewer',
  BILLING_MANAGER = 'billing_manager',
  VIEWER = 'viewer',
}

export enum WorkflowStatus {
  CREATED = 'created',
  COST_ESTIMATED = 'cost_estimated',
  CREDIT_RESERVED = 'credit_reserved',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED_RETRYABLE = 'failed_retryable',
  FAILED_REFUNDED = 'failed_refunded',
}

export enum RenderType {
  PREVIEW = 'preview',
  FINAL = 'final',
  EPISODE = 'episode',
  SHOT = 'shot',
}

export enum RenderStatus {
  QUEUED = 'queued',
  PREPARING = 'preparing',
  RENDERING = 'rendering',
  UPLOADING = 'uploading',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

// --- Interfaces ---

export interface ApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
  };
}

export interface ApiError {
  statusCode: number;
  message: string;
  error: string;
  correlationId?: string;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
