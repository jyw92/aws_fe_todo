import { useEffect, useState, type FormEvent } from "react";
import "./App.css";

const API_URL = "http://localhost:4000/todos";

type Todo = {
  id: number;
  title: string;
  completed: number;
};

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");

  const fetchTodos = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTodos(data));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    });
    const created = await res.json();
    setTodos((prev) => [created, ...prev]);
    setNewTitle("");
  };

  const toggleTodo = async (todo: Todo) => {
    await fetch(`${API_URL}/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: todo.completed ? 0 : 1 }),
    });
    setTodos((prev) =>
      prev.map((t) =>
        t.id === todo.id ? { ...t, completed: todo.completed ? 0 : 1 } : t
      )
    );
  };

  const deleteTodo = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <h1>Todo</h1>

      <form className="add-form" onSubmit={addTodo}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="할 일을 입력하세요"
        />
        <button type="submit">추가</button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 && <li className="empty">할 일이 없습니다.</li>}
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <label>
              <input
                type="checkbox"
                checked={!!todo.completed}
                onChange={() => toggleTodo(todo)}
              />
              <span>{todo.title}</span>
            </label>
            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
