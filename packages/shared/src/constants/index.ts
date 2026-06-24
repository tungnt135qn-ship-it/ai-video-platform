// =====================================================
// Shared Constants — AI Video Production Platform
// =====================================================

/** Default video settings */
export const VIDEO_DEFAULTS = {
  ASPECT_RATIO_LANDSCAPE: '16:9',
  ASPECT_RATIO_PORTRAIT: '9:16',
  PREVIEW_WIDTH: 1280,
  PREVIEW_HEIGHT: 720,
  FINAL_WIDTH: 1920,
  FINAL_HEIGHT: 1080,
  FPS: 30,
} as const;

/** Credit ledger transaction types */
export const CREDIT_TXN_TYPES = {
  PURCHASE: 'purchase',
  RESERVE: 'reserve',
  COMMIT: 'commit',
  RELEASE: 'release',
  REFUND: 'refund',
  ADJUSTMENT: 'adjustment',
} as const;

/** Upload limits */
export const UPLOAD_LIMITS = {
  MAX_FILE_SIZE_BYTES: 100 * 1024 * 1024, // 100MB
  PRESIGNED_UPLOAD_TTL_SECONDS: 900, // 15 minutes
  PRESIGNED_DOWNLOAD_TTL_SECONDS: 3600, // 1 hour
  ALLOWED_IMAGE_MIMES: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'],
  ALLOWED_AUDIO_MIMES: ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp4'],
  ALLOWED_VIDEO_MIMES: ['video/mp4', 'video/webm'],
} as const;

/** API pagination defaults */
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

/** Service ports */
export const PORTS = {
  WEB: 3000,
  API: 4000,
  AI_GATEWAY: 4100,
  WORKER: 4200,
} as const;
