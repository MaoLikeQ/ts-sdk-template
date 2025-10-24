# Models Layer

数据模型层，定义核心数据结构和业务实体。

## 模型列表

- `Component.ts` - 组件数据模型
- `Document.ts` - 文档数据模型
- `Template.ts` - 模板数据模型

## 设计原则

1. 纯数据：模型只包含数据字段和简单的getter
2. 类型安全：使用TypeScript严格类型
3. 不可变：模型实例创建后不应直接修改
4. 验证：包含数据验证逻辑

