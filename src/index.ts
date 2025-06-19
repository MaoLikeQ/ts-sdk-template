export * from "./utils";
function logger(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`函数 ${propertyKey} 开始执行`);
    const result = originalMethod.apply(this, args);
    console.log(`函数 ${propertyKey} 执行结束`);
    return result;
  };

  return descriptor;
}
export default class Hello {
  @logger
  sayHello(name: string) {
    debugger;
    console.log(`Hello, ${name}!`);
  }
}
// 创建实例并调用方法
const hello = new Hello();
hello.sayHello("Alice");
