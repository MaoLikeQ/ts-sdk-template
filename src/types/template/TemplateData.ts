/**
 * 模板数据类型
 */

/**
 * 邮件模板接口
 */
export interface EmailTemplate {
  /** 模板ID */
  id?: string;
  /** 模板名称 */
  name?: string;
  /** 模板内容（HTML或JSON字符串） */
  content: string;
  /** 模板预览图 */
  thumbnail?: string;
  /** 创建时间 */
  createdAt?: Date;
  /** 更新时间 */
  updatedAt?: Date;
}

