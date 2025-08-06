const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

export async function fetchTasks() {
  const res = await fetch(`${API_BASE_URL}/tasks`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("Failed to fetch tasks");
  const json = await res.json();
  return json.data;
}

export async function createTask(taskData: {
  title: string;
  description?: string;
  status?: string;
  priority?: string;
  dueDate?: string;
  createdAt: string;
  completed?: boolean;
}) {
  const res = await fetch(`${API_BASE_URL}/tasks`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });
  if (!res.ok) throw new Error("Failed to create task");
  return res.json();
}
export async function deleteTask(taskId: string) {
  const res = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete task");
  return res.json();
}

export async function updateTask(taskId: string, taskData: any) {
  const res = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });
  if (!res.ok) throw new Error("Failed to update task");

  const json = await res.json();
  return json.data || json;
}

