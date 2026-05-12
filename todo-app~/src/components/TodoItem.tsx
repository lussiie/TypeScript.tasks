import type { Todo } from "../types/todo";

type Props = {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (todo: Todo) => void;
};

export default function TodoItem({ todo, onDelete, onToggle }: Props) {
  return (
    <div>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo)}
      />

      <span style={{ textDecoration: todo.completed ? "line-through" : "" }}>
        {todo.title}
      </span>

      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  );
}