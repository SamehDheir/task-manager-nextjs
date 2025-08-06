"use client";

import { useEffect, useState } from "react";
import { fetchTasks, createTask, deleteTask, updateTask } from "@/lib/api/task";
import Modal from "@/components/modal";
import EditTaskModal from "@/components/editTaskModal";
import { toast } from "react-toastify";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";

// Define Task type locally since '../types' is missing
export type Task = {
  _id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "todo" | "in-progress" | "done";
  dueDate?: string;
  createdAt: string;
  completed?: boolean;
};

function CardTask() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("medium");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");
  const [newTaskStatus, setNewTaskStatus] = useState("todo");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);

  useEffect(() => {
    fetchTasks()
      .then(setTasks)
      .catch(() => toast.error("Failed to fetch tasks"));
  }, []);

  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) {
      toast.warning("Title cannot be empty");
      return;
    }
    setLoading(true);
    try {
      const newTask = await createTask({
        title: newTaskTitle,
        description: newTaskDescription,
        priority: newTaskPriority,
        dueDate: newTaskDueDate,
        status: newTaskStatus,
        createdAt: new Date().toISOString(),
      });
      const taskToAdd = newTask.data || newTask;
      setTasks([taskToAdd, ...tasks]);
      toast.success("Task added successfully");
      setNewTaskTitle("");
      setNewTaskDescription("");
      setNewTaskPriority("medium");
      setNewTaskDueDate("");
      setNewTaskStatus("todo");
      setOpen(false);
    } catch (err) {
      toast.error("Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTask = async (updatedTask: Task) => {
    try {
      const updated = await updateTask(updatedTask._id, {
        title: updatedTask.title,
        description: updatedTask.description,
        priority: updatedTask.priority,
        status: updatedTask.status,
        dueDate: updatedTask.dueDate,
        completed: updatedTask.completed,
      });

      const updatedFormatted: Task = {
        ...updatedTask,
        ...updated,
      };

      setTasks((prev) =>
        prev.map((t) => (t._id === updatedFormatted._id ? updatedFormatted : t))
      );

      setEditTask(null);
      toast.success("Task updated successfully");
    } catch (err) {
      toast.error("Failed to update task");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((task) => task._id !== id));
      toast.success("Task deleted successfully");
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setTasks(items);
  };

  return (
    <div className="max-w-4xl w-full mx-auto px-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6 space-y-4">
      <div className="mb-4 flex gap-2">
        <button
          className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
          onClick={() => setOpen(true)}
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <h2 className="text-xl font-semibold mb-4">Add New Task</h2>
        <div className="space-y-3">
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Title"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
          />
          <textarea
            className="w-full border rounded px-3 py-2"
            placeholder="Description"
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
          />
          <select
            className="w-full border rounded px-3 py-2"
            value={newTaskPriority}
            onChange={(e) => setNewTaskPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input
            type="date"
            className="w-full border rounded px-3 py-2"
            value={newTaskDueDate}
            onChange={(e) => setNewTaskDueDate(e.target.value)}
          />
          <select
            className="w-full border rounded px-3 py-2"
            value={newTaskStatus}
            onChange={(e) => setNewTaskStatus(e.target.value)}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <div className="flex justify-end">
            <button
              onClick={() => setOpen(false)}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button
              onClick={handleAddTask}
              disabled={loading}
              className="ml-2 bg-green-600 text-white px-4 py-2 rounded"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </Modal>

      <EditTaskModal
        isOpen={!!editTask}
        task={editTask}
        onClose={() => setEditTask(null)}
        onSave={handleUpdateTask} // الآن يقبل async دالة
      />

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="taskList">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-4"
            >
              {tasks.map((task, index) => (
                <Draggable key={task._id} draggableId={task._id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="rounded-2xl border shadow-sm p-6 bg-white dark:bg-zinc-800"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h2 className="text-lg font-semibold">{task.title}</h2>
                        <span className="text-sm text-muted-foreground">
                          {new Date(task.createdAt).toLocaleDateString("en-US")}
                        </span>
                      </div>
                      <p className="text-sm mb-2">{task.description}</p>
                      <p className="text-sm">Priority: {task.priority}</p>
                      <p className="text-sm">Status: {task.status}</p>
                      <p className="text-sm">
                        Due Date:{" "}
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString("en-US")
                          : "Not set"}
                      </p>
                      <div className="flex gap-2 mt-4">
                        <button
                          className="bg-blue-500 text-white px-3 py-1 rounded"
                          onClick={() => setEditTask(task)}
                        >
                          Edit
                        </button>
                        <button
                          className="bg-red-500 text-white px-3 py-1 rounded"
                          onClick={() => handleDelete(task._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default CardTask;
