import { useState } from 'react'

export function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onAddTodo(text)
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="todo-input">
        Add a task
      </label>
      <input
        id="todo-input"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Add a task and press Enter"
        autoComplete="off"
      />
      <button type="submit">Add task</button>
    </form>
  )
}
