import { Board } from './components/Board/Board'
import { useTaskBoard } from './hooks/useTaskBoard'

export function App() {
  const { tasks, loading, error, createTask, updateStatus, deleteTask } = useTaskBoard()

  return (
    <div className="app">
      <h1>Kanban Board</h1>
      <Board
        tasks={tasks}
        loading={loading}
        error={error}
        onCreateTask={createTask}
        onUpdateStatus={updateStatus}
        onDeleteTask={deleteTask}
      />
    </div>
  )
}
