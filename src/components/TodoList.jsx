
import TodoItem from './TodoItem';

export default function TodoList({ todos, onDelete, onToggle }) {
    if (todos.length === 0) {
        return <p>No todos yet! Add one to get started.</p>;
    }

    return (
        <ul>
            {todos.map(todo => (
            <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={onDelete}
                onToggle={onToggle}
            />
            ))}
        </ul>
    );
}