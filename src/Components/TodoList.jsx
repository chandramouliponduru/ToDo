import React from 'react'

const TodoList = ({todo, handleToggle}) => {
  return (
    <div>
        <>
          <ul>{todo.map((item)=>{
              return(
                 <li key={item.id}>{item.title} - {item.status ? "Completed" : "Not Completed"}
                   <button onClick={()=> handleToggle(id)}>Toggle</button>
                 </li>
             )
          })}</ul>
        </>
    </div>
  )
}

export default TodoList