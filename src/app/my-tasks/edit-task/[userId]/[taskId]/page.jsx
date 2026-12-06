import EditTaskForm from "@/components/EditTaskForm";
import Fallback from "@/components/Fallback";
import { getTodoById } from "@/lib/db";
import { Suspense } from "react";

async function TaskLoader({ params }) {
  const { userId, taskId } = await params;
  const todo = await getTodoById(userId, taskId);

  return (
    <EditTaskForm
      userId={userId}
      taskId={taskId}
      initialData={todo}
    />
  );
}

const EditTaskPage = ({ params }) => {
  return (
    <div>
      <Suspense fallback={<Fallback />}>
        <TaskLoader params={params} />
      </Suspense>
    </div>
  );
};

export default EditTaskPage;