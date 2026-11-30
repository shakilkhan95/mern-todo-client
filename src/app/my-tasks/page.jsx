"use client";
import EmptyTasks from "@/components/EmptyTaskPage";
import TodoCard from "@/components/ToDoCard";
import { authClient } from "@/lib/auth-client";
import { getUserTodos } from "@/lib/db";
import { Spinner } from "@heroui/react";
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

  if (isPending || loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <Spinner size="xl" />
        <span className="text-xs text-muted">Tasks Loading</span>
      </div>
    );
  }

  return (
    <div className="p-10">
      {todos.length === 0 ? (
        <EmptyTasks />
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {todos.map((todo) => (
            <TodoCard key={todo._id} todo={todo}/>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTasksPage;
