import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "../layout/SectionHeading";
import { pages } from "../data/pagesData";

/** Home-page grid linking to the dedicated About / Experience / Projects / Skills pages. */
const ExplorePages = () => (
  <section
    id="explore"
    className="py-24 px-4 sm:px-6 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/70"
  >
    <div className="max-w-6xl mx-auto">
      <SectionHeading eyebrow="// explore" title="Get to know my work.">
        Dive into the details — who I am, where I&apos;ve worked, what
        I&apos;ve built and the tools I use.
      </SectionHeading>

      <ul className="grid sm:grid-cols-2 gap-5">
        {pages.map((page) => (
          <li key={page.path}>
            <Link
              to={page.path}
              className="group flex h-full flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 transition-all hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/5"
            >
              <span className="font-mono text-sm text-indigo-600 dark:text-indigo-400 mb-2">
                {page.eyebrow}
              </span>
              <span className="flex items-center justify-between gap-4 mb-3">
                <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {page.title}
                </span>
                <FiArrowUpRight className="shrink-0 text-xl text-slate-400 transition-all group-hover:text-indigo-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {page.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ExplorePages;
