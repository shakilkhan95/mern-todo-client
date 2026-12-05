"use client";
import { Archive, Circle, Pencil, Pin, Tag } from "@gravity-ui/icons";
import Link from "next/link";
import { BiCheckCircle } from "react-icons/bi";
import { BsTrash2 } from "react-icons/bs";
import { FaCalendarDays } from "react-icons/fa6";
import { LuClock3 } from "react-icons/lu";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  "in-progress": "bg-blue-50 text-blue-700",
  completed: "bg-emerald-50 text-emerald-700",
};

const priorityStyles = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-orange-50 text-orange-700",
  high: "bg-rose-50 text-rose-700",
};

const statusIcons = {
  pending: Circle,
  "in-progress": LuClock3,
  completed: BiCheckCircle,
};

const formatDate = (date) => {
  if (!date) return "No deadline";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const onEdit = (id) => {};

export default function TodoCard({ todo }) {
  const StatusIcon = statusIcons[todo.status] || Circle;

  return (
    <article className="group relative flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
              statusStyles[todo.status] || "bg-gray-100 text-gray-600"
            }`}
          >
            <StatusIcon size={14} />
            {todo.status?.replace("-", " ")}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
              priorityStyles[todo.priority] || "bg-gray-100 text-gray-600"
            }`}
          >
            {todo.priority} priority
          </span>
        </div>

        {todo.isPinned && (
          <Pin size={18} className="shrink-0 rotate-45 text-blue-600" />
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-gray-900">{todo.title}</h3>

        <p className="line-clamp-2 text-sm leading-6 text-gray-500">
          {todo.description || "No description available."}
        </p>
      </div>

      {/* Category */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <Tag size={15} />
        <span>{todo.category || "Uncategorized"}</span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {todo.tags?.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-gray-100 px-2.5 py-1 text-xs text-gray-600"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <FaCalendarDays size={15} />
          <span>{formatDate(todo.dueDate)}</span>
        </div>

        <div className="flex items-center gap-2">
          {todo.isArchived && (
            <span title="Archived" className="text-gray-400">
              <Archive size={16} />
            </span>
          )}
          <Link href={`/my-tasks/edit-task/${todo.userId}/${todo._id}`}>
            <button
              aria-label="Edit todo"
              className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
            >
              <Pencil size={16} />
            </button>
          </Link>

          <button
            onClick={() => onDelete?.(todo._id)}
            aria-label="Delete todo"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <BsTrash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
