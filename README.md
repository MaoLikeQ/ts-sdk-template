## Ts-Template-SDK  模板sdk
该模板用于开发sdk，免除每次配置sdk的繁琐操作。

## 使用
```bash
# 安装依赖
npm install
# 开发
npm run dev
# 打包
npm run build
```
## 功能
- `@/` 加入路径别名配置
- `.env.development`与`.env.production`环境变量文件识别
- `types` 类型声明文件输出
- `rollup` 打包
- 增加装饰器的支持
## 总结
本项目初始想法是开发sdk使用，所以打包后dist文件包含了所有内容，直接使用即可。