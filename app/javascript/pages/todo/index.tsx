import Todo from "@/components/todo";
import { TodoModel } from "@/types/todo";
import { Link } from "@inertiajs/react";
import { useState } from "react";
import { todo as todoRoute } from "@/routes";

export default function ({ todos }: { todos: TodoModel[] }) {
  const [counter, setCounter] = useState(0);

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-12 sm:py-16">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Yo: {todos.length}
        </h2>
        <Link
          href={todoRoute.new()}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111214]"
        >
          new
        </Link>
      </div>

      <div className="mb-6 flex items-center gap-5 rounded-2xl border border-slate-200/80 bg-white/70 px-5 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
          {counter}
        </span>
        <button
          onClick={() => setCounter((count) => count + 1)}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-300 dark:focus-visible:ring-offset-[#111214]"
        >
          click me!
        </button>
      </div>

      <ul className="space-y-3">
        {todos.map((todo) => (
          <li key={todo.id}>
            <Link
              href={todoRoute.show(todo)}
              className="group block rounded-2xl border border-slate-200/80 bg-white/70 px-5 py-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/60"
            >
              <Todo todo={todo} />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
