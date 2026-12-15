import Link from "next/link";
import PasswordInput from "./components/passwordInput";
import {User} from "lucide-react"
Link

export default function Home() {
  return (
    <main className=" min-h-screen flex flex-col items-center text-center justify-center px-6 py-16">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900">
        Login
      </h1>
      <form className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm text-left font-medium text-stone-700">
          Username
          <span className="relative block ">
            <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
              />
            <input 
            type="text"
            name="username"
            autoComplete="username"
            placeholder="Masukan username"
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
        type="button"
        className="mt-2 w-full rounded-lg bg-stone-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
        >
          Login
        </button>
        <>
        <Link href="/signup">Belum punya akun?</Link>
        <Link href="/forgetpass">Lupa password?</Link>
        </>
      </form>
    </main>
  );
}
