"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const body =
        mode === "login"
          ? { email, password }
          : { name, email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg =
          typeof data.error === "string"
            ? data.error
            : Object.values(data.error || {})
                .flat()
                .join(", ") || "Something went wrong";
        setError(msg);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === "register" && (
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">
            Name
          </label>
          <input
            className="input-orbit"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Commander Alex"
            required
          />
        </div>
      )}
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-400">
          Email
        </label>
        <input
          type="email"
          className="input-orbit"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@orbit.dev"
          required
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-400">
          Password
        </label>
        <input
          type="password"
          className="input-orbit"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          minLength={6}
        />
      </div>
      {error && <p className="text-sm text-orbit-rose">{error}</p>}
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : mode === "login" ? (
          "Enter Mission Control"
        ) : (
          "Create Account"
        )}
      </button>
      <p className="text-center text-sm text-slate-500">
        {mode === "login" ? (
          <>
            New explorer?{" "}
            <Link href="/register" className="text-orbit-cyan hover:underline">
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already aboard?{" "}
            <Link href="/login" className="text-orbit-cyan hover:underline">
              Sign in
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
