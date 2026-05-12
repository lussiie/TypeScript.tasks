import { useEffect, useState } from "react";
import  type { Todo } from "./types/todo";

import {
  getTodos,
  addTodo,
  deleteTodo,
  toggleTodo
} from "./Api/todoApi";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  const handleAdd = async (title: string) => {
    const newTodo = await addTodo(title);
    setTodos([...todos, newTodo]);
  };

  const handleDelete = async (id: number) => {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleToggle = async (todo: Todo) => {
    const updated = await toggleTodo(todo.id, !todo.completed);

    setTodos(
      todos.map((t) => (t.id === todo.id ? updated : t))
    );
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "active") return !todo.completed;
    return true;
  });

  return (
    <div style={{ padding: 20 }}>
      <h1>Todo App</h1>

      <TodoForm onAdd={handleAdd} />

      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <TodoList
        todos={filteredTodos}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </div>
  );
}