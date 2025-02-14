import fs from "fs";
/** 获取配置的环境变量 */
export function getEnvConfig() {
  const envConfig = {};
  const devFileContent = fs.readFileSync(".env.production", "utf-8");
  if (!devFileContent) return envConfig;
  devFileContent.split("\n").forEach((item) => {
    let [key, value] = item.split("=");
    key = key.replace(/['"\s]+/g, "");
    value = value.replace(/['"\s]+/g, "");
    envConfig["process.env." + key] = JSON.stringify(value);
  });
  console.log(envConfig);
  return envConfig;
}
export function movePackageFile() {
  const fileList = [
    { from: "./package.json", to: "./dist/package.json" },
    { from: "./README.md", to: "./dist/README.md" },
  ];
  fileList.forEach((item) => {
    fs.copyFileSync(item.from, item.to);
  });
}
