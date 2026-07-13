function TodoItem({ todo, onToggle, onDelete }) {
  const toggle = () => onToggle(todo.id, !todo.completed)

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={toggle}
          aria-label={`Mark "${todo.title}" ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span className="todo-title">{todo.title}</span>
      </label>
      <button
        type="button"
        className="delete"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.title}"`}
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem