/**
 * 上传配置类型
 */

/**
 * 上传配置接口
 */
export interface UploadConfig {
  /** 上传地址 */
  url?: string;
  /** 文件大小限制（字节） */
  maxSize?: number;
  /** 允许的文件类型 */
  allowedTypes?: string[];
  /** 请求头 */
  headers?: Record<string, string>;
}

