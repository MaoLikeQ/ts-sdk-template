# 已废弃的类型文件 (Deprecated Types)

⚠️ **警告：此目录中的文件仅供向后兼容，不建议在新代码中使用！**

## 📋 迁移说明

此目录包含架构重组前的旧类型定义文件，它们已被重新组织到新的目录结构中：

### 迁移映射

| 旧文件 | 新位置 |
|-------|--------|
| `EmailEditor.ts` | `editor/*` (拆分为editorConfig、editorTheme、editorCallbacks、editorInstance) |
| `storeTypes.ts` | `store/*` (拆分为documentStore、uiStore、dragDropStore) |
| `component-props.ts` | `component/componentProps.ts` |
| `DragDrop.ts` | `dragDrop/dragItem.ts` |
| `custom/Content.ts` | `component/componentTypes.ts` |

### 新的导入方式

#### 旧方式（已废弃）：
```typescript
import { EmailEditorConfig } from '@/types/EmailEditor';
import { ComponentData } from '@/types/storeTypes';
```

#### 新方式（推荐）：
```typescript
import { EmailEditorConfig } from '@/types/editor';
import { ComponentData } from '@/types/component';
// 或者统一从types导入
import { EmailEditorConfig, ComponentData } from '@/types';
```

## 🗑️ 计划移除时间

这些文件将在所有引用更新完成后移除。

## 📚 新的类型组织

新的类型系统按功能域组织，更清晰、更易维护：

- `editor/` - 编辑器配置、主题、回调
- `component/` - 组件类型、属性、数据
- `store/` - Store状态类型
- `template/` - 模板数据、元数据
- `upload/` - 上传配置
- `dragDrop/` - 拖拽相关类型

