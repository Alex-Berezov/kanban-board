import type { Task } from '@kanban/shared'
import type { TaskStatus } from '@kanban/shared'
import { TaskCard } from '../TaskCard/TaskCard'
import styles from './Column.module.css'

interface ColumnProps {
  title: string
  tasks: Task[]
  onUpdateStatus: (id: number, status: TaskStatus) => void
  onDeleteTask: (id: number) => void
}

export function Column({ title, tasks, onUpdateStatus, onDeleteTask }: ColumnProps) {
  return (
    <section className={styles.column}>
      <h2 className={styles.title}>
        {title} <span className={styles.count}>{tasks.length}</span>
      </h2>
      <div className={styles.list}>
        {tasks.length === 0 && <p className={styles.empty}>Нет задач</p>}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onUpdateStatus={onUpdateStatus}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </section>
  )
}
