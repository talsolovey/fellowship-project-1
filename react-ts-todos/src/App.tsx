import { useState, type FormEvent } from 'react'
import './App.css'

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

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
        <button>All</button>
        <button>Active</button>
        <button>Completed</button>
      </div>

      <p>n items to complete</p>
      
      <ul>
        {todos.map(todo => (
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
