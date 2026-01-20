import { useState } from "react"
import TodoListForm from "./TodoListForm"
import TodoListItems from "./TodoListItems"

function TodoListApp() {
    const [todoToAdd, setTodoToAdd] = useState('')
    const [todos, setTodos] = useState([])

    const addTodo = (event) => {
      event.preventDefault()
      // window.alert(`Form Submitted with: ${todoToAdd}`)
      const newTodoList = [...todos, todoToAdd]
      // newTodoList.push(todoToAdd)
      setTodos(newTodoList)
      setTodoToAdd('')
    }


  return (
    <div>
      <TodoListForm todoToAdd={todoToAdd} addTodo={addTodo} setTodoToAdd={setTodoToAdd}/>
      <TodoListItems todos={todos} />
    </div>
  )
}

export default TodoListApp