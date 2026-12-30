"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import PasswordInput from "./components/passwordInput";
import { login } from "./components/actions";

export default function Home() {
  const [state, formAction, isPending] = useActionState(login, undefined);

  return (
    <main className=" min-h-screen flex flex-col items-center text-center justify-center px-6 py-16">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900">
        Login
      </h1>
      <form action={formAction} className="mt-4 flex w-full max-w-sm flex-col gap-4">
        {state?.error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-left text-sm text-red-600"
          >
            {state.error}
          </p>
        )}

        <label className="flex flex-col gap-1.5 text-sm text-left font-medium text-stone-700">
          Email
          <span className="relative block ">
            <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
              />
            <input 
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Masukan email"
            className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2.5 pr-3 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none" />
          </span>
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-left font-medium text-stone-700">
          Password
          <PasswordInput
          name="password"
          placeholder="Masukan password"
          autoComplete="current-password"
          />
        </label>

        <button
        type="submit"
        disabled={isPending}
        className="mt-2 w-full rounded-lg bg-stone-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Loading..." : "Login"}
        </button>
        <>
        <Link href="/signup">Belum punya akun?</Link>
        <Link href="/forgetpass">Lupa password?</Link>
        </>
      </form>
    </main>
  );
}
