import {TodoItem} from'./TodoItem.jsx'
export function TodoList({
  todos,
  onToggleTodo,
  onDeleteTodo,
}) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggleTodo(todo.id)}
          />

          <span>
            {todo.text}
          </span>

          <button
            type="button"
            onClick={() => onDeleteTodo(todo.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}