"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import {
  Briefcase,
  Users,
  Layers,
  BookOpen,
  Upload,
  MessageCircle,
  ChevronDown,
  ArrowRight,
  X,
  FileText,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  User,
  Building2,
  Paperclip,
} from "lucide-react";

/* ---------------- Types ---------------- */
type NavItem = { title: string; desc: string; href: string };
type NavGroup = {
  label: string;
  icon: LucideIcon;
  items: NavItem[];
  cta: { title: string; desc: string; href: string };
};

const NAV: NavGroup[] = [
  {
    label: "For jobseekers",
    icon: Briefcase,
    items: [
      { title: "Browse jobs", desc: "Find roles that match your skills", href: "#" },
      { title: "Upload CV", desc: "Get discovered faster by recruiters", href: "#" },
      { title: "Salary insights", desc: "Know your market value", href: "#" },
      { title: "Career advice", desc: "Guides, templates & tips", href: "#" },
    ],
    cta: { title: "Create profile", desc: "Get matched to roles", href: "#" },
  },
  {
    label: "For clients",
    icon: Users,
    items: [
      { title: "Hire talent", desc: "Shortlist vetted candidates", href: "#" },
      { title: "Request a recruiter", desc: "We’ll contact you within 24h", href: "#" },
      { title: "Pricing", desc: "Flexible hiring packages", href: "#" },
      { title: "Success stories", desc: "See outcomes & case studies", href: "#" },
    ],
    cta: { title: "Book a call", desc: "Talk to an expert", href: "#" },
  },
  {
    label: "Sectors",
    icon: Layers,
    items: [
      { title: "Software Engineering", desc: "Backend, frontend, full-stack", href: "#" },
      { title: "Data & AI", desc: "ML, data engineering, analytics", href: "#" },
      { title: "Cloud & DevOps", desc: "Platform, SRE, infrastructure", href: "#" },
      { title: "Product & Design", desc: "PM, UX, UI, research", href: "#" },
    ],
    cta: { title: "Explore sectors", desc: "Find your niche", href: "#" },
  },
  {
    label: "Resources",
    icon: BookOpen,
    items: [
      { title: "Interview prep", desc: "Questions & frameworks", href: "#" },
      { title: "CV templates", desc: "Clean, ATS-friendly layouts", href: "#" },
      { title: "Market reports", desc: "Trends and hiring outlook", href: "#" },
      { title: "Blog", desc: "Articles for jobseekers & teams", href: "#" },
    ],
    cta: { title: "Read latest", desc: "New posts weekly", href: "#" },
  },
];

/* ---------------- Hooks ---------------- */
function useClickOutside<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  onOutside: () => void
) {
  useEffect(() => {
    const handler = (e: MouseEvent | TouchEvent) => {
      const el = ref.current;
      if (!el) return;
      const target = e.target as Node | null;
      if (target && !el.contains(target)) onOutside();
    };

    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [ref, onOutside]);
}

function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}

/* ---------------- Confetti Burst ---------------- */
function ConfettiBurst({ show }: { show: boolean }) {
  if (!show) return null;
  const pieces = Array.from({ length: 26 }, (_, i) => i);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.22), rgba(16,185,129,0.18), rgba(249,115,22,0.12), transparent 72%)",
        }}
      />

      {pieces.map((i) => {
        const angle = (i / pieces.length) * Math.PI * 2;
        const distance = 150 + (i % 7) * 16;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        const rotate = (i * 41) % 360;

        return (
          <motion.span
            key={i}
            initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.8 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: [0, x * 0.2, x],
              y: [0, y * 0.2, y + 48],
              rotate: [0, rotate, rotate + 140],
              scale: [0.8, 1, 1, 0.95],
            }}
            transition={{ duration: 1.05, ease: "easeOut", delay: i * 0.012 }}
            className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-sm"
            style={{
              background: ["#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#06b6d4"][i % 5],
              boxShadow: "0 10px 30px rgba(2,6,23,0.15)",
            }}
          />
        );
      })}
    </div>
  );
}

/* ---------------- Modal Shell ---------------- */
function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-slate-900/45 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed left-1/2 top-1/2 z-[90] w-[94vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_40px_120px_rgba(2,6,23,0.28)]"
            role="dialog"
            aria-modal="true"
          >
            <div className="relative border-b border-slate-200/70 bg-white/80 px-5 py-4 backdrop-blur">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 via-sky-600/10 to-emerald-500/10" />
              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-extrabold text-slate-900">{title}</div>
                  {subtitle && <div className="mt-1 text-xs text-slate-600">{subtitle}</div>}
                </div>
                <button
                  onClick={onClose}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:shadow"
                  aria-label="Close"
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="p-5">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Upload CV Modal ---------------- */
type UploadStep = "form" | "uploading" | "success";

function UploadCvModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState<UploadStep>("form");
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    if (!open) {
      setStep("form");
      setFile(null);
      setProgress(0);
      setCelebrate(false);
    }
  }, [open]);

  const startUpload = async () => {
    if (!file) return;
    setStep("uploading");
    setProgress(0);
    setCelebrate(false);

    const total = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setProgress(Math.round(t * 100));
      if (t < 1) requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setCelebrate(true);
          setStep("success");
        }, 250);
      }
    };
    requestAnimationFrame(tick);
  };

  const onPickFile = (f?: File | null) => {
    if (!f) return;
    const okTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!okTypes.includes(f.type)) return alert("Please upload a PDF or Word document.");
    if (f.size > 5 * 1024 * 1024) return alert("Max file size is 5MB.");
    setFile(f);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Upload your CV"
      subtitle="PDF/DOCX only • Max 5MB • You’ll get a confirmation instantly"
    >
      {step === "form" && (
        <div className="space-y-4">
          <label className="group relative block cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/6 via-sky-600/6 to-emerald-500/6 opacity-0 transition group-hover:opacity-100" />

            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) => onPickFile(e.target.files?.[0] ?? null)}
            />

            <div className="relative flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white shadow-sm">
                <Upload className="h-5 w-5" />
              </div>

              <div className="flex-1">
                <div className="text-sm font-extrabold text-slate-900">
                  Drag & drop your CV here, or click to browse
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  Tip: Use a clear filename like{" "}
                  <span className="font-semibold">Nazrul_Shukri_CV.pdf</span>
                </div>

                {file && (
                  <div className="mt-3 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                    <FileText className="h-4 w-4 text-slate-700" />
                    <div className="text-xs font-semibold text-slate-900">
                      {file.name}
                      <span className="ml-2 font-normal text-slate-500">
                        ({Math.round(file.size / 1024)} KB)
                      </span>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1 text-xs text-slate-500">
                      <Paperclip className="h-3.5 w-3.5" /> attached
                    </span>
                  </div>
                )}
              </div>
            </div>
          </label>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-slate-600">
              We’ll keep your data secure and never share without consent.
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow"
                type="button"
              >
                Cancel
              </button>

              <motion.button
                onClick={startUpload}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={!file}
                className={[
                  "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold text-white shadow-sm transition",
                  file ? "bg-slate-900 hover:shadow-md" : "cursor-not-allowed bg-slate-300",
                ].join(" ")}
                type="button"
              >
                Upload now <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>
      )}

      {step === "uploading" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-extrabold text-slate-900">Uploading…</div>
              <div className="mt-1 text-xs text-slate-600">Please don’t close this window.</div>
            </div>
            <div className="text-sm font-extrabold text-slate-900">{progress}%</div>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.2 }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-500"
            />
          </div>

          {file && (
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-600">
              <FileText className="h-4 w-4" /> {file.name}
            </div>
          )}
        </div>
      )}

      {step === "success" && (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6">
            <ConfettiBurst show={celebrate} />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-sky-600/10 to-emerald-500/10" />

            <div className="relative flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-white shadow-sm">
                <CheckCircle2 className="h-6 w-6" />
              </div>

              <div className="flex-1">
                <div className="text-sm font-extrabold text-slate-900">CV uploaded successfully</div>
                <div className="mt-1 text-xs text-slate-600">
                  Our team will review your profile. You’ll receive an update soon.
                </div>

                {file && (
                  <div className="mt-3 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2">
                    <FileText className="h-4 w-4 text-slate-700" />
                    <div className="text-xs font-semibold text-slate-900">{file.name}</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <motion.button
              onClick={onClose}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:shadow-md"
              type="button"
            >
              Done <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* ---------------- Contact Modal ---------------- */
type ContactStep = "form" | "sending" | "success";

function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState<ContactStep>("form");
  const [progress, setProgress] = useState(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    if (!open) {
      setStep("form");
      setProgress(0);
      setForm({ name: "", email: "", company: "", phone: "", message: "" });
    }
  }, [open]);

  const canSend =
    form.name.trim() && form.email.trim() && form.message.trim() && form.email.includes("@");

  const send = async () => {
    if (!canSend) return;
    setStep("sending");
    setProgress(0);

    const total = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setProgress(Math.round(t * 100));
      if (t < 1) requestAnimationFrame(tick);
      else setTimeout(() => setStep("success"), 200);
    };
    requestAnimationFrame(tick);
  };

  return (
    <ModalShell open={open} onClose={onClose} title="Contact us" subtitle="We reply within 24 hours">
      {step === "form" && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Your name" icon={User} value={form.name} onChange={(v) => setForm((s) => ({ ...s, name: v }))} placeholder="Muhammad Nazrul" />
            <Field label="Email" icon={Mail} value={form.email} onChange={(v) => setForm((s) => ({ ...s, email: v }))} placeholder="you@email.com" />
            <Field label="Company (optional)" icon={Building2} value={form.company} onChange={(v) => setForm((s) => ({ ...s, company: v }))} placeholder="Company name" />
            <Field label="Phone (optional)" icon={Phone} value={form.phone} onChange={(v) => setForm((s) => ({ ...s, phone: v }))} placeholder="+60..." />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 text-xs font-bold text-slate-700">Message</div>
            <textarea
              value={form.message}
              onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
              placeholder="Hi team, we’re hiring for…"
              className="min-h-[120px] w-full resize-none rounded-2xl border border-slate-200 bg-white p-3 text-sm font-medium text-slate-900 outline-none transition focus:border-slate-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              onClick={onClose}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow"
              type="button"
            >
              Cancel
            </button>
            <motion.button
              onClick={send}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              disabled={!canSend}
              className={[
                "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold text-white shadow-sm transition",
                canSend ? "bg-slate-900 hover:shadow-md" : "cursor-not-allowed bg-slate-300",
              ].join(" ")}
              type="button"
            >
              Send message <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      )}

      {step === "sending" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-extrabold text-slate-900">Sending…</div>
              <div className="mt-1 text-xs text-slate-600">Please wait.</div>
            </div>
            <div className="text-sm font-extrabold text-slate-900">{progress}%</div>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.2 }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-500"
            />
          </div>
        </div>
      )}

      {step === "success" && (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-sky-600/10 to-emerald-500/10" />
            <div className="relative flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-white shadow-sm">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-extrabold text-slate-900">Message sent successfully</div>
                <div className="mt-1 text-xs text-slate-600">We’ll get back to you within 24 hours.</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <motion.button
              onClick={onClose}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:shadow-md"
              type="button"
            >
              Done <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* ---------------- Field ---------------- */
function Field({
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  icon: LucideIcon;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 text-xs font-bold text-slate-700">{label}</div>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm font-medium text-slate-900 outline-none transition focus:border-slate-300 focus:ring-4 focus:ring-blue-100"
        />
      </div>
    </div>
  );
}

/* ---------------- Navbar ---------------- */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const [uploadOpen, setUploadOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  useClickOutside(wrapRef, () => setActive(null));

  const activeMenu = useMemo(() => NAV.find((x) => x.label === active) ?? null, [active]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <div className="border-b border-slate-200/60 bg-white/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            {/* Brand */}
            <a href="#" className="group inline-flex items-center gap-2">
              <span className="relative grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400 shadow-sm">
                <span className="h-4 w-4 rounded-full bg-white/90" />
              </span>
              <div className="leading-tight">
                <div className="font-extrabold tracking-tight text-slate-900">
                  Software{" "}
                  <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-600 bg-clip-text text-transparent">
                    Recruitment
                  </span>{" "}
                  co.
                </div>
                <div className="text-xs text-slate-500">Modern hiring, faster.</div>
              </div>
            </a>

            {/* Desktop nav */}
            <div className="relative hidden md:block" ref={wrapRef}>
              <nav className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                {NAV.map((l) => {
                  const Icon = l.icon;
                  const isOpen = active === l.label;

                  return (
                    <button
                      key={l.label}
                      type="button"
                      onMouseEnter={() => setActive(l.label)}
                      onFocus={() => setActive(l.label)}
                      onClick={() => setActive(isOpen ? null : l.label)}
                      className={[
                        "group inline-flex items-center gap-2 rounded-2xl px-4 py-2 transition",
                        "hover:bg-slate-900/5 hover:text-slate-900",
                        isOpen ? "bg-slate-900/5 text-slate-900" : "",
                      ].join(" ")}
                      aria-expanded={isOpen}
                    >
                      <Icon className="h-4 w-4 opacity-80 group-hover:opacity-100" />
                      <span>{l.label}</span>
                      <ChevronDown
                        className={[
                          "h-4 w-4 opacity-70 transition",
                          isOpen ? "rotate-180 opacity-100" : "",
                        ].join(" ")}
                      />
                    </button>
                  );
                })}
              </nav>

              <AnimatePresence>
                {activeMenu && (
                  <motion.div
                    key={activeMenu.label}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute left-0 top-[calc(100%+14px)] w-[720px] overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 shadow-[0_30px_90px_rgba(2,6,23,0.18)] backdrop-blur-xl"
                    onMouseLeave={() => setActive(null)}
                  >
                    <div className="grid grid-cols-3 gap-0">
                      <div className="col-span-2 p-4">
                        <div className="mb-3 flex items-center gap-2 px-2">
                          <activeMenu.icon className="h-5 w-5 text-slate-800" />
                          <div className="text-sm font-extrabold text-slate-900">
                            {activeMenu.label}
                          </div>
                          <div className="ml-auto h-2 w-2 rounded-full bg-emerald-400" />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          {activeMenu.items.map((it) => (
                            <a
                              key={it.title}
                              href={it.href}
                              className="group rounded-2xl border border-slate-200/60 bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
                            >
                              <div className="flex items-center gap-2">
                                <div className="text-sm font-bold text-slate-900">{it.title}</div>
                                <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:opacity-70" />
                              </div>
                              <div className="mt-1 text-xs text-slate-500">{it.desc}</div>
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="relative overflow-hidden p-4">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-sky-600 to-emerald-500 opacity-[0.14]" />
                        <div className="relative rounded-3xl border border-white/50 bg-white/60 p-4 backdrop-blur">
                          <div className="text-sm font-extrabold text-slate-900">
                            {activeMenu.cta.title}
                          </div>
                          <div className="mt-1 text-xs text-slate-600">{activeMenu.cta.desc}</div>

                          <a
                            href={activeMenu.cta.href}
                            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:shadow"
                          >
                            Get started <ArrowRight className="h-4 w-4" />
                          </a>

                          <div className="mt-3 text-xs text-slate-600">
                            Trusted by teams hiring in <span className="font-semibold">2026</span>.
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setUploadOpen(true)}
                className="hidden items-center gap-2 rounded-full bg-yellow-200 px-4 py-2 text-sm font-extrabold text-slate-900 shadow-sm transition hover:bg-yellow-300 hover:shadow md:inline-flex"
                type="button"
              >
                <Upload className="h-4 w-4" />
                Upload CV
              </button>

              <button
                onClick={() => setContactOpen(true)}
                className="hidden items-center gap-2 rounded-full bg-orange-200 px-4 py-2 text-sm font-extrabold text-slate-900 shadow-sm transition hover:bg-orange-300 hover:shadow md:inline-flex"
                type="button"
              >
                <MessageCircle className="h-4 w-4" />
                Contact us
              </button>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm transition hover:shadow md:hidden"
                aria-label="Toggle menu"
                type="button"
              >
                {mobileOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="border-b border-slate-200/60 bg-white/90 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
                <div className="grid gap-2">
                  {NAV.map((group) => (
                    <MobileAccordion key={group.label} group={group} />
                  ))}

                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setUploadOpen(true)}
                      className="rounded-2xl bg-yellow-200 px-4 py-3 text-center text-sm font-extrabold text-slate-900 shadow-sm transition hover:bg-yellow-300"
                      type="button"
                    >
                      Upload CV
                    </button>
                    <button
                      onClick={() => setContactOpen(true)}
                      className="rounded-2xl bg-orange-200 px-4 py-3 text-center text-sm font-extrabold text-slate-900 shadow-sm transition hover:bg-orange-300"
                      type="button"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Modals */}
      <UploadCvModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}

function MobileAccordion({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const Icon = group.icon;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
        type="button"
      >
        <span className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
          <Icon className="h-4 w-4" />
          {group.label}
        </span>
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-200/60"
          >
            <div className="grid gap-2 p-3">
              {group.items.map((it) => (
                <a
                  key={it.title}
                  href={it.href}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <div className="flex items-center justify-between">
                    <span>{it.title}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{it.desc}</div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}