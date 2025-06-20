import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(process.cwd(), ".env") });
const nodeEnv = process.env.NODE_ENV || "development";
dotenv.config({
  path: path.resolve(process.cwd(), `.env.${nodeEnv}`),
  override: true,
});
/** 获取并格式化需要注入到代码中的环境变量 */
export function getEnvConfig() {
  const envConfig = {};
  for (const key in process.env) {
    if (key.startsWith("SDK_")) {
      envConfig[`process.env.${key}`] = JSON.stringify(process.env[key]);
    }
  }
  return envConfig;
}
