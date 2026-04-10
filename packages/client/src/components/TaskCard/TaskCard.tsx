import type { Task } from '@kanban/shared'
import { TaskStatus } from '@kanban/shared'
import styles from './TaskCard.module.css'

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: TaskStatus.TODO, label: 'To Do' },
  { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
  { value: TaskStatus.DONE, label: 'Done' },
]

interface TaskCardProps {
  task: Task
  onUpdateStatus: (id: number, status: TaskStatus) => void
  onDeleteTask: (id: number) => void
}

export function TaskCard({ task, onUpdateStatus, onDeleteTask }: TaskCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.id}>#{task.id}</span>
        <button
          className={styles.deleteBtn}
          onClick={() => onDeleteTask(task.id)}
          aria-label="Delete task"
        >
          ×
        </button>
      </div>
      <p className={styles.title}>{task.title}</p>
      <select
        className={styles.select}
        value={task.status}
        onChange={(e) => onUpdateStatus(task.id, e.target.value as TaskStatus)}
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
