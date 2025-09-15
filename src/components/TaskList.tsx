import { useState } from 'react'

interface TaskListProps {
  tasks: string[]
  onAddTask: (task: string) => void
  onDeleteTask: (index: number) => void
}

// BUG #2: TypeScript type mismatch
// The component expects onAddTask to receive a string, but we're passing a number
function TaskList({ tasks, onAddTask, onDeleteTask }: TaskListProps) {
  const [newTask, setNewTask] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTask.trim()) {
      // This should pass newTask (string) but we're passing tasks.length (number)
      onAddTask(newTask);
      // onAddTask(tasks.length) // This will cause a TypeScript error!
      setNewTask('')
    }
  }

  const handleDelete = (index: number) => {
    onDeleteTask(index)

  }

  return (
    <div className="task-list">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="task-input"
        />
        <button type="submit" className="add-button">Add Task</button>
      </form>
      
      <ul className="tasks">
        {tasks.map((task, index) => (
          <li key={index} className="task-item">
            <span>{task}</span>
            <button 
              onClick={() => handleDelete(index)}
              className="delete-button"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskList
