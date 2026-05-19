import { useState, type FormEvent } from 'react'
import './App.css'

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState<string>("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const handleAddTodo = (event: FormEvent<HTMLFormElement>) => { 
    event.preventDefault(); // prevent default page reload 
    setTodos(prevTodo => [...prevTodo, { 
      id: crypto.randomUUID(),
      title: newTodo,
      completed: false }])
    setNewTodo("");
  };
  
  const handleDeleteTodo = (id: string) => {
    setTodos(prevTodo => prevTodo.filter(todo => todo.id !== id));
  }

  const handleToggleTodo = (id: string) => {
    setTodos(prevTodo => prevTodo.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed
    return true; // all todos
  });

  return (
    <div> 
      <h1>Todos App</h1>

      <form onSubmit={handleAddTodo}>
        <input
          placeholder="Add a new todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}/>
        <button type="submit">Add</button>
      </form>
    
      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <p>n items to complete</p>
      
      <ul>
        {filteredTodos.map(todo => (
          <li key={todo.id}>
            <input type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleTodo(todo.id)}/>
            <span>{todo.title}</span>
            <button>Edit</button>
            <button onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <button>Clear Completed</button>
    </div>
    
  );
}

export default App
