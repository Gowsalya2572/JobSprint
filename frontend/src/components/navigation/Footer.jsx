
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Brand information */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <BriefcaseBusiness size={19} aria-hidden="true" />
            </span>

            <span className="text-lg font-bold text-slate-900">
              Job<span className="text-indigo-600">Sprint</span>
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
            Organize your learning, prepare for interviews, manage your
            projects and stay focused on your career goals.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Quick Links
          </h2>

          <ul className="mt-4 space-y-3 text-sm text-slate-500">
            <li>
              <Link className="hover:text-indigo-600" to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="hover:text-indigo-600" to="/features">
                Features
              </Link>
            </li>
            <li>
              <Link className="hover:text-indigo-600" to="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="hover:text-indigo-600" to="/get-started">
                Get Started
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact and social links */}
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Connect
          </h2>

          <p className="mt-4 text-sm text-slate-500">
            Have questions or feedback? Get in touch.
          </p>

          <div className="mt-4 flex items-center gap-4">
            <a
              href="mailto:hello@jobsprint.example"
              aria-label="Send an email"
              className="text-slate-500 transition hover:text-indigo-600"
            >
              <Mail size={20} aria-hidden="true" />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-500 transition hover:text-indigo-600"
            >
              Github
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 transition hover:text-indigo-600"
            >
             Linkedin
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-center text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {currentYear} JobSprint. All rights reserved.</p>
          <p>Built to help you move forward in your career.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
