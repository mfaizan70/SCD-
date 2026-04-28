"use server";

// Check karein ke backend 3001 par hi chal raha hai
const API_URL = "http://localhost:3001/todo"; 

export async function getTodos() {
  try {
    const res = await fetch(API_URL, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    return []; // Agar backend band ho toh khali list dikhaye
  }
}

export async function createTodo(title: string, description: string) {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
}

export async function deleteTodo(id: number) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
}