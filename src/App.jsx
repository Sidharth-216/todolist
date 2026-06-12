/*import {useState,useMemo,useEffect} from "react";
function App()
{
  let [todoList,setToDoList]=useState(()=>{
    let savedTodos=localStorage.getItem('todos')
    if(savedTodos){
      return JSON.parse(savedTodos)
    }
    return []
  })

  let saveToDoList=(event)=>{
    let toname=event.target.toname.value;
    if(!todoList.includes(toname))
    {
        let finalDoList=[...todoList,toname]
        setToDoList(finalDoList)
    }
    else
    {
      alert("ToDo Name already exist")
    }
    event.preventDefault();
  }
  let List=todoList.map((value,index)=>{
    return(
      <ToDoListItems value={value} key={index} 
      indexNumber={index} 
      todolist={todoList}
      setToDoList={setToDoList}
      />
    )

  })
  useEffect(()=>{
    localStorage.setItem('todos',JSON.stringify(todoList))},[todoList])
    return (
        <div className="App">
            <h2>ToDO List</h2>
            <form onSubmit={saveToDoList}>
                <input type="text" name="toname"/><button>Save</button>
            </form>
            <div className="outerDiv">
              <ul>
                {List}
              </ul>
            </div>
        </div>
    );
}
export default App;
function ToDoListItems({value,indexNumber,setToDoList,todolist})
{
  let [status,setStatus]=useState(false);
  let deleteRow=()=>{
    let finalData=todolist.filter((v,i)=>i!=indexNumber);
    setToDoList(finalData);
  }
  let checkStatus=()=>{
    setStatus(!status)
  }
  return(
    <li className={(status)?"completetodo":''}onClick={checkStatus}>{indexNumber +1}{value}<span onClick={deleteRow}>&times;</span></li>
  )
}

*/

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
  const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem('todos')

  if (savedTodos) {
    return JSON.parse(savedTodos)
  }

  return [
    createTodo('Plan the week'),
    createTodo('Review code changes'),
    createTodo('Ship the todo app'),
  ]
})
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
          <p className="eyebrow">Practise</p>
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
