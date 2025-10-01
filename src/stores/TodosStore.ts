import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type Todo = {
  id: number;
  text: string;
  isCompleted: boolean;
};

type TodoStore = {
  todos: Todo[];
  addTask: (text: string) => void;
  deleteTask: (id: number) => void;
  completedTask: (id: number) => void;
  updateTask: (id: number, newText: string) => void;
};

export const useTodoStore = create<TodoStore>()(
  devtools(
    persist(
      (set) => ({
        todos: [],
        addTask: (text) =>
          set((state) => ({
            todos: [...state.todos, { id: Date.now(), text, isCompleted: false }],
          })),
        deleteTask: (id) =>
          set((state) => ({
            todos: state.todos.filter((todo) => todo.id !== id),
          })),
        completedTask: (id) =>
          set((state) => ({
            todos: state.todos.map((todo) =>
              todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
            ),
          })),
        updateTask: (id, newText) =>
          set((state) => ({
            todos: state.todos.map((todo) =>
              todo.id === id ? { ...todo, text: newText } : todo
            ),
          })),
      }),
      {
        name: "todo-storage", 
      }
    )
  )
);

export default useTodoStore;
