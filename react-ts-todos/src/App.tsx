import { useState } from 'react'
import type React from 'react';
import './App.css'
import TodoList from './TodoList';
import TodoInput from './TodoInput';
import TodoFilters from './TodoFilters';
import { useTodos } from './hooks/useTodos';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

function App() {
  const [newTodo, setNewTodo] = useState<string>(""); // controlled input for new todo

  const { 
    filteredTodos,
    filter,
    setFilter,
    editingId,
    editingTitle,
    remainingTodosCount,
    addTodo, deleteTodo,
    completeTodo,
    startEdit,
    editingTitleChange,
    saveEdit,
    clearCompletedTodos,
  } = useTodos();

  // create new todo list with added id
  function handleAddTodo(event: React.FormEvent<HTMLFormElement>) { 
    event.preventDefault(); // prevent default page reload 
    addTodo(newTodo);
    setNewTodo("");
  };
  
  return (
    <div> 
      <h1>Todos App</h1>

      <TodoInput
        newTodo={newTodo}
        setNewTodo={setNewTodo}
        handleAddTodo={handleAddTodo}
      />
    
      <div>
        <TodoFilters
          filter={filter}
          setFilter={setFilter}
          remainingTodosCount={remainingTodosCount}
          clearCompletedTodos={clearCompletedTodos}
        />
      </div>

      <TodoList
        todos={filteredTodos} // show todos based on filter category
        editingId={editingId}
        editingTitle={editingTitle}
        onDelete={deleteTodo}
        onComplete={completeTodo}
        onStartEdit={startEdit}
        onEditingTitleChange={editingTitleChange}
        onSaveEdit={saveEdit}
      />
    </div>
    
  );
}

export default App
