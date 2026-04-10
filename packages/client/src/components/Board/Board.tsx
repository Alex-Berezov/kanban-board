import type { Task } from '@kanban/shared'
import { TaskStatus } from '@kanban/shared'
import { Column } from '../Column/Column'
import { CreateTaskForm } from '../CreateTaskForm/CreateTaskForm'
import styles from './Board.module.css'

const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: TaskStatus.TODO, title: 'To Do' },
  { status: TaskStatus.IN_PROGRESS, title: 'In Progress' },
  { status: TaskStatus.DONE, title: 'Done' },
]

interface BoardProps {
  tasks: Task[]
  loading: boolean
  error: string | null
  onCreateTask: (title: string) => void
  onUpdateStatus: (id: number, status: TaskStatus) => void
  onDeleteTask: (id: number) => void
}

export function Board({
  tasks,
  loading,
  error,
  onCreateTask,
  onUpdateStatus,
  onDeleteTask,
}: BoardProps) {
  if (loading) return <p className={styles.message}>Loading...</p>
  if (error) return <p className={styles.error}>{error}</p>

  return (
    <>
      <CreateTaskForm onSubmit={onCreateTask} />
      <div className={styles.board}>
        {COLUMNS.map((col) => (
          <Column
            key={col.status}
            title={col.title}
            tasks={tasks.filter((t) => t.status === col.status)}
            onUpdateStatus={onUpdateStatus}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </>
  )
}
