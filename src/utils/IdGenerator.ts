import { v4 as uuidv4 } from 'uuid';

/**
 * ID生成器工具类
 */
export class IdGenerator {
  /**
   * 生成唯一ID
   */
  static generate(): string {
    return uuidv4();
  }

  /**
   * 生成带前缀的ID
   */
  static generateWithPrefix(prefix: string): string {
    return `${prefix}_${uuidv4()}`;
  }

  /**
   * 验证ID格式
   */
  static isValid(id: string): boolean {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(id);
  }
}

