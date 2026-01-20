function TodoListItems({todos}) {
  console.log(todos)


  return (
  
    <ul>

      {todos.map((todo, index) => {
        return (
          <li key={`todo-item-${index}`}>{todo}</li>
        )
      })}
    </ul>
 
 
  );
}


export default TodoListItems