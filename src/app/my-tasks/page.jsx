"use client";
import EmptyTasks from "@/components/EmptyTaskPage";
import TodoCard from "@/components/ToDoCard";
import { authClient } from "@/lib/auth-client";
import { getUserTodos } from "@/lib/db";
import { ArrowRight, Plus } from "@gravity-ui/icons";
import { Spinner } from "@heroui/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const MyTasksPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const userId = session?.user?.id;

  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return;
    const fetchTodos = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getUserTodos(userId);

        setTodos(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, [userId]);

  if (isPending || todos.length === 0) {
    return <EmptyTasks />;
  }

  return (
    <div className="p-10">
      {loading ? (
        <div className="h-screen flex flex-col items-center justify-center">
          <Spinner size="xl" />
          <span className="text-xs text-muted">Tasks Loading</span>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-semibold">Your Tasks</h1>
            {/* Add Task Button */}
            <Link
              href="/my-tasks/add-task"
              className="group mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-indigo-300"
            >
              <Plus size={19} />
              Add Task
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-5">
            {todos.map((todo) => (
              <TodoCard key={todo._id} todo={todo} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTasksPage;
