import {useState} from 'react'
export function TodoForm({onAddTodo})
{
    const[text,setText]=useState("");
    function handleonSubmit(event)
    {
        event.preventDefault();
        onAddTodo(text);
        setText("");
    }
    return(
        <form onSubmit={handleonSubmit}>
            <input
            type="text"
            value={text}
            onChange={(event)=>setText(event.target.value)}
            placeholder="enter the todo">
            </input>
            <button type="submit">
                Add todo
            </button>
        </form>
    );
}