import type { TodoModel } from "@/types/todo";

export default function ({ todo }: { todo: TodoModel }) {
  return <h2 className="text-slate-100">{todo.name}</h2>;
}
