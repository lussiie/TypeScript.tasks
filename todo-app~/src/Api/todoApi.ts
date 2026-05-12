const BASE_URL = "http://localhost:3001/todos";

export const getTodos = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const addTodo = async (title: string) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, completed: false })
  });
  return res.json();
};

export const deleteTodo = async (id: number) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
};

export const toggleTodo = async (id: number, completed: boolean) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed })
  });
  return res.json();
};