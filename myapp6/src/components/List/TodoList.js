import { useRef, useState } from "react";
import { useImmer } from "use-immer"
import "./TodoList.css";
import TodoForm from "../Form/TodoForm";
import TodoItem from "../Item/TodoItem";
import ConfirmDelete from "../Button/ConfirmDelete"

const initialTasks = [
    { id: 1, text: "New Task1", done: false },
    { id: 2, text: "New Task2", done: false },
    { id: 3, text: "New Task3", done: false },
];


export default function TodoList() {
    const [todos, setTodos] = useImmer(initialTasks);
    const [deleteId, setDeleteId] = useState(null);
    const nextId = useRef(4);

    const todoToDelete = todos.find((t) => t.id === deleteId);

    const addTodo = (text) => {
        const id = nextId.current++;
        setTodos((draft) => {
            draft.push({ id, text, done: false });
        });
    };

    const toggleTodo = (id) =>
        setTodos((draft) => {
            const todo = draft.find((t) => t.id === id);
            todo.done = !todo.done;
        });

    const confirmDelete = () => {
        setTodos((draft) => {
            const index = draft.findIndex((t) => t.id === deleteId);
            draft.splice(index, 1);
        });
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