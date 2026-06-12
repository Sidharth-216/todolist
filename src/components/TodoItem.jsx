
export function TodoItem({todos,onToggleTodo,onDeleteTodo})
{
    return(
        <li>
            <input
            type="checkbox"
            onChange={()=>onToggleTodo(todo.id)}/>
            <span>
                {todo.text}
            </span>
            <button 
            type="button"
            onClick={()=>onDeleteTodo(todo.id)}
            >
                Delete
            </button>
        </li>
    )
}