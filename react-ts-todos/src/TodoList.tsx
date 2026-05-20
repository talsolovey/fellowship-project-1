import type { Todo } from './types';
import TodoItem from './TodoItem';

interface TodoListProps {
    todos: Todo[];
    editingId: string | null;
    editingTitle: string;
    onDelete: (id: string) => void;
    onComplete: (id: string) => void;
    onStartEdit: (id: string, title: string) => void;
    onEditingTitleChange: (title: string) => void;
    onSaveEdit: (id: string) => void;
}

export default function TodoList({ todos, editingId, editingTitle, onDelete, onComplete, onStartEdit, onEditingTitleChange, onSaveEdit }: TodoListProps) {
    if (todos.length === 0) {
        return <p>No todos to show</p>; // show message if no todos
    }

    return (  
        <ul>
            {todos.map((todo: Todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    editingId={editingId}
                    editingTitle={editingTitle}
                    onDelete={onDelete}
                    onComplete={onComplete}
                    onStartEdit={onStartEdit}
                    onEditingTitleChange={onEditingTitleChange}
                    onSaveEdit={onSaveEdit}
                />
            ))}
        </ul>
    )
}