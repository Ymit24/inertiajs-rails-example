import Todo from "@/components/todo";
import { TodoModel } from "@/types/todo";
import { Link } from "@inertiajs/react";

export default function ({ todo }: { todo: TodoModel }) {
  return (
    <>
      Todo show!
      <Todo todo={todo} />
      <Link href="/todo">Back</Link>
    </>
  );
}
