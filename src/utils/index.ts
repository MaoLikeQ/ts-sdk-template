// import { ComponentInstance } from "@/types/dragDrop";

// /**
//  * 更新组件属性
//  * @param components 组件列表
//  * @param componentId 组件ID
//  * @param newProps 新属性
//  * @returns 更新后的组件列表
//  */
// export function updateComponentProps(
//   components: ComponentInstance[],
//   componentId: string,
//   newProps: Record<string, any>
// ): ComponentInstance[] {
//   return components.map((component) => {
//     if (component.id === componentId) {
//       return {
//         ...component,
//         props: { ...component.props, ...newProps },
//       };
//     } else if (component.children) {
//       return {
//         ...component,
//         children: updateComponentProps(component.children, componentId, newProps),
//       };
//     }
//     return component;
//   });
// }

// /**
//  * 删除组件
//  * @param components 组件列表
//  * @param componentId 组件ID
//  * @returns 删除后的组件列表
//  */
// export function deleteComponent(components: ComponentInstance[], componentId: string): ComponentInstance[] {
//   return components
//     .filter((component) => component.id !== componentId)
//     .map((component) => {
//       if (component.children) {
//         return {
//           ...component,
//           children: deleteComponent(component.children, componentId),
//         };
//       }
//       return component;
//     });
// }
