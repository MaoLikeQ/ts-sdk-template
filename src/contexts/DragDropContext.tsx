import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { ComponentInstance, CanvasState } from "@/types/drag-drop";

interface DragDropContextType {
  canvasState: CanvasState;
  updateComponents: (components: ComponentInstance[]) => void;
  selectComponent: (componentId?: string) => void;
  addToHistory: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const DragDropContext = createContext<DragDropContextType | null>(null);

export const useDragDropContext = () => {
  const context = useContext(DragDropContext);
  if (!context) {
    throw new Error("useDragDropContext must be used within DragDropProvider");
  }
  return context;
};

interface DragDropProviderProps {
  children: ReactNode;
  initialComponents?: ComponentInstance[];
}

export const DragDropProvider: React.FC<DragDropProviderProps> = ({ children, initialComponents = [] }) => {
  const [canvasState, dispatch] = useReducer(canvasReducer, {
    components: initialComponents,
    selectedComponentId: undefined,
    history: [initialComponents],
    historyIndex: 0,
  });

  const updateComponents = (components: ComponentInstance[]) => {
    dispatch({ type: "UPDATE_COMPONENTS", payload: components });
  };

  const selectComponent = (componentId?: string) => {
    dispatch({ type: "SELECT_COMPONENT", payload: componentId });
  };

  const addToHistory = () => {
    dispatch({ type: "ADD_TO_HISTORY" });
  };

  const undo = () => {
    dispatch({ type: "UNDO" });
  };

  const redo = () => {
    dispatch({ type: "REDO" });
  };

  const canUndo = canvasState.historyIndex > 0;
  const canRedo = canvasState.historyIndex < canvasState.history.length - 1;

  const contextValue: DragDropContextType = {
    canvasState,
    updateComponents,
    selectComponent,
    addToHistory,
    undo,
    redo,
    canUndo,
    canRedo,
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <DragDropContext.Provider value={contextValue}>{children}</DragDropContext.Provider>
    </DndProvider>
  );
};

// Reducer 函数
type Action =
  | { type: "UPDATE_COMPONENTS"; payload: ComponentInstance[] }
  | { type: "SELECT_COMPONENT"; payload?: string }
  | { type: "ADD_TO_HISTORY" }
  | { type: "UNDO" }
  | { type: "REDO" };

function canvasReducer(state: CanvasState, action: Action): CanvasState {
  switch (action.type) {
    case "UPDATE_COMPONENTS":
      return {
        ...state,
        components: action.payload,
      };

    case "SELECT_COMPONENT":
      return {
        ...state,
        selectedComponentId: action.payload,
      };

    case "ADD_TO_HISTORY":
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push([...state.components]);
      return {
        ...state,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };

    case "UNDO":
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1;
        return {
          ...state,
          components: [...state.history[newIndex]],
          historyIndex: newIndex,
          selectedComponentId: undefined,
        };
      }
      return state;

    case "REDO":
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1;
        return {
          ...state,
          components: [...state.history[newIndex]],
          historyIndex: newIndex,
          selectedComponentId: undefined,
        };
      }
      return state;

    default:
      return state;
  }
}
