import Todo from "@/components/todo";
import { TodoModel } from "@/types/todo";
import { Link } from "@inertiajs/react";
import { todo as todoRoute } from "@/routes";

export default function ({ todo }: { todo: TodoModel }) {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-12 sm:py-16">
      <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
          Todo show!
        </p>
        <div className="group mt-5 rounded-2xl bg-slate-50 px-5 py-4 dark:bg-slate-800/60">
          <Todo todo={todo} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6 dark:border-slate-800">
          <Link
            href="/todo"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
          >
            Back
          </Link>
          <Link
            href={todoRoute.destroy(todo)}
            method="delete"
            className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-white px-5 py-2.5 text-sm font-medium text-rose-600 shadow-sm transition hover:border-rose-300 hover:bg-rose-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 dark:border-rose-500/30 dark:bg-slate-800 dark:text-rose-300 dark:hover:border-rose-400/50 dark:hover:bg-rose-500/10 dark:focus-visible:ring-offset-[#111214]"
          >
            Delete
          </Link>
        </div>
      </div>
    </main>
  );
}
