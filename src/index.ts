import { IProductState } from "./types";
let a: IProductState;
export { IProductState };
export async function main(): Promise<IProductState> {
  return new Promise<IProductState>((resolve) => {
    setTimeout(() => {
      console.log("Hello World");
      resolve({});
    }, 1000);
  });
}
