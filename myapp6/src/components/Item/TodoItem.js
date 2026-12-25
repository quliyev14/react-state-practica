export default function TodoItem({ todo, onToggle, onRemove }) {

    const handleToggle = () => onToggle(todo.id);
    
    const handleRemove = () => onRemove(todo.id);

    return (
        <li className="todo-item">
            <button
                className="todo-check"
                onClick={handleToggle}
            >
                {todo.done ? "✓" : ""}
            </button>
            <span className={`todo-text ${todo.done ? "done" : ""}`}>{todo.text}</span>
            <button
                className="todo-remove"
                onClick={handleRemove}>
                X
            </button>
        </li>
    );
}