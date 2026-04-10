import type { TaskStatus } from './task-status.enum.js'

export interface CreateTaskDto {
  title: string
  status?: TaskStatus
}

export interface UpdateTaskDto {
  title?: string
  status?: TaskStatus
}
