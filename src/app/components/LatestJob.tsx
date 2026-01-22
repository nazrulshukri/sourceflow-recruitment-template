"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  MapPin,
  BadgePoundSterling,
  Clock,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Search,
  SlidersHorizontal,
} from "lucide-react";

type Variant =
  | "sun"
  | "ocean"
  | "peach"
  | "mint"
  | "lavender"
  | "graphite"
  | "aurora"
  | "cloud";

type JobTag =
  | "Python"
  | "JavaScript"
  | "DevOps"
  | "Java"
  | "Golang"
  | "Ruby"
  | "Flutter";

type Job = {
  id: string;
  title: string;
  tag: JobTag;
  location: string;
  salary: string;
  description: string;
  posted: string;
  variant: Variant;
};

// --- Tag icon mapping (make sure these exist in /public/Image/...) ---
const tagIcon: Record<JobTag, string> = {
  Python: "/Image/python.png",
  DevOps: "/Image/devops-2.svg",
  JavaScript: "/Image/JavaScript-logo.png",
  Java: "/Image/java.png",
  Golang: "/Image/Go-Logo_Blue.png",
  Ruby: "/Image/ruby_plain_wordmark_logo_icon_146362.png",
  Flutter: "/Image/flutter_icon_130936.png",
};

// --- Theme helpers ---
function cardTheme(v: Variant) {
  switch (v) {
    case "sun":
      return "bg-gradient-to-br from-yellow-200 via-yellow-100 to-white text-slate-900 ring-black/5";
    case "ocean":
      return "bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 text-white ring-white/15";
    case "peach":
      return "bg-gradient-to-br from-orange-200 via-orange-100 to-white text-slate-900 ring-black/5";
    case "mint":
      return "bg-gradient-to-br from-emerald-200 via-emerald-100 to-white text-slate-900 ring-black/5";
    case "lavender":
      return "bg-gradient-to-br from-violet-200 via-violet-100 to-white text-slate-900 ring-black/5";
    case "graphite":
      return "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-700 text-white ring-white/15";
    case "aurora":
      return "bg-gradient-to-br from-indigo-600 via-sky-600 to-emerald-500 text-white ring-white/15";
    case "cloud":
      return "bg-gradient-to-br from-white via-slate-50 to-slate-100 text-slate-900 ring-black/5";
  }
}

function chipTheme(tag: JobTag) {
  if (tag === "DevOps" || tag === "Golang") return "bg-white/15 text-white ring-white/20";
  return "bg-white/80 text-slate-900 ring-black/10";
}

// --- Generator (put this ABOVE your component) ---
const TAGS: JobTag[] = ["Python", "JavaScript", "DevOps", "Java", "Golang", "Ruby", "Flutter"];
const VARIANTS: Variant[] = ["sun", "ocean", "peach", "mint", "lavender", "graphite", "aurora", "cloud"];

function makeJobs(count: number): Job[] {
  const roles = ["Engineer", "Developer", "Specialist", "Lead", "Senior", "Associate"] as const;
  const titles = ["Backend", "Frontend", "Full-Stack", "Platform", "Mobile", "Data", "Cloud"] as const;
  const cities = ["London", "Manchester", "Remote (UK)", "Birmingham", "Leeds", "Bristol"] as const;

  const desc = [
    "Work with modern teams, ship features, and build high-quality products with great engineering culture.",
    "Own features end-to-end and collaborate with product & design to deliver polished experiences.",
    "Improve performance, reliability and observability with strong CI/CD and clean architecture.",
    "Build scalable systems and contribute to best practices, testing and code quality.",
  ];

  return Array.from({ length: count }, (_, i) => {
    const tag = TAGS[i % TAGS.length];

    // more professional look: tie color to tag (consistent branding)
    const variant =
      tag === "Python" ? "mint" :
      tag === "JavaScript" ? "peach" :
      tag === "DevOps" ? "ocean" :
      tag === "Java" ? "lavender" :
      tag === "Golang" ? "aurora" :
      tag === "Ruby" ? "sun" :
      "cloud"; // Flutter

    const title = `${titles[i % titles.length]} ${roles[i % roles.length]}`;
    const location = cities[i % cities.length];
    const salaryNumber = 55_000 + (i % 10) * 5_000; // £55k → £100k
    const postedDay = String((i % 28) + 1).padStart(2, "0");

    return {
      id: `job-${i + 1}`,
      tag,
      variant: variant as Variant,
      title,
      location,
      salary: `£${salaryNumber.toLocaleString()}`,
      description: desc[i % desc.length],
      posted: `Posted on ${postedDay}/01/2026`,
    };
  });
}

export default function LatestJobs() {
  // ✅ Featured carousel: 10 jobs (no duplicates due to different title/tag combo)
  const featured = useMemo(() => makeJobs(10), []);

  // ✅ Modal: 30 jobs
  const allJobs = useMemo(() => makeJobs(30), []);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allJobs;
    return allJobs.filter((j) => {
      return (
        j.title.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        j.tag.toLowerCase().includes(q)
      );
    });
  }, [allJobs, query]);

  const scrollByCards = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(520, el.clientWidth * 0.9);
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-slate-100">
      {/* premium background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-300/35 blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-orange-300/30 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm">
            Latest Jobs <span className="opacity-80">•</span> New roles weekly
          </div>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Latest Jobs
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Curated roles with fast feedback and modern teams. Swipe or use arrows to browse.
          </p>
        </motion.div>

        {/* Controls row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollByCards("left")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
              aria-label="Scroll left"
              type="button"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              onClick={() => scrollByCards("right")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
              aria-label="Scroll right"
              type="button"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="ml-2 hidden items-center gap-2 text-sm font-semibold text-slate-600 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Featured roles</span>
            </div>
          </div>

          <motion.button
            onClick={() => setOpen(true)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-md"
            type="button"
          >
            Browse 30 jobs
            <ArrowUpRight className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Horizontal carousel */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mt-6"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-slate-100 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-slate-100 to-transparent" />

          <div
            ref={scrollerRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-none scroll-smooth snap-x snap-mandatory"
          >
            {featured.map((job) => (
              <motion.article
                key={job.id}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={[
                  "group relative shrink-0 snap-start",
                  "w-[320px] sm:w-[360px]",
                  "rounded-3xl p-6 shadow-sm ring-1 transition hover:shadow-2xl",
                  cardTheme(job.variant),
                ].join(" ")}
              >
                <div
                  className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 blur-xl transition duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(700px circle at 20% 0%, rgba(59,130,246,0.18), transparent 55%), radial-gradient(700px circle at 80% 100%, rgba(249,115,22,0.16), transparent 55%)",
                  }}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <div
                    className={[
                      "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1",
                      chipTheme(job.tag),
                    ].join(" ")}
                  >
                    <span className="relative h-6 w-6 shrink-0">
                      <Image
                        src={tagIcon[job.tag]}
                        alt={job.tag}
                        fill
                        className="object-contain"
                        priority
                      />
                    </span>
                    {job.tag}
                  </div>

                  <span className="text-xs opacity-80">{job.posted}</span>
                </div>

                <h3 className="relative z-10 mt-4 text-xl font-extrabold tracking-tight">
                  {job.title}
                </h3>

                <div className="relative z-10 mt-3 space-y-2 text-sm opacity-90">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 opacity-80" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <BadgePoundSterling className="h-4 w-4 opacity-80" />
                    {job.salary}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 opacity-80" />
                    Full-time • Hybrid
                  </div>
                </div>

                <p className="relative z-10 mt-4 text-sm leading-relaxed opacity-90">
                  {job.description}
                </p>

                <motion.a
                  href="#"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className={[
                    "relative z-10 mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ring-1 transition",
                    job.variant === "ocean" || job.variant === "graphite" || job.variant === "aurora"
                      ? "bg-white/10 text-white ring-white/20 hover:bg-white/15"
                      : "bg-white text-slate-900 ring-black/10 hover:bg-white/90",
                  ].join(" ")}
                >
                  View this job <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="fixed left-1/2 top-1/2 z-[90] w-[94vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_40px_120px_rgba(2,6,23,0.25)]"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between border-b border-slate-200/70 bg-white/80 px-5 py-4 backdrop-blur">
                <div>
                  <div className="text-sm font-extrabold text-slate-900">Browse Jobs</div>
                  <div className="text-xs text-slate-600">
                    Showing <span className="font-semibold">{filtered.length}</span> jobs
                  </div>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:shadow"
                  aria-label="Close"
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-3 border-b border-slate-200/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-md">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search title, location, tag..."
                    className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm font-medium text-slate-900 outline-none transition focus:border-slate-300 focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </button>
              </div>

              <div className="max-h-[70vh] overflow-y-auto p-5">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((job) => (
                    <motion.article
                      key={job.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={[
                        "group relative rounded-3xl p-5 shadow-sm ring-1 transition hover:-translate-y-1 hover:shadow-xl",
                        cardTheme(job.variant),
                      ].join(" ")}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={[
                            "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1",
                            chipTheme(job.tag),
                          ].join(" ")}
                        >
                          <span className="relative h-5 w-5 shrink-0">
                            <Image
                              src={tagIcon[job.tag]}
                              alt={job.tag}
                              fill
                              className="object-contain"
                            />
                          </span>
                          {job.tag}
                        </div>
                        <span className="text-xs opacity-80">{job.posted}</span>
                      </div>

                      <h3 className="mt-3 text-base font-extrabold tracking-tight">{job.title}</h3>

                      <div className="mt-3 space-y-1 text-sm opacity-90">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 opacity-80" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <BadgePoundSterling className="h-4 w-4 opacity-80" />
                          {job.salary}
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed opacity-90 line-clamp-3">
                        {job.description}
                      </p>

                      <a
                        href="#"
                        className={[
                          "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ring-1 transition",
                          job.variant === "ocean" || job.variant === "graphite" || job.variant === "aurora"
                            ? "bg-white/10 text-white ring-white/20 hover:bg-white/15"
                            : "bg-white text-slate-900 ring-black/10 hover:bg-white/90",
                        ].join(" ")}
                      >
                        View this job <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </motion.article>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hide scrollbar */}
      <style jsx global>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}