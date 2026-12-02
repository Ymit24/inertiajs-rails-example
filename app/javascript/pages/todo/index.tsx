import Todo from "@/components/todo";
import { TodoModel } from "@/types/todo";
import { Link } from "@inertiajs/react";
import { useState } from "react";
import { todo as todoRoute } from "@/routes";

export default function ({ todos }: { todos: TodoModel[] }) {
  const [counter, setCounter] = useState(0);

  return (
    <>
      <h2 className="text-2xl text-slate-200">Yo: {todos.length}</h2>
      <span className="text-slate-200">{counter}</span>
      <button onClick={() => setCounter((count) => count + 1)}>click me!</button>
      {todos.map((todo) => (
        <Link href={todoRoute.show(todo)}>
          <Todo todo={todo} />
        </Link>
      ))}
      <Link href={todoRoute.new()}>new</Link>
    </>
  );
}
