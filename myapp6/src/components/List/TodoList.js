import { useState } from "react";
import "./TodoList.css";
import TodoForm from "../Form/TodoForm";
import TodoItem from "../Item/TodoItem";
import ConfirmDelete from "../Button/ConfirmDelete"

export default function TodoList() {
    const [todos, setTodos] = useState([]);

    const [deleteId, setDeleteId] = useState(null);

    const todoToDelete = todos.find((t) => t.id === deleteId);

    const addTodo = (text) =>
        setTodos([...todos, {
            id: Date.now(),
            text,
            done: false
        }]);

    const toggleTodo = (id) =>
        setTodos(todos.map((t) => (t.id === id ? {
            ...t,
            done: !t.done
        } : t)));

    const confirmDelete = () => {
        setTodos(todos.filter((t) => t.id !== deleteId));
        setDeleteId(null);
    };

    return (
        <div className="todo-page">
            <div className="todo-app">
                <h1>Todo List</h1>
                <TodoForm onAdd={addTodo} />

                <ul className="todo-list">
                    {todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onToggle={toggleTodo}
                            onRemove={setDeleteId}
                        />
                    ))}
                </ul>
            </div>


            {todoToDelete && (
                <ConfirmDelete
                    text={todoToDelete.text}
                    onYes={confirmDelete}
                    onNo={() => setDeleteId(null)}
                />
            )}
        </div>
    );
}