
import {User, Mail, ArrowLeft,} from "lucide-react"
import Link from "next/link";
import PasswordInput from "../components/passwordInput"

function SignUp() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-16">
      <div className="w-full max-w-sm">
      <Link href="/"
      className="mb-8 inline-flex pr-45 gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2">
      <ArrowLeft className="size-4" aria-hidden="true"/>Kembali
      </Link>
        </div>
      <form className="flex flex-col gap-4">
        <span className='relative block'>
          <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
          aria-hidden="true" />
        <input 
        type="text"
        name="username"
        autoComplete="username"
        placeholder="Masukan username"
        className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2.5 pr-3 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none"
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
        className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2.5 pr-3 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none"
        />
        </span>
        <span>
        <PasswordInput
        name="password"
        placeholder="Masukan password"
        autoComplete="current-password"/>  
        </span>
        <span>
        <PasswordInput 
        name="konfisrmasi password"
        autoComplete="current-password"
        placeholder="Konfirmasi password"
        />
        </span>
        <button
        type="submit"
        className="mt-2 w-full rounded-lg bg-stone-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
        >
          Sign Up
        </button>
        <></>
      <>
      </>
      </form>
    </main>
  )
}

export default SignUp