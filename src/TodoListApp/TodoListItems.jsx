function TodoListItems({todos, toggleCompleted}) {

  return (
    <ul>
      {todos.map((todo, index) => {
        const {text, isCompleted} = todo
        return (
          <li 
          style={{ textDecoration: `${isCompleted ? 'line-through' : 'initial'}`}} 
          key={`todo-item-${index}`} 
          onClick={() => toggleCompleted(index)}>
            {text}
          </li>
        )
      })}
    </ul> 
  );
}

export default TodoListItems