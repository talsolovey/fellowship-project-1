import { useState, type FormEvent } from 'react'
import './App.css'
import TodoList from './TodoList';
import TodoInput from './TodoInput';
import TodoFilters from './TodoFilters';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]); // todo list state
  const [newTodo, setNewTodo] = useState<string>(""); // controlled input for new todo
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all"); 
  const [editingId, setEditingId] = useState<string | null>(null); // id of todo being edited
  const [editingTitle, setEditingTitle] = useState<string>(""); // controlled edit input

  const remainingTodosCount = todos.filter(todo => !todo.completed).length; // count computed every rerender

  // create new todo list with added id
  const handleAddTodo = (event: FormEvent<HTMLFormElement>) => { 
    event.preventDefault(); // prevent default page reload 
    setTodos(prevTodo => [...prevTodo, {
      id: crypto.randomUUID(),
      title: newTodo,
      completed: false }])
    setNewTodo("");
  };
  
  // filter put todo given id
  const handleDeleteTodo = (id: string) => {
    setTodos(prevTodo => prevTodo.filter(todo => todo.id !== id));
  }

  // set todo.completed = true
  const handleCompleteTodo = (id: string) => {
    setTodos(prevTodo => prevTodo.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  // filter list based on category
  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed
    return true; // all todos
  });
  
  // Edit button -> sets editing id and controlled input
  const handleStartEdit = (id: string, title: string) => {
    setEditingId(id);
    setEditingTitle(title);
  }

  // controlled input during edit
  const handleEditingTitleChange = (title: string) => {
    setEditingTitle(title);
  }

  // Save button -> replace edited todo with editedTitle
  const handleSaveEdit = (id: string) => {
    const trimmed = editingTitle.trim();
    if (!trimmed) return;
    setTodos(prevTodos =>
      prevTodos.map(todo => (todo.id === id ? { ...todo, title: trimmed } : todo))
    );

    // reset editing states
    setEditingId(null); 
    setEditingTitle("");
  }

  // filter out completed todos
  const handleClearCompletedTodos = () => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  }
  
  return (
    <div> 
      <h1>Todos App</h1>

      <TodoInput
        newTodo={newTodo}
        setNewTodo={setNewTodo}
        handleAddTodo={handleAddTodo}
      />
    
      <div>
        <TodoFilters setFilter={setFilter} />
      </div>

      <p>{remainingTodosCount} items to complete</p>
      
      <TodoList
        todos={filteredTodos}
        editingId={editingId}
        editingTitle={editingTitle}
        onDelete={handleDeleteTodo}
        onComplete={handleCompleteTodo}
        onStartEdit={handleStartEdit}
        onEditingTitleChange={handleEditingTitleChange}
        onSaveEdit={handleSaveEdit}
      />

      <button onClick={handleClearCompletedTodos}>Clear Completed Todos</button>
    </div>
    
  );
}

export default App
