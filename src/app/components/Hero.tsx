"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, Sparkles } from "lucide-react";

export default function Hero() {
  // Dropdown roles
  const roles = useMemo(
    () => [
      "Software Engineer",
      "Network Engineer",
      "Security Engineer",
      "DevOps Engineer",
      "Frontend Engineer",
      "Backend Engineer",
    ],
    []
  );

  // Typewriter suggestions (for the animated hint in the input)
  const typewriterWords = useMemo(
    () => ["Software Engineer", "Backend Engineer", "DevOps Engineer", "Security Engineer", "Network Engineer"],
    []
  );

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  // --- Typewriter state ---
  const [twWordIdx, setTwWordIdx] = useState(0);
  const [twText, setTwText] = useState("");
  const [twDeleting, setTwDeleting] = useState(false);

  // for positioning dropdown nicely (optional)
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Filter results
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return roles;
    return roles.filter((r) => r.toLowerCase().includes(q));
  }, [query, roles]);

  // Typewriter effect (types → pauses → deletes → next)
  useEffect(() => {
    const current = typewriterWords[twWordIdx] ?? "";
    const speed = twDeleting ? 30 : 45;

    const t = setTimeout(() => {
      if (!twDeleting) {
        // typing
        const next = current.slice(0, twText.length + 1);
        setTwText(next);

        if (next === current) {
          // pause before deleting
          setTimeout(() => setTwDeleting(true), 700);
        }
      } else {
        // deleting
        const next = current.slice(0, Math.max(0, twText.length - 1));
        setTwText(next);

        if (next.length === 0) {
          setTwDeleting(false);
          setTwWordIdx((i) => (i + 1) % typewriterWords.length);
        }
      }
    }, speed);

    return () => clearTimeout(t);
  }, [twDeleting, twText, twWordIdx, typewriterWords]);

  return (
    // ✅ IMPORTANT: overflow-x-hidden (not overflow-hidden) so dropdown won't be cut
    <section className="relative overflow-x-hidden bg-[#0B3BFF]">
      {/* Modern gradient glow layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#FFD66B] opacity-40 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-[#FF7A59] opacity-35 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/20">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Software Recruitment Specialists
            </div>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Elevate your career
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
              Search roles from leading tech teams. Fast, clear, and built for modern hiring in 2026.
            </p>

            {/* Search + Dropdown */}
            <div className="mt-6 w-full max-w-xl text-left">
              <div className="relative">
                {/* Search bar */}
                <div className="relative flex items-center gap-2 rounded-2xl bg-white/12 p-2 ring-1 ring-white/20 backdrop-blur">
                  <div className="flex items-center gap-2 pl-2 text-white/80">
                    <Search className="h-4 w-4" />
                  </div>

                  <div className="relative w-full">
                    <input
                      ref={inputRef}
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setOpen(true);
                      }}
                      onFocus={() => setOpen(true)}
                      onBlur={() => setTimeout(() => setOpen(false), 140)}
                      className="w-full bg-transparent px-2 py-3 text-sm text-white placeholder:text-transparent outline-none"
                      placeholder="type here"
                    />

                    {/* ✅ Typewriter placeholder overlay (only when input empty) */}
                    {query.length === 0 && (
                      <div className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-sm text-white/60">
                        <span className="mr-1">E.g.</span>
                        <span className="text-white/80">{twText}</span>
                        <span className="ml-0.5 inline-block h-4 w-[2px] align-middle bg-white/60 animate-pulse" />
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    className="rounded-xl bg-[#FFD66B] px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:shadow-md active:scale-[0.99]"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setOpen(true)}
                  >
                    Search jobs
                  </button>
                </div>

                {/* Helper line */}
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="mt-3 flex items-center justify-center gap-2 text-xs text-white/80 md:justify-start"
                >
                  <Sparkles className="h-4 w-4 text-yellow-200" />
                  Try: <span className="font-semibold text-white">{typewriterWords[twWordIdx]}</span>
                  <button
                    type="button"
                    className="ml-2 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15 hover:bg-white/15"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setQuery(typewriterWords[twWordIdx]);
                      setOpen(true);
                      inputRef.current?.focus();
                    }}
                  >
                    Use
                  </button>
                </motion.div>

                {/* ✅ DROPDOWN FIX:
                    - On MOBILE: it becomes normal block (NOT absolute), so it will NOT be cut
                    - On DESKTOP (md+): absolute dropdown like usual
                 */}
                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.985 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="
                        mt-4 overflow-hidden rounded-2xl bg-white/95 shadow-xl ring-1 ring-black/10 backdrop-blur
                        md:absolute md:left-0 md:right-0 md:mt-3 md:z-50
                      "
                    >
                      <div className="px-4 py-3 text-xs font-semibold text-slate-600">
                        Suggested roles
                      </div>

                      <div className="max-h-60 overflow-auto px-2 pb-3">
                        {filtered.length === 0 ? (
                          <div className="px-3 py-3 text-sm text-slate-600">
                            No matches. Try “security”, “devops”, “backend”.
                          </div>
                        ) : (
                          filtered.map((r) => (
                            <button
                              key={r}
                              type="button"
                              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm text-slate-800 hover:bg-slate-50"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                setQuery(r);
                                setOpen(false);
                              }}
                            >
                              <span className="font-semibold">{r}</span>
                              <span className="text-xs text-slate-500">Select</span>
                            </button>
                          ))
                        )}
                      </div>

                      <div className="border-t bg-white px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          {roles.map((r) => (
                            <button
                              key={r}
                              type="button"
                              className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                setQuery(r);
                                setOpen(false);
                              }}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mini stats */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-xs text-white ring-1 ring-white/15">
                <div className="font-bold">1,200+</div>
                <div className="text-white/70">Open roles</div>
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-xs text-white ring-1 ring-white/15">
                <div className="font-bold">48h</div>
                <div className="text-white/70">Avg response</div>
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-xs text-white ring-1 ring-white/15">
                <div className="font-bold">Top teams</div>
                <div className="text-white/70">Trusted partners</div>
              </div>
            </div>
          </motion.div>

          {/* Right image (keep on mobile too) */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
            className="mx-auto w-full max-w-md"
          >
            <div className="relative rounded-3xl bg-white/10 p-3 ring-1 ring-white/20 backdrop-blur">
              <div className="relative overflow-hidden rounded-2xl bg-white">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/Image/hero.jpg"
                    alt="Candidate"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-2 text-xs font-semibold text-slate-900 shadow">
                  Verified roles • Fast apply
                </div>
              </div>

              <div className="pointer-events-none absolute -bottom-6 -left-6 h-16 w-16 rounded-2xl bg-[#FFD66B] opacity-80 blur-sm" />
              <div className="pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-2xl bg-[#FF7A59] opacity-70 blur-sm" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}