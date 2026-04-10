import { useState } from 'react'
import styles from './CreateTaskForm.module.css'

interface CreateTaskFormProps {
  onSubmit: (title: string) => void
}

export function CreateTaskForm({ onSubmit }: CreateTaskFormProps) {
  const [title, setTitle] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onSubmit(trimmed)
    setTitle('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="New task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className={styles.button} type="submit">
        Add
      </button>
    </form>
  )
}
