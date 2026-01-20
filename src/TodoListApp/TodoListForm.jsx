
function TodoListForm({todoToAdd, addTodo, setTodoToAdd}) {


    return (
    <div className="border-1">

      <form onSubmit={addTodo}>
        <label htmlFor="todo-input">Todo: </label>
        <input type="text" 
          id="todo-input" 
          value={todoToAdd} 
          onChange={event => setTodoToAdd(event.target.value)}/>
        <button type="submit">Add Todo</button>
      </form>

    </div>

  )
}

export default TodoListForm