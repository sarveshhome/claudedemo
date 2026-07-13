import { useState } from 'react'

function TodoInput({ onAdd, maxTitle, onError }) {
  const [title, setTitle] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const value = title.trim()
    if (!value) return
    if (value.length > maxTitle) {
      onError(`Title must be ${maxTitle} characters or fewer`)
      return
    }
    try {
      await onAdd(value)
      setTitle('')
    } catch (err) {
      onError(err.message)
    }
  }

  return (
    <form className="todo-input" onSubmit={submit}>
      <input
        type="text"
        value={title}
        maxLength={maxTitle}
        placeholder="What needs to be done?"
        onChange={(e) => setTitle(e.target.value)}
        aria-label="New todo title"
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default TodoInput