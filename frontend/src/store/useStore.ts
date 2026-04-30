import { create } from 'zustand';

interface Task {
  _id: string;
  title: string;
  type: string;
  time: string;
  status: string;
}

interface User {
  _id: string;
  name: string;
  role: string;
  email: string;
  points: number;
}

interface StoreState {
  user: User | null;
  tasks: Task[];
  setUser: (user: User | null) => void;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  updateUserPoints: (points: number) => void;
}

export const useStore = create<StoreState>((set) => ({
  user: null,
  tasks: [],
  setUser: (user) => set({ user }),
  setTasks: (tasks) => set({ tasks }),
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  updateTask: (updatedTask) => set((state) => ({
    tasks: state.tasks.map(t => t._id === updatedTask._id ? updatedTask : t)
  })),
  updateUserPoints: (points) => set((state) => ({
    user: state.user ? { ...state.user, points } : null
  }))
}));
