export function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li className={todo.completed ? 'todo-item is-complete' : 'todo-item'}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span>{todo.text}</span>
      </label>
      <button type="button" className="delete-button" onClick={() => onDeleteTodo(todo.id)}>
        Delete
      </button>
    </li>
  )
}
