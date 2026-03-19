
export default function TodoItem({ todo, onDelete, onToggle }) {
    return (
        <li className={todo.completed ? 'completed' : ''}>
        <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
        <button onClick={() => onDelete(todo.id)}>Delete</button>
        </li>
    );
}