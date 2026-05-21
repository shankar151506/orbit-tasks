import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { Logo } from "@/components/Logo";
import { Starfield } from "@/components/Starfield";

export default function RegisterPage() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center p-4">
      <Starfield />
      <div className="relative w-full max-w-md glass-panel p-8 shadow-glow">
        <Link href="/" className="mb-8 inline-block">
          <Logo size="sm" />
        </Link>
        <h1 className="text-2xl font-bold text-white">Join the crew</h1>
        <p className="mt-1 text-sm text-slate-500">
          Create your account and start tracking missions
        </p>
        <div className="mt-6">
          <AuthForm mode="register" />
        </div>
      </div>
    </main>
  );
}
