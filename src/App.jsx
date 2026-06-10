import { useMemo, useState } from 'react'
import './App.css'
import { TodoForm } from './components/TodoForm.jsx'
import { TodoFilters } from './components/TodoFilters.jsx'
import { TodoList } from './components/TodoList.jsx'

const FILTERS = {
  all: 'all',
  active: 'active',
  completed: 'completed',
}

function createTodo(text) {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false,
  }
}

function App() {
  const [todos, setTodos] = useState([
    createTodo('Plan the week'),
    createTodo('Review code changes'),
    createTodo('Ship the todo app'),
  ])
  const [filter, setFilter] = useState(FILTERS.all)

  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.length - activeCount

  const visibleTodos = useMemo(() => {
    if (filter === FILTERS.active) {
      return todos.filter((todo) => !todo.completed)
    }

    if (filter === FILTERS.completed) {
      return todos.filter((todo) => todo.completed)
    }

    return todos
  }, [filter, todos])

  function addTodo(text) {
    const trimmedText = text.trim()

    if (!trimmedText) {
      return
    }

    setTodos((currentTodos) => [createTodo(trimmedText), ...currentTodos])
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed))
  }

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Aniket's workspace</p>
          <h1>Todo list</h1>
          <p className="hero-text">
            Capture tasks, mark them done, and keep the list focused with simple
            component logic.
          </p>
        </div>

        <div className="stats-row" aria-label="Todo statistics">
          <article>
            <strong>{todos.length}</strong>
            <span>Total</span>
          </article>
          <article>
            <strong>{activeCount}</strong>
            <span>Active</span>
          </article>
          <article>
            <strong>{completedCount}</strong>
            <span>Done</span>
          </article>
        </div>
      </section>

      <section className="workspace-card" aria-label="Todo workspace">
        <TodoForm onAddTodo={addTodo} />
        <TodoFilters filter={filter} onChangeFilter={setFilter} />
        <TodoList
          todos={visibleTodos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
        />

        <footer className="workspace-footer">
          <p>
            Showing {visibleTodos.length} of {todos.length} task{todos.length === 1 ? '' : 's'}
          </p>
          <button
            type="button"
            className="ghost-button"
            onClick={clearCompleted}
            disabled={completedCount === 0}
          >
            Clear completed
          </button>
        </footer>
      </section>
    </main>
  )
}

export default App
