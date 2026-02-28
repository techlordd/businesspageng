"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <p className="mt-2 text-slate-600">Start with the free plan.</p>

      <form
        className="mt-8 space-y-4 rounded-2xl border p-6"
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          setErr(null);

          const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
          });

          const data = await res.json();
          if (!res.ok) {
            setLoading(false);
            setErr(data?.error || "Registration failed");
            return;
          }

          // Auto-login
          const loginRes = await signIn("credentials", {
            email,
            password,
            redirect: false,
            callbackUrl: "/dashboard"
          });

          setLoading(false);

          if (!loginRes?.ok) {
            router.push("/auth/login");
            return;
          }

          router.push("/dashboard");
        }}
      >
        <div>
          <label className="text-sm font-medium">Name</label>
          <input
            className="mt-1 w-full rounded-lg border px-3 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            className="mt-1 w-full rounded-lg border px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium">Password</label>
          <input
            className="mt-1 w-full rounded-lg border px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            minLength={8}
          />
          <p className="mt-1 text-xs text-slate-500">Minimum 8 characters.</p>
        </div>

        {err && <div className="text-sm text-red-600">{err}</div>}

        <button
          disabled={loading}
          className="w-full rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create account"}
        </button>

        <p className="text-sm text-slate-600">
          Already have an account? <Link className="underline" href="/auth/login">Login</Link>
        </p>
      </form>
    </main>
  );
}
