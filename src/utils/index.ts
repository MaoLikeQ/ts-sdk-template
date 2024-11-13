export function isProxy(obj: any) {
  return Object.prototype.toString.call(obj) === "[object Proxy]";
}
/**
 * 节流函数
 * @param fn 将要处理的函数
 * @param wait 时间, 单位为毫秒
 * @returns 包装好的节流函数
 */
export default function throttle<T extends any[], N>(
  fn: (...args: T) => N,
  wait: number = 300
): (...args: T) => void {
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

export function reactive<T extends Object>(target: T) {
  if (isProxy(target)) return target;
  return new Proxy(target, {
    get(target, key, receiver) {
      const res = Reflect.get(target, key, receiver);
      if (typeof res === "object" && res !== null) {
        return reactive(res);
      }
      return res;
    },
    set(target, key, value, receiver) {
      if (typeof value === "object" && value !== null) {
        value = reactive(value);
      }
      const res = Reflect.set(target, key, value, receiver);
      return res;
    },
    deleteProperty(target, key) {
      const res = Reflect.deleteProperty(target, key);
      return res;
    },
  });
}
