import type { TaskStatus } from './task-status.enum.js'

export interface Task {
  id: number
  title: string
  status: TaskStatus
}
