import type { Todo } from './types';

interface TodoItemProps {
    todo: Todo;
    editingId: string | null;
    editingTitle: string;
    onDelete: (id: string) => void;
    onComplete: (id: string) => void;
    onStartEdit: (id: string, title: string) => void;
    onEditingTitleChange: (title: string) => void;
    onSaveEdit: (id: string) => void;
}

export default function TodoItem({ todo, editingId, editingTitle, onDelete, onComplete, onStartEdit, onEditingTitleChange, onSaveEdit }: TodoItemProps) {
  return (
    <li key={todo.id}>
    <input type="checkbox"
      checked={todo.completed}
      onChange={() => onComplete(todo.id)}/>
    {editingId === todo.id ? (
      <>
        <input 
          type="text"
          value={editingTitle}
          placeholder="Edit todo"
          onChange={(e) => onEditingTitleChange(e.target.value)}
        />
        <button
          onClick={() => onSaveEdit(todo.id)}
        >
          Save
        </button>
    </>
    ) : (
      <>
      <span>{todo.title}</span>
      <button onClick={() => onStartEdit(todo.id, todo.title)}>
        Edit
      </button>
    </>
    )}
    <button onClick={() => onDelete(todo.id)}>Delete</button>
  </li>
  )
}