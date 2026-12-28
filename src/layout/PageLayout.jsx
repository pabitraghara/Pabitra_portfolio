import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { pages } from "../data/pagesData";
import usePageMeta from "../hooks/usePageMeta";

/**
 * Wrapper for a dedicated page (About, Experience, Projects, Skills):
 * page intro + breadcrumb, the page content, and previous/next page links.
 */
const PageLayout = ({ page, children }) => {
  usePageMeta(page.title, page.description);

  const index = pages.findIndex((p) => p.path === page.path);
  const prev = pages[index - 1];
  const next = pages[index + 1];

  return (
    <main>
      <header className="relative isolate overflow-hidden pt-32 pb-12 px-4 sm:px-6">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6 font-mono text-sm">
            <ol className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <li>
                <Link
                  to="/"
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-indigo-600 dark:text-indigo-400">
                {page.label.toLowerCase()}
              </li>
            </ol>
          </nav>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white mb-5">
            {page.title}
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            {page.description}
          </p>
        </div>
      </header>

      {children}

      <nav
        aria-label="Page navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid sm:grid-cols-2 gap-4"
      >
        {prev ? (
          <Link
            to={prev.path}
            className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-indigo-400 transition-colors"
          >
            <span className="flex items-center gap-2 font-mono text-sm text-slate-500 dark:text-slate-400 mb-1">
              <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
              Previous
            </span>
            <span className="text-lg font-semibold text-slate-900 dark:text-white">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link
            to={next.path}
            className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-indigo-400 transition-colors sm:text-right"
          >
            <span className="flex items-center sm:justify-end gap-2 font-mono text-sm text-slate-500 dark:text-slate-400 mb-1">
              Next
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </span>
            <span className="text-lg font-semibold text-slate-900 dark:text-white">
              {next.title}
            </span>
          </Link>
        )}
      </nav>
    </main>
  );
};

export default PageLayout;
