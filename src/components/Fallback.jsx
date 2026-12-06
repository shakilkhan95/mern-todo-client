import { Spinner } from "@heroui/react";

const Fallback = () => (
  <div className="h-screen flex flex-col items-center justify-center">
    <Spinner size="xl" />
    <span className="text-xs text-muted">Tasks Loading</span>
  </div>
);

export default Fallback;