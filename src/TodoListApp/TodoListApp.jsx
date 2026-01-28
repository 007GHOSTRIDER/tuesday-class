import { useState } from "react"
import TodoListForm from "./TodoListForm"
import TodoListItems from "./TodoListItems"

function TodoListApp() {
    const [todoToAdd, setTodoToAdd] = useState('')
    const [todos, setTodos] = useState([])
    console.log("TODOS", todos)

    const addTodo = (event) => {
      event.preventDefault()
      // window.alert(`Form Submitted with: ${todoToAdd}`)

      //['cats', 'dogs', 'scones']
      const newTodo = {
        text: todoToAdd,
        isCompleted: false
      }

      const newTodoList = [...todos, newTodo]
      // newTodoList.push(todoToAdd)
      setTodos(newTodoList)
      setTodoToAdd('')
    }

    const toggleCompleted = (index) => {
      console.log("Completed", index)
      const todoToUpdate = todos[index]

      // todos[index].isComplete = !todos[index].isCompleted
      const newTodosArr = [...todos.slice(0, index), 
        {...todoToUpdate, isCompleted: !todoToUpdate.isCompleted},
         ...todos.slice(index +1)]
      console.log("NEW", newTodosArr)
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