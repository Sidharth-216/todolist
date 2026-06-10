import {useState} from "react";
function App()
{
  let [todoList,setToDoList]=useState([])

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
  let [status,setStatus,useSatus]=useState(false);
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