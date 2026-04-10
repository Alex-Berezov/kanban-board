import type { Task, CreateTaskDto, UpdateTaskDto } from '@kanban/shared'

const API_URL = '/tasks'

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const message = body?.message ?? response.statusText
    throw new Error(message)
  }
  if (response.status === 204) return undefined as T
  return response.json()
}

export const tasksApi = {
  getAll(): Promise<Task[]> {
    return fetch(API_URL).then((r) => handleResponse<Task[]>(r))
  },

  create(dto: CreateTaskDto): Promise<Task> {
    return fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    }).then((r) => handleResponse<Task>(r))
  },

  update(id: number, dto: UpdateTaskDto): Promise<Task> {
    return fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    }).then((r) => handleResponse<Task>(r))
  },

  remove(id: number): Promise<void> {
    return fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    }).then((r) => handleResponse<void>(r))
  },
}
