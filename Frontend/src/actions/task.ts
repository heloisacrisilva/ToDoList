"use server";

import { Category, Priority, Status, Task } from "@/types";
import { api } from "./api";
import { Filters } from "@/providers/filters/FilterContext";

type ApiCategory = {
  ID: number;
  Name: string;
};

type ApiTask = {
  ID: number;
  CreatedAt: string;
  UpdatedAt: string;
  DeletedAt: null | string;
  Title: string;
  Description: string;
  Status: Status;
  CategoryID: number;
  Category: ApiCategory;
  Priority: Priority;
};

export type CreateApiTask = {
  category: string;
  description: string;
  priority: string;
  title: string;
};

export type UpdateApiTask = {
  id: string;
  category?: string;
  description?: string;
  priority?: string;
  title?: string;
  status?: string;
};

const traslateCategory = ({ ID, Name }: ApiCategory): Category => ({
  id: ID,
  name: Name,
});

const traslateTask = ({
  Category,
  CreatedAt,
  Description,
  ID,
  Priority,
  Status,
  Title,
}: ApiTask): Task => ({
  id: String(ID),
  title: Title,
  description: Description,
  priority: Priority,
  status: Status,
  creation_date: new Date(CreatedAt),
  category: traslateCategory(Category),
});

export const getApiTasks = async (params: Filters) => {
  try {
    const { category, ...rest } = params;
    const result = await api.get<ApiTask[]>("/tasks", {
      params: { ...rest, ...(category && { categoryId: params.category?.id }) },
    });
    return result.data.map((task) => traslateTask(task));
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const createApiTasks = async ({ category, ...rest }: CreateApiTask) => {
  const data = { ...rest, categoryId: Number(category) };
  try {
    await api.post<ApiTask>("/tasks", data);
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateApiTasks = async ({
  id,
  category,
  ...rest
}: UpdateApiTask) => {
  const data = { ...rest, ...(category && { categoryId: Number(category) }) };
  try {
    await api.patch(`/tasks/${id}`, data);
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteApiTasks = async ({ id }: { id: string }) => {
  try {
    await api.delete(`/tasks/${id}`);
  } catch (error) {
    console.error(error);
    throw error;
  }
};
