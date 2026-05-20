import type { Todo } from './App';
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
    return (
        <ul>
            {todos.map(todo => (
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