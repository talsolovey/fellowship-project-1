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
  const [editingId, setEditingId] = useState<string | null>(null); // id of todo being edited
  const [editingTitle, setEditingTitle] = useState<string>(""); // controlled edit input

  const remainingTodosCount = todos.filter(todo => !todo.completed).length;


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

  const handleCompleteTodo = (id: string) => {
    setTodos(prevTodo => prevTodo.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed
    return true; // all todos
  });

  const handleEditTodo = (id: string, newTitle: string) => {
    setTodos(prevTodos => prevTodos.map(todo => todo.id === id ? { ...todo, title: newTitle } : todo));
    setEditingId(null);
    setEditingTitle("");
  }

  const handleClearCompletedTodos = () => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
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
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <p>{remainingTodosCount} items to complete</p>
      
      <ul>
        {filteredTodos.map(todo => (
          <li key={todo.id}>
            <input type="checkbox"
              checked={todo.completed}
              onChange={() => handleCompleteTodo(todo.id)}/>
            {editingId === todo.id ? (
              <>
                <input 
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                />
                <button
                  onClick={() => {
                    if (!editingTitle.trim()) return;
                    handleEditTodo(todo.id, editingTitle.trim());
                  }}
                >
                  Save
                </button>
            </>
            ) : (
              <>
              {todo.title}
              <button 
                onClick={() => {
                  setEditingId(todo.id);
                  setEditingTitle(todo.title);
                }}
              >
                Edit
              </button>
            </>
            )}

            <button onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <button onClick={handleClearCompletedTodos}>Clear Completed Todos</button>
    </div>
    
  );
}

export default App
