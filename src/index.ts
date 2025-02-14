/** 案例 入口文件 */
export async function main(): Promise<object> {
  return new Promise<object>((resolve) => {
    setTimeout(() => {
      console.log(process.env);
      resolve({});
    }, 2000);
  });
}
main();
