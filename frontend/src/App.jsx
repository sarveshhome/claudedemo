import { useCallback, useEffect, useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import './App.css'

const MAX_TITLE = 280

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchTodos = useCallback(async () => {
    try {
      const res = await fetch('/api/todos')
      if (!res.ok) throw new Error('Failed to load todos')
      setTodos(await res.json())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  const addTodo = async (title) => {
    setError(null)
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      throw new Error(body.detail?.[0]?.msg || 'Failed to add todo')
    }
    const created = await res.json()
    setTodos((prev) => [created, ...prev])
  }

  const toggleTodo = async (id, completed) => {
    setError(null)
    const res = await fetch(`/api/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed }),
    })
    if (!res.ok) throw new Error('Failed to update todo')
    const updated = await res.json()
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
  }

  const deleteTodo = async (id) => {
    setError(null)
    const res = await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    if (!res.ok && res.status !== 204) throw new Error('Failed to delete todo')
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <main className="app">
      <h1>ClaudeTodo</h1>
      <TodoInput onAdd={addTodo} maxTitle={MAX_TITLE} onError={setError} />
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? (
        <p className="muted">Loading…</p>
      ) : (
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      )}
    </main>
  )
}

export default App