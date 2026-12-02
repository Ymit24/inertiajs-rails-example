import type { TodoModel } from "@/types/todo";

export default function ({ todo }: { todo: TodoModel }) {
  return (
    <h2 className="text-base font-medium text-slate-800 transition-colors group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-300">
      {todo.name}
    </h2>
  );
}
