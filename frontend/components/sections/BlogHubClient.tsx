"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
} from "@/data/content";

type BlogFilter = "All" | BlogCategory;

export function BlogHubClient() {
  const [activeCat, setActiveCat] = useState<BlogFilter>("All");
  const [query, setQuery] = useState("");
  const [collapsedIds, setCollapsedIds] = useState<Record<number, boolean>>({});

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catOk = activeCat === "All" || post.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [activeCat, query]);

  const toggleGuide = (id: number) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs: BlogFilter[] = ["All", ...BLOG_CATEGORIES];

  return (
    <>
      {/* Filter & Search Bar */}
      <div className="mt-8 flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 lg:flex-row lg:items-center">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter guides by category"
        >
          {tabs.map((tab) => {
            const isActive = activeCat === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCat(tab)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                  isActive
                    ? "border-yellow-400 bg-yellow-400 text-zinc-950 shadow-[0_0_16px_rgba(250,204,21,0.22)]"
                    : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-yellow-400/50 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="w-full lg:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search guides
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides..."
              className="w-full rounded-full border border-zinc-800 bg-zinc-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400"
            />
          </div>
        </div>
      </div>

      {/* 20 Guides List */}
      <div className="mt-8 space-y-5">
        {filteredPosts.map((post) => {
          const isCollapsed = Boolean(collapsedIds[post.id]);
          return (
            <article
              key={post.id}
              id={post.slug}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 transition hover:border-yellow-400/45"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span>{post.date}</span>
                <span aria-hidden="true">•</span>
                <span>{post.readTime}</span>
                <span aria-hidden="true">•</span>
                <span className="font-bold text-yellow-400">
                  {post.category}
                </span>
              </div>

              <h2 className="mt-2 text-xl font-black text-white sm:text-2xl">
                {post.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {post.summary}
              </p>

              {!isCollapsed && (
                <div className="mt-4 rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-4 space-y-2.5">
                  {post.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => toggleGuide(post.id)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-yellow-400 transition hover:text-yellow-300"
              >
                <span>{isCollapsed ? "Show guide" : "Hide guide"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </>
  );
}
