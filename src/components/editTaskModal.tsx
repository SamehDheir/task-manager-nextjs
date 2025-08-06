"use client";

import { useEffect, useState } from "react";

type TaskType = {
  _id: string;
  title: string;
  description?: string;
  priority?: string;
  status?: string;
  dueDate?: string;
  isCompleted?: boolean;
};

type EditTaskModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedTask: TaskType) => void;
  task: TaskType | null;
};

export default function EditTaskModal({
  isOpen,
  onClose,
  onSave,
  task,
}: EditTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [status, setStatus] = useState("pending");
  const [dueDate, setDueDate] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDescription(task.description || "");
      setPriority(task.priority || "low");
      setStatus(task.status || "pending");
      setDueDate(
        task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : ""
      );
      setIsCompleted(task.isCompleted || false);
    }
  }, [task]);

  const handleSave = () => {
    if (!task) return;

    const updatedTask: TaskType = {
      ...task,
      title,
      description,
      priority,
      status,
      dueDate,
      isCompleted,
    };

    onSave(updatedTask); // تحديث المهمة في الصفحة الرئيسية
    onClose(); // إغلاق المودال
  };

  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-semibold mb-4">Edit Task</h2>

        <label className="block mb-2 text-sm font-medium">Task Title</label>
        <input
          className="w-full border rounded px-3 py-2 mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="block mb-2 text-sm font-medium">Description</label>
        <textarea
          className="w-full border rounded px-3 py-2 mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="block mb-2 text-sm font-medium">Priority</label>
        <select
          className="w-full border rounded px-3 py-2 mb-3"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <label className="block mb-2 text-sm font-medium">Status</label>
        <select
          className="w-full border rounded px-3 py-2 mb-3"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <label className="block mb-2 text-sm font-medium">Due Date</label>
        <input
          type="date"
          className="w-full border rounded px-3 py-2 mb-3"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={(e) => setIsCompleted(e.target.checked)}
            className="mr-2"
          />
          <label className="text-sm font-medium">Completed</label>
        </div>

        <div className="flex justify-end mt-4">
          <button
            onClick={onClose}
            className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
          >
            Close
          </button>
          <button
            onClick={handleSave}
            className="ml-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
