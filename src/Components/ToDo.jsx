import React, { useState } from 'react'
import TodoList from './TodoList';

const ToDo = () => {

    //Require two useState because 1st is updating input and 2nd is list
    const [text,setText] = useState("");
    const [todo,setTodo] = useState([]);

    //Here we have to pass event as an argument then only event action will happen
    const handleChange = (event)=>{
        //For every calling function event will trigger
        setText(event.target.value)
    }

    const handleAddTodo = ()=>{
        const newItems = {
            title : text,
            status : false,
            id: Date.now() + Math.random()
        };

        //For avoiding data replacement
        const todoAfterItemAddition = [...todo,newItems];
        setTodo(todoAfterItemAddition)
        setText("");
    };

    // console.log("text", text);
    // console.log("todo", todo);

    //Here todo is an array, item is an object
    function handleToggle(id){
      const todoAfterUpdation = todo.map((item)=>{
        return
          item.id === id ? {...item, status: !item.status} : item
      })
        setTodo(todoAfterUpdation);
    }

  return (
    <div>
      <div>
        {/*For storing this text */} {/*Here value is used to get null in text box after clicking add button*/}
        <input type="text" onChange={handleChange} value={text}/>
        {/*For storing the todo by clicking add button */}
        <button onClick={handleAddTodo}>Add</button>
      </div>
      <ul>
        <TodoList todo={todo} handleToggle={handleToggle}/>
      </ul>
    </div>
  )
}

export default ToDo