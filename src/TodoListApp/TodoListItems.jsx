function TodoListItems({todos, toggleCompleted}) {
  console.log(todos)


  return (
  
    <ul>

      {todos.map((todo, index) => {
        const {text} = todo
        return (
          <li style={{textDecoration: `${todo.isCompleted ? 'line-through' : 'initial'}`}} key={`todo-item-${index}`} onClick={() => toggleCompleted(index)}>{text}</li>
        )
      })}
    </ul>
 
 
  );
}


export default TodoListItems