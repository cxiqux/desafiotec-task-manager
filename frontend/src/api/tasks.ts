import { httpClient } from './httpClient';
import type { CreateTaskInput, Task, TaskStatus, UpdateTaskInput } from '../types/task';

export async function getTasks(status?: TaskStatus): Promise<Task[]> {
  const { data } = await httpClient.get<Task[]>('/tasks', {
    params: status ? { status } : undefined,
  });
  return data;
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const { data } = await httpClient.post<Task>('/tasks', input);
  return data;
}

export async function updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
  const { data } = await httpClient.put<Task>(`/tasks/${id}`, input);
  return data;
}

export async function deleteTask(id: string): Promise<void> {
  await httpClient.delete(`/tasks/${id}`);
}
