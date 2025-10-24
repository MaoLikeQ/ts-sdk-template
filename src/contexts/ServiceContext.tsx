import React, { createContext, useContext } from 'react';
import { ServiceRegistry } from '@/services/ServiceRegistry';

/**
 * Service Context
 * 用于在React组件树中传递ServiceRegistry
 */
const ServiceContext = createContext<ServiceRegistry | null>(null);

/**
 * Service Provider Props
 */
interface ServiceProviderProps {
  serviceRegistry: ServiceRegistry;
  children: React.ReactNode;
}

/**
 * Service Provider
 * 在组件树顶层提供ServiceRegistry
 */
export const ServiceProvider: React.FC<ServiceProviderProps> = ({
  serviceRegistry,
  children,
}) => {
  return (
    <ServiceContext.Provider value={serviceRegistry}>
      {children}
    </ServiceContext.Provider>
  );
};

/**
 * 使用ServiceRegistry的Hook
 * @throws 如果在ServiceProvider外部使用会抛出错误
 */
export function useServiceRegistry(): ServiceRegistry {
  const serviceRegistry = useContext(ServiceContext);
  
  if (!serviceRegistry) {
    throw new Error(
      'useServiceRegistry must be used within a ServiceProvider'
    );
  }
  
  return serviceRegistry;
}

/**
 * 使用DocumentService的Hook
 */
export function useDocumentService() {
  const serviceRegistry = useServiceRegistry();
  return serviceRegistry.getDocumentService();
}

/**
 * 使用HistoryService的Hook
 */
export function useHistoryService() {
  const serviceRegistry = useServiceRegistry();
  return serviceRegistry.getHistoryService();
}

/**
 * 使用EditorService的Hook
 */
export function useEditorService() {
  const serviceRegistry = useServiceRegistry();
  return serviceRegistry.getEditorService();
}

/**
 * 使用DocumentStore的Hook
 */
export function useDocumentStore() {
  const serviceRegistry = useServiceRegistry();
  return serviceRegistry.getDocumentStore();
}

/**
 * 使用UIStore的Hook
 */
export function useUIStore() {
  const serviceRegistry = useServiceRegistry();
  return serviceRegistry.getUIStore();
}

/**
 * 使用HistoryStore的Hook
 */
export function useHistoryStore() {
  const serviceRegistry = useServiceRegistry();
  return serviceRegistry.getHistoryStore();
}

/**
 * 使用DragDropStore的Hook
 */
export function useDragDropStore() {
  const serviceRegistry = useServiceRegistry();
  return serviceRegistry.getDragDropStore();
}

