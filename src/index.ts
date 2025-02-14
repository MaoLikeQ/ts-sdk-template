/** 案例 入口文件 */
export async function main(): Promise<object> {
  return new Promise<object>((resolve) => {
    setTimeout(() => {
      const data = process.env.BASE_URL; // 获取环境变量
      console.log(data);
      resolve({});
    }, 2000);
  });
}
main();
