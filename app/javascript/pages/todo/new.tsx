import { Form } from "@inertiajs/react";

export default function () {
  return (
    <main className="mx-auto w-full max-w-lg px-5 py-12 sm:py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        New Todo
      </h1>
      <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
        <Form action="/todo" method="post" className="space-y-6">
          <input
            type="text"
            name="name"
            required
            placeholder="What needs to be done?"
            className="block w-full rounded-xl border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111214]"
          >
            Create Todo
          </button>
        </Form>
      </div>
    </main>
  );
}
