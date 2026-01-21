import { useState } from "react"
import TodoListForm from "./TodoListForm"
import TodoListItems from "./TodoListItems"

function TodoListApp() {
    const [todoToAdd, setTodoToAdd] = useState('')
    const [todos, setTodos] = useState([])

    const addTodo = (event) => {
      event.preventDefault()
      const newTodo = {
        text: todoToAdd,
        isCompleted: false
      }
      const newTodoList = [...todos, newTodo]
      setTodos(newTodoList)
      setTodoToAdd('')
    }

    const toggleCompleted = (index) => {
      const todoToUpdate = todos[index]
      
      const newTodosArr = [
        ...todos.slice(0, index),
        {...todoToUpdate, isCompleted: !todoToUpdate.isCompleted}, 
         ...todos.slice(index + 1)
        ]
      setTodos(newTodosArr)
    }

  return (
    <div>
      <TodoListForm todoToAdd={todoToAdd} addTodo={addTodo} setTodoToAdd={setTodoToAdd}/>
      <TodoListItems todos={todos} toggleCompleted={toggleCompleted}/>
    </div>
  )
}

export default TodoListApp