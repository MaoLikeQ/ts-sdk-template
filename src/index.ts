export async function main(): Promise<object> {
  return new Promise<object>((resolve) => {
    setTimeout(() => {
      console.log("Hello World", window);
      resolve({});
    }, 1000);
  });
}
main();
console.log("Hello World", window);
