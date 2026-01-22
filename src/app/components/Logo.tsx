"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  { name: "Microsoft", src: "/Image/microsoft.png" },
  { name: "Oracle", src: "/Image/oracle.jpg" },
  { name: "Atlassian", src: "/Image/atlasian.png" },
  { name: "Cloudflare", src: "/Image/cloudfare.png" },
  { name: "VMware", src: "/Image/vmware.png" },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function Logos() {
  return (
    <section className="relative overflow-hidden border-b bg-white">
      {/* subtle modern background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-orange-200/35 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm">
            Trusted by teams
            <span className="h-1 w-1 rounded-full bg-white/60" />
            Worldwide
          </div>

          <p className="mt-3 text-sm text-slate-600">
            Who we work with
          </p>
        </motion.div>

        {/* Logos grid (stagger animation) */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5"
        >
          {logos.map((logo) => (
            <motion.div
              key={logo.name}
              variants={item}
              transition={{ duration: 0.45, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group relative flex items-center justify-center rounded-3xl border bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:shadow-xl"
            >
              {/* Glow on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 blur-xl transition duration-300 group-hover:opacity-100"
                   style={{
                     background:
                       "radial-gradient(600px circle at 50% 0%, rgba(59,130,246,0.25), transparent 60%), radial-gradient(600px circle at 50% 100%, rgba(249,115,22,0.22), transparent 60%)",
                   }}
              />

              {/* Logo */}
              <Image
                src={logo.src}
                alt={logo.name}
                width={140}
                height={44}
                className="relative z-10 max-h-9 w-auto object-contain grayscale transition duration-300 group-hover:grayscale-0 group-hover:scale-[1.03]"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Small note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mt-8 text-center text-xs text-slate-500"
        >
          Logos shown for demonstration purposes in this template.
        </motion.p>
      </div>
    </section>
  );
}