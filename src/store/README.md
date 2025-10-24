# Store Layer

状态存储层，使用Valtio实现响应式状态管理。

## Store列表

- `documentStore.ts` - 文档数据Store（组件树、元数据）
- `uiStore.ts` - 编辑器UI状态Store（选中状态、模式等）
- `historyStore.ts` - 历史记录Store（撤销/重做）
- `dragDropStore.ts` - 拖拽状态Store

## 设计原则

1. 职责分离：每个Store只管理一个领域的状态
2. 最小化：只存储必要的状态，派生状态通过计算得到
3. 不可变性：通过Valtio代理实现自动不可变更新
4. 类型安全：所有状态都有明确的TypeScript类型

