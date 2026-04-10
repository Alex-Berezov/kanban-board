import { useCallback, useEffect, useState } from 'react'
import type { Task } from '@kanban/shared'
import type { TaskStatus } from '@kanban/shared'
import { tasksApi } from '../api/tasksApi'

interface UseTaskBoard {
  tasks: Task[]
  loading: boolean
  error: string | null
  createTask: (title: string) => Promise<void>
  updateStatus: (id: number, status: TaskStatus) => Promise<void>
  deleteTask: (id: number) => Promise<void>
}

export function useTaskBoard(): UseTaskBoard {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    tasksApi
      .getAll()
      .then(setTasks)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const createTask = useCallback(async (title: string) => {
    try {
      const task = await tasksApi.create({ title })
      setTasks((prev) => [...prev, task])
      setError(null)
    } catch (e) {
      setError((e as Error).message)
    }
  }, [])

  const updateStatus = useCallback(async (id: number, status: TaskStatus) => {
    try {
      const updated = await tasksApi.update(id, { status })
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)))
      setError(null)
    } catch (e) {
      setError((e as Error).message)
    }
  }, [])

  const deleteTask = useCallback(async (id: number) => {
    try {
      await tasksApi.remove(id)
      setTasks((prev) => prev.filter((t) => t.id !== id))
      setError(null)
    } catch (e) {
      setError((e as Error).message)
    }
  }, [])

  return { tasks, loading, error, createTask, updateStatus, deleteTask }
}
