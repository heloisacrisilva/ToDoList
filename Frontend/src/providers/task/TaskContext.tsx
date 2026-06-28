"use client";

import React, {
  createContext,
  useContext,
  ReactNode,
  useEffect,
  useCallback,
  useState,
} from "react";
import { useFilter } from "../filters/FilterContext";
import { Status, Task } from "@/types";
import { toast } from "react-toastify";
import {
  CreateApiTask,
  createApiTasks,
  deleteApiTasks,
  getApiTasks,
  UpdateApiTask,
  updateApiTasks,
} from "@/actions/task";

interface TaskContextType {
  tasks: Task[];
  updateTask: (task: UpdateApiTask) => void;
  updateTaskStatus: (id: string, status: Status) => void;
  addTask: (task: CreateApiTask) => void;
  deleteTask: (id: string) => void;
}

const initialState: Partial<TaskContextType> = {
  tasks: [],
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

type Props = {
  children: ReactNode;
};

export const TaskProvider: React.FC<Props> = ({ children }) => {
  const { filters } = useFilter();
  const [tasks, setTasks] = useState<Task[]>(initialState.tasks as Task[]);

  const getTasks = useCallback(async () => {
    const apiTasks = await getApiTasks(filters);
    setTasks(apiTasks);
  }, [filters]);

  useEffect(() => {
    getTasks();
  }, [filters, getTasks]);

  const deleteTask = useCallback(async (id: string) => {
    try {
      await deleteApiTasks({ id });
      toast.success("Tarefa excluída com sucesso!");
      await getTasks();
    } catch (error) {
      console.log(error);
      toast.error("Houve algum erro, tente novamente");
    }
  }, [getTasks]);

  const updateTaskStatus = useCallback(async (id: string, status: Status) => {
    try {
      await updateApiTasks({ id, status });
      toast.success("Status atualizado com sucesso!");
      await getTasks();
    } catch (error) {
      console.log(error);
      toast.error("Houve algum erro, tente novamente");
    }
  }, [getTasks]);

  const updateTask = useCallback(async (task: UpdateApiTask) => {
    try {
      await updateApiTasks(task);
      toast.success("Tarefa atualizada com sucesso!");
      await getTasks();
    } catch (error) {
      console.log(error);
      toast.error("Houve algum erro, tente novamente");
    }
  }, [getTasks]);

  const addTask = useCallback(async (task: CreateApiTask) => {
    try {
      await createApiTasks(task);
      toast.success("Tarefa criada com sucesso!");
      await getTasks();
    } catch (error) {
      console.log(error);
      toast.error("Houve algum erro, tente novamente");
    }
  },[getTasks]);

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, updateTask, updateTaskStatus, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks deve ser usado dentro de um TaskProvider");
  }
  return context;
};
