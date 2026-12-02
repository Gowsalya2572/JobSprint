
import { Link, Route, Routes } from "react-router-dom";
import PublicLayout from "../src/layouts/PublicLayout";
import ToastProvider from "./components/feedback/ToastProvider";
import ErrorBoundary from "./components/feedback/ErrorBoundary";


function HomePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <span className="inline-block rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
        Your career preparation workspace
      </span>

      <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
        Collaborate with your goals.
        <span className="block text-indigo-600">
          Sprint towards your career.
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Organize your daily learning, practice coding, prepare for interviews
        and track your career progress in one place.
      </p>

      <div className="mt-10 flex flex-col justify-center gap-4  sm:flex-row">
        <Link
          to='/get-started'
          className="text-white rounded-lg bg-indigo-600 px-7 py-3 font-semibold transition hover:bg-indigo-700"
        >
          Get Started
        </Link>

        <Link
          to='/features'
          className="rounded-lg border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Explore Features
        </Link>
      </div>
    </section>
  );
}

function FeaturesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">
        JobSprint Features
      </h1>

      <p className="mt-4 max-w-2xl text-slate-600">
        Plan your day, track learning progress, practice JavaScript and React,
        prepare for interviews and organize your projects.
      </p>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">
        About JobSprint
      </h1>

      <p className="mt-4 max-w-2xl text-slate-600">
        JobSprint is a personal career preparation platform designed to help
        learners organize their goals and build consistent learning habits.
      </p>
    </section>
  );
}

function GetStartedPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">
        Start your JobSprint journey
      </h1>

      <p className="mt-4 text-slate-600">
        Your career preparation workspace starts here.
      </p>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
        Error 404
      </p>

      <h1 className="mt-4 text-4xl font-bold text-slate-900">
        Page not found
      </h1>

      <p className="mt-4 text-slate-600">
        The page you are looking for does not exist.
      </p>

      <Link
        to='/'
        className="mt-8 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
      >
        Back to Home
      </Link>
    </section>
  );
}

function AppRouter() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
           <Routes>
      <Route element={<PublicLayout />}>
        <Route path='/' element={<HomePage />} />
        <Route path='/features' element={<FeaturesPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/get-started' element={<GetStartedPage />} />
      </Route>

      <Route path='*' element={<NotFoundPage />} />
    </Routes>
        </div>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default AppRouter;

