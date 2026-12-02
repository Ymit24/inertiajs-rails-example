import { Head } from '@inertiajs/react'
import { version as react_version } from 'react'

import railsSvg from '/assets/rails.svg'
import inertiaSvg from '/assets/inertia.svg'
import reactSvg from '/assets/react.svg'

export default function InertiaExample(
  { rails_version, ruby_version, rack_version, inertia_rails_version }:
  { rails_version: string, ruby_version: string, rack_version: string, inertia_rails_version: string }
) {
  const versions = [
    ['Rails version:', rails_version],
    ['Rack version:', rack_version],
    ['Ruby version:', ruby_version],
    ['Inertia Rails version:', inertia_rails_version],
    ['React version:', react_version],
  ]

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-12 sm:px-8">
      <Head title="Ruby on Rails + Inertia + React" />

      <nav className="mb-10 flex items-center justify-center gap-3 sm:gap-6">
        <a
          href="https://rubyonrails.org"
          target="_blank"
          className="group flex h-24 w-24 items-center justify-center rounded-3xl border border-slate-200/80 bg-white/70 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg sm:h-32 sm:w-32 sm:p-6 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <img
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
            alt="Ruby on Rails Logo"
            src={railsSvg}
          />
        </a>
        <a
          href="https://inertia-rails.dev"
          target="_blank"
          className="group flex h-24 w-24 items-center justify-center rounded-3xl border border-slate-200/80 bg-white/70 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg sm:h-32 sm:w-32 sm:p-6 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <img
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
            src={inertiaSvg}
            alt="Inertia logo"
          />
        </a>
        <a
          href="https://react.dev"
          target="_blank"
          className="group flex h-24 w-24 items-center justify-center rounded-3xl border border-slate-200/80 bg-white/70 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg sm:h-32 sm:w-32 sm:p-6 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <img
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 motion-safe:animate-logo-spin"
            src={reactSvg}
            alt="React logo"
          />
        </a>
      </nav>

      <div className="w-full max-w-2xl rounded-3xl border border-slate-200/80 bg-white/80 px-6 py-8 shadow-[0_10px_40px_-15px_rgba(15,23,42,0.2)] backdrop-blur-sm sm:px-10 dark:border-slate-800 dark:bg-slate-900/70">
        <p className="text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Edit{' '}
          <code className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            app/javascript/pages/inertia_example/index.tsx
          </code>{' '}
          and save to test{' '}
          <abbr
            title="Hot Module Replacement"
            className="cursor-help decoration-slate-300 underline decoration-dotted underline-offset-4 dark:decoration-slate-600"
          >
            HMR
          </abbr>
          .
        </p>

        <ul className="mt-8 grid gap-x-8 gap-y-3 border-t border-slate-100 pt-6 text-xs sm:grid-cols-2 dark:border-slate-800">
          {versions.map(([label, value]) => (
            <li key={label} className="flex flex-wrap items-baseline gap-x-2 break-words">
              <strong className="font-semibold text-slate-600 dark:text-slate-300">{label}</strong>
              <span className="text-slate-400 dark:text-slate-500">{value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
