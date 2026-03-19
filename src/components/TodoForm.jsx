
import { useState } from 'react';

export default function TodoForm({ onAdd }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onAdd(input);
            setInput('');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
        <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new todo..."
        />
        <button type="submit">Add Todo</button>
        </form>
    );
}
