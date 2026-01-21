import CountdownTimer from "./classBasedComponent"
import CountdownTimerFunc from "./funcBasedComponent"
import Picture from "./Picture"
import TodoListApp from "./TodoListApp/TodoListApp"

function App() {

  return (
    <div>
      {/* <h1>Hi Class!!</h1>
      <Picture imgUrl="https://placehold.co/200x100" altTagText="Placeholder"/>
      <Picture imgUrl="https://placehold.co/200x100" altTagText='Placeholder' /> */}
      <TodoListApp />
      {/* <CountdownTimer /> */}
      {/* <CountdownTimerFunc /> */}
    </div>
)
  
}

export default App
