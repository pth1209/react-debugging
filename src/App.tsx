import { useState } from 'react'
import TaskList from './components/TaskList'
import Counter from './components/Counter'
import UserProfile from './components/UserProfile'

interface User {
  id: number
  name: string
  email: string
}

function App() {
  const [tasks, setTasks] = useState<string[]>(['Learn React', 'Build an app'])
  const [user, setUser] = useState<User>({ id: 1, name: 'John Doe', email: 'john@example.com' })
  const [showProfile, setShowProfile] = useState(false)

  // BUG #1: This will cause an infinite re-render!
  // setShowProfile is called on every render
  if (user.name) {
    setShowProfile(true)
  }

  const addTask = (task: string) => {
    setTasks([...tasks, task])
  }

  const toggleProfile = () => {
    setShowProfile(!showProfile)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Debugging Challenge</h1>
        <button onClick={toggleProfile}>
          {showProfile ? 'Hide Profile' : 'Show Profile'}
        </button>
      </header>

      <main className="app-main">
        {showProfile && <UserProfile user={user} />}
        
        <div className="content-grid">
          <div className="section">
            <h2>Task Manager</h2>
            <TaskList tasks={tasks} onAddTask={addTask} />
          </div>
          
          <div className="section">
            <h2>Counter</h2>
            <Counter />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
