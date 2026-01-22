"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  X,
  Upload,
  FileText,
  Paperclip,
  Loader2,
  CheckCircle2,
  Send,
} from "lucide-react";

/* ---------------- Social ---------------- */
const social = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/company/sourceflow/posts/?feedView=all",
  },
  { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/SourceFlowSoftware/" },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/teamsourceflow/?hl=en" },
  { name: "X", icon: Twitter, href: "#" },
];

/* ---------------- Animation helpers ---------------- */
const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };

/* ---------------- Confetti / Yay background ---------------- */
function ConfettiBurst({ show }: { show: boolean }) {
  if (!show) return null;

  const pieces = Array.from({ length: 26 }, (_, i) => i);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* soft “yay” glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.25), rgba(34,197,94,0.22), rgba(249,115,22,0.18), transparent 70%)",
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
            initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.85 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: [0, x * 0.2, x],
              y: [0, y * 0.2, y + 48],
              rotate: [0, rotate, rotate + 140],
              scale: [0.85, 1, 1, 0.95],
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

/* ---------------- Modal Shell (single file, no extra pages) ---------------- */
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
  // lock background scroll
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // esc to close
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
            className="fixed inset-0 z-[80] bg-black/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed left-1/2 top-1/2 z-[90] w-[94vw] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_40px_120px_rgba(2,6,23,0.28)]"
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

/* ---------------- Footer Component ---------------- */
type UploadStep = "form" | "uploading" | "success";
type ContactStep = "form" | "sending" | "success";

export default function Footer() {
  // modals
  const [uploadOpen, setUploadOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  // upload modal
  const [uploadStep, setUploadStep] = useState<UploadStep>("form");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadCelebrate, setUploadCelebrate] = useState(false);

  // contact modal
  const [contactStep, setContactStep] = useState<ContactStep>("form");
  const [contactProgress, setContactProgress] = useState(0);
  const [contactCelebrate, setContactCelebrate] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  // reset upload on close
  useEffect(() => {
    if (uploadOpen) return;
    setUploadStep("form");
    setUploadFile(null);
    setUploadProgress(0);
    setUploadCelebrate(false);
  }, [uploadOpen]);

  // reset contact on close
  useEffect(() => {
    if (contactOpen) return;
    setContactStep("form");
    setContactProgress(0);
    setContactCelebrate(false);
    setContactForm({ name: "", email: "", message: "" });
  }, [contactOpen]);

  const startFakeUpload = () => {
    if (!uploadFile) return;
    setUploadStep("uploading");
    setUploadCelebrate(false);
    setUploadProgress(0);

    const total = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setUploadProgress(Math.round(t * 100));
      if (t < 1) requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setUploadCelebrate(true);
          setUploadStep("success");
        }, 250);
      }
    };
    requestAnimationFrame(tick);
  };

  const pickFile = (f?: File | null) => {
    if (!f) return;
    const ok = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!ok.includes(f.type)) return alert("Please upload PDF/DOC/DOCX only.");
    if (f.size > 5 * 1024 * 1024) return alert("Max file size is 5MB.");
    setUploadFile(f);
  };

  const canSend =
    contactForm.name.trim() &&
    contactForm.email.trim() &&
    contactForm.email.includes("@") &&
    contactForm.message.trim();

  const startFakeSend = () => {
    if (!canSend) return;
    setContactStep("sending");
    setContactCelebrate(false);
    setContactProgress(0);

    const total = 1000;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setContactProgress(Math.round(t * 100));
      if (t < 1) requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setContactCelebrate(true);
          setContactStep("success");
        }, 200);
      }
    };
    requestAnimationFrame(tick);
  };

  return (
    <>
      <footer className="relative overflow-hidden bg-[#071A5A] text-white">
        {/* Glow gradients */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#FFD66B] opacity-20 blur-3xl"
            animate={{ x: [0, 12, 0], y: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-[#FF7A59] opacity-20 blur-3xl"
            animate={{ x: [0, -10, 0], y: [0, 12, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Top CTA bar */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-10 grid gap-6 rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur md:grid-cols-2 md:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-white/80">Ready to level up?</p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
                  Get matched to roles faster — with a recruiter who actually replies.
                </h3>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <motion.button
                  type="button"
                  onClick={() => setUploadOpen(true)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFD66B] px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:shadow-md"
                >
                  Upload CV <ArrowUpRight className="h-4 w-4" />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
                >
                  Contact us <ArrowUpRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>

            {/* Main footer grid */}
            <div className="grid gap-10 md:grid-cols-4">
              {/* Brand */}
              <motion.div variants={fadeUp} transition={{ duration: 0.45, ease: "easeOut" }}>
                <div className="text-lg font-extrabold tracking-tight">
                  Software <span className="text-[#FFD66B]">Recruitment</span> co.
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Modern hiring for modern teams. Curated roles, fast feedback, and a candidate-first experience.
                </p>

                <div className="mt-5 grid gap-2 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-white/70" />
                    <span>hello@recruitmentco.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-white/70" />
                    <span>+44 20 0000 0000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-white/70" />
                    <span>London • Remote</span>
                  </div>
                </div>

                {/* Social icons */}
                <div className="mt-6 flex gap-3">
                  {social.map((s) => {
                    const Icon = s.icon;
                    return (
                      <motion.a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -3, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15 transition hover:bg-white/15"
                        aria-label={s.name}
                      >
                        <Icon className="h-5 w-5 text-white/90" />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Explore */}
              <motion.div variants={fadeUp} transition={{ duration: 0.45, ease: "easeOut" }}>
                <h4 className="text-sm font-bold">Explore</h4>
                <ul className="mt-4 space-y-2 text-sm text-white/80">
                  {["Homepage", "For jobseekers", "For clients", "Our sectors", "Resources", "Contact us"].map(
                    (t) => (
                      <li key={t}>
                        <a href="#" className="inline-flex items-center gap-2 hover:text-white">
                          {t} <ArrowUpRight className="h-4 w-4 opacity-60" />
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </motion.div>

              {/* Sectors */}
              <motion.div variants={fadeUp} transition={{ duration: 0.45, ease: "easeOut" }}>
                <h4 className="text-sm font-bold">Sectors</h4>
                <ul className="mt-4 space-y-2 text-sm text-white/80">
                  {["Software engineering", "DevOps", "Cloud", "Infrastructure", "Testing", "Security"].map(
                    (t) => (
                      <li key={t}>
                        <a href="#" className="hover:text-white">
                          {t}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </motion.div>

              {/* Newsletter */}
              <motion.div variants={fadeUp} transition={{ duration: 0.45, ease: "easeOut" }}>
                <h4 className="text-sm font-bold">Newsletter</h4>
                <p className="mt-4 text-sm text-white/75">
                  Get new roles and hiring insights (no spam).
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 rounded-2xl bg-white/10 p-2 ring-1 ring-white/15">
                    <input
                      className="w-full bg-transparent px-3 py-3 text-sm text-white placeholder:text-white/60 outline-none"
                      placeholder="Your email"
                    />
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="rounded-xl bg-[#FF7A59] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-md"
                      type="button"
                    >
                      Join
                    </motion.button>
                  </div>

                  <p className="text-xs text-white/60">
                    By subscribing you agree to receive emails. Unsubscribe anytime.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Bottom bar */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row"
            >
              <p>© {new Date().getFullYear()} Software Recruitment co. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white">
                  Privacy
                </a>
                <a href="#" className="hover:text-white">
                  Terms
                </a>
                <a href="#" className="hover:text-white">
                  Cookies
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </footer>

      {/* ================= Upload CV Modal ================= */}
      <ModalShell
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload CV"
        subtitle="PDF/DOCX only • Max 5MB • Instant confirmation"
      >
        {uploadStep === "form" && (
          <div className="space-y-4">
            <label className="group relative block cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/6 via-sky-600/6 to-emerald-500/6 opacity-0 transition group-hover:opacity-100" />
              <input
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
              />

              <div className="relative flex items-start gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white shadow-sm">
                  <Upload className="h-5 w-5" />
                </div>

                <div className="flex-1">
                  <div className="text-sm font-extrabold text-slate-900">
                    Click to upload your CV
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    PDF / DOCX recommended
                  </div>

                  {uploadFile && (
                    <div className="mt-3 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <FileText className="h-4 w-4 text-slate-700" />
                      <div className="text-xs font-semibold text-slate-900">
                        {uploadFile.name}{" "}
                        <span className="font-normal text-slate-500">
                          ({Math.round(uploadFile.size / 1024)} KB)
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

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setUploadOpen(false)}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow"
                type="button"
              >
                Cancel
              </button>

              <motion.button
                onClick={startFakeUpload}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={!uploadFile}
                className={[
                  "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold text-white shadow-sm transition",
                  uploadFile ? "bg-slate-900 hover:shadow-md" : "cursor-not-allowed bg-slate-300",
                ].join(" ")}
                type="button"
              >
                Upload <ArrowUpRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        )}

        {uploadStep === "uploading" && (
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white">
                <Loader2 className="h-5 w-5 animate-spin" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-extrabold text-slate-900">Uploading…</div>
                <div className="mt-1 text-xs text-slate-600">Please wait.</div>
              </div>
              <div className="text-sm font-extrabold text-slate-900">{uploadProgress}%</div>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${uploadProgress}%` }}
                transition={{ ease: "easeOut", duration: 0.2 }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-500"
              />
            </div>
          </div>
        )}

        {uploadStep === "success" && (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6">
              <ConfettiBurst show={uploadCelebrate} />
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-sky-600/10 to-emerald-500/10" />
              <div className="relative flex items-start gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-white shadow-sm">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-extrabold text-slate-900">
                    CV uploaded successfully 🎉
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    You’re all set — we’ll review your profile.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <motion.button
                onClick={() => setUploadOpen(false)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:shadow-md"
                type="button"
              >
                Done <ArrowUpRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        )}
      </ModalShell>

      {/* ================= Contact Modal ================= */}
      <ModalShell
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        title="Contact us"
        subtitle="We reply within 24 hours"
      >
        {contactStep === "form" && (
          <div className="space-y-4">
            <div className="grid gap-3">
              <input
                value={contactForm.name}
                onChange={(e) => setContactForm((s) => ({ ...s, name: e.target.value }))}
                placeholder="Your name"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:ring-4 focus:ring-blue-100"
              />
              <input
                value={contactForm.email}
                onChange={(e) => setContactForm((s) => ({ ...s, email: e.target.value }))}
                placeholder="Email"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:ring-4 focus:ring-blue-100"
              />
              <textarea
                value={contactForm.message}
                onChange={(e) => setContactForm((s) => ({ ...s, message: e.target.value }))}
                placeholder="Message..."
                className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setContactOpen(false)}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow"
                type="button"
              >
                Cancel
              </button>

              <motion.button
                onClick={startFakeSend}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={!canSend}
                className={[
                  "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold text-white shadow-sm transition",
                  canSend ? "bg-slate-900 hover:shadow-md" : "cursor-not-allowed bg-slate-300",
                ].join(" ")}
                type="button"
              >
                Send <Send className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        )}

        {contactStep === "sending" && (
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white">
                <Loader2 className="h-5 w-5 animate-spin" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-extrabold text-slate-900">Sending…</div>
                <div className="mt-1 text-xs text-slate-600">Please wait.</div>
              </div>
              <div className="text-sm font-extrabold text-slate-900">{contactProgress}%</div>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${contactProgress}%` }}
                transition={{ ease: "easeOut", duration: 0.2 }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-500"
              />
            </div>
          </div>
        )}

        {contactStep === "success" && (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6">
              <ConfettiBurst show={contactCelebrate} />
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-sky-600/10 to-emerald-500/10" />
              <div className="relative flex items-start gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-white shadow-sm">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-extrabold text-slate-900">
                    Message sent successfully 🎉
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    We’ll get back to you within 24 hours.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <motion.button
                onClick={() => setContactOpen(false)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:shadow-md"
                type="button"
              >
                Done <ArrowUpRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        )}
      </ModalShell>
    </>
  );
}