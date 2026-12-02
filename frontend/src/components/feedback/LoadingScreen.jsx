import { LoaderCircle } from "lucide-react";

export default function LoadingScreen({
  message = "Preparing your workspace...",
}) {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950"
      role="status"
      aria-live="polite"
    >
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
          <LoaderCircle size={32} className="animate-spin" />
        </div>

        <h1 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
          JobSprint
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {message}
        </p>
      </div>
    </main>
  );
}