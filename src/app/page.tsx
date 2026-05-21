import Link from "next/link";
import { ArrowRight, Zap, Shield, Radio } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Starfield } from "@/components/Starfield";

export default function HomePage() {
  return (
    <main className="relative min-h-dvh overflow-hidden">
      <Starfield />
      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between">
          <Logo />
          <div className="flex gap-2 sm:gap-3">
            <Link href="/login" className="btn-ghost text-sm">
              Sign in
            </Link>
            <Link href="/register" className="btn-primary text-sm">
              Get started
            </Link>
          </div>
        </header>

        <section className="flex flex-1 flex-col items-center justify-center py-16 text-center sm:py-24">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-orbit-cyan">
            Mission Control v1.0
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Navigate your work through{" "}
            <span className="bg-gradient-to-r from-orbit-cyan via-orbit-violet to-orbit-rose bg-clip-text text-transparent">
              orbit
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-400">
            A creative task management experience — authenticate, organize missions
            on a live kanban board, and sync changes in real time across devices.
          </p>
          <Link
            href="/register"
            className="btn-primary mt-10 gap-3 px-8 py-3 text-base"
          >
            Launch your dashboard
            <ArrowRight className="h-5 w-5" />
          </Link>

          <div className="mt-20 grid w-full max-w-3xl gap-4 sm:grid-cols-3 sm:gap-6">
            {[
              {
                icon: Shield,
                title: "Secure auth",
                desc: "JWT sessions with protected routes",
              },
              {
                icon: Zap,
                title: "Full CRUD",
                desc: "Create, edit, move & delete tasks",
              },
              {
                icon: Radio,
                title: "Live sync",
                desc: "WebSocket updates in real time",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-panel p-5 text-left">
                <Icon className="mb-3 h-6 w-6 text-orbit-violet" />
                <h3 className="font-semibold text-slate-100">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="py-6 text-center text-xs text-slate-600">
          Built for full-stack learning — Next.js, Prisma, Socket.io
        </footer>
      </div>
    </main>
  );
}
