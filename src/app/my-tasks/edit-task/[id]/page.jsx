import EditTaskForm from "@/components/EditTaskForm";
import { Suspense } from "react";

const EditTaskPage = async ({ params }) => {
  const { id } = await params;
  return(
    <div>
      <Suspense fallback="Loading..."><EditTaskForm id={id}/></Suspense>
    </div>
  )
}

export default EditTaskPage;