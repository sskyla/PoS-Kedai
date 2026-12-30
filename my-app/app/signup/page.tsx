'use client'

import {User, Mail, ArrowLeft,} from "lucide-react"
import Link from "next/link";
import PasswordInput from "../components/passwordInput"
import { useActionState } from "react";
import { SignUP } from "../components/actions";

function SignUp() {
  const [state,formAction,isPending] = useActionState(SignUP,undefined)
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-stone-50 px-4 py-10 sm:px-6 sm:py-16">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Kembali
        </Link>
        <h1 className="mb-4 text-center text-2xl font-bold tracking-tight text-stone-900">
          Sign Up
        </h1>
      <form action={formAction} className="flex w-full flex-col gap-4">
        {state?.error && (
          <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-left text-sm text-red-600"
          >
            {state.error}
          </p>
        )}
        {state?.message && (
          <p
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-left text-sm text-green-700"
          >
            {state.message}
          </p>
        )}
        <span className='relative block'>
          <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
          aria-hidden="true" />
        <input 
        type="text"
        name="name"
        autoComplete="name"
        placeholder="Masukan username"
        className="w-full rounded-lg border border-stone-200 bg-white py-2.5 pr-3 pl-10 text-base text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none sm:text-sm"
        />
        </span>

        <span className="relative block">
          <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"/>
        <input 
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Masukan email"
        className="w-full rounded-lg border border-stone-200 bg-white py-2.5 pr-3 pl-10 text-base text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none sm:text-sm"
        />
        </span>
        <span>
        <PasswordInput
        name="password"
        placeholder="Masukan password"
        autoComplete="new-password"/>  
        </span>
        <span>
        <PasswordInput 
        name="confirmPass"
        autoComplete="new-password"
        placeholder="Konfirmasi password"
        />
        </span>
        <button
        type="submit"
        disabled={isPending}
        className="mt-2 w-full rounded-lg bg-stone-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:py-2.5"
        >
          {isPending ? "Loading..." : "Sign Up" }
        </button>
      </form>
      </div>
    </main>
  )
}

export default SignUp