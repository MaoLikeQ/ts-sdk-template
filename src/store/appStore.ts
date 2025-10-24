import { proxy, subscribe } from "valtio";
interface IAppStore {
  /** 导出flag
   * @description: 用于控制导出的html内容
   */
  exportFlag: boolean;
}
export const appStore:IAppStore = proxy({
  exportFlag: false,
});
