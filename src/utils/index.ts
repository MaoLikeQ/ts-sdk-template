/**
 * 节流函数
 * @param fn 将要处理的函数
 * @param wait 时间, 单位为毫秒
 * @returns 包装好的节流函数
 */
export default function throttle<T extends any[], N>(fn: (...args: T) => N, wait: number = 300): (...args: T) => void {
  let timeId = null as any;
  return function (this: any, ...args: any[]) {
    if (timeId) return;
    timeId = setTimeout(() => {
      fn.apply(this, args as T);
      clearTimeout(timeId);
      timeId = null;
    }, wait);
  };
}
