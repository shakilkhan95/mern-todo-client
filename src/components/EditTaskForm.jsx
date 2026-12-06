
"use client";

import { updateTodo } from "@/lib/db";
import { useState } from "react";

export default function EditTaskForm({initialData}) {
  const [task, setTask] = useState(initialData);
  const [tagsInput, setTagsInput] = useState(
    initialData.tags.join(", ")
  );

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setTask((prevTask) => ({
      ...prevTask,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const updatedTask = {
        title: task.title,
        description: task.description,
        category: task.category,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate,
        isPinned: task.isPinned,
        isArchived: task.isArchived,
      tags: tagsInput
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag !== ""),
        updatedAt: new Date().toLocaleDateString(),
    };

    console.log("Updated Task:", updatedTask);

    await updateTodo(initialData.userId, initialData._id, updatedTask);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl space-y-5 rounded-xl border p-6 shadow-sm"
    >
      <div>
        <h2 className="text-2xl font-bold">Edit Task</h2>
        <p className="mt-1 text-sm text-gray-500">
          Update your task information.
        </p>
      </div>

      {/* Title */}
      <div>
        <label className="mb-1 block font-medium">Title</label>
        <input
          name="title"
          value={task.title}
          onChange={handleChange}
          required
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Description */}
      <div>
        <label className="mb-1 block font-medium">
          Description
        </label>
        <textarea
          name="description"
          value={task.description}
          onChange={handleChange}
          rows={3}
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Category */}
      <div>
        <label className="mb-1 block font-medium">Category</label>
        <input
          name="category"
          value={task.category}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Tags */}
      <div>
        <label className="mb-1 block font-medium">
          Tags (comma separated)
        </label>
        <input
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          placeholder="backend, database, api"
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Priority */}
      <div>
        <label className="mb-1 block font-medium">Priority</label>
        <select
          name="priority"
          value={task.priority}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* Status */}
      <div>
        <label className="mb-1 block font-medium">Status</label>
        <select
          name="status"
          value={task.status}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Due Date */}
      <div>
        <label className="mb-1 block font-medium">Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={task.dueDate}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Checkboxes */}
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isPinned"
            checked={task.isPinned}
            onChange={handleChange}
          />
          Pin this task
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isArchived"
            checked={task.isArchived}
            onChange={handleChange}
          />
          Archive this task
        </label>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Update Task
      </button>
    </form>
  );
}
