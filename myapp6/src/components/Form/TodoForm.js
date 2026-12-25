import { useState } from "react";

export default function TodoForm({ onAdd }) {
    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const value = text.trim();
        if (!value) return;
        onAdd(value);
        setText("");
    };

    const handleTextChange = (e) => setText(e.target.value)

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                name="text"
                value={text}
                onChange={handleTextChange}
                placeholder="New task..."
            />
            <button type="submit">ADD</button>
        </form>
    );
}