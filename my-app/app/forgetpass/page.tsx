"use client";

import { useState, useTransition, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, KeyRound, Loader2, Mail } from "lucide-react";
import PasswordInput from "../components/passwordInput";
import {
  requestPasswordReset,
  updatePassword,
  verifyResetOtp,
} from "../components/actions";

const inputClass =
  "w-full rounded-lg border border-stone-200 bg-white py-2.5 pr-3 pl-10 text-base text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none sm:text-sm";

export default function ForgetPass() {
  const router = useRouter();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleRequestOtp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    startTransition(async () => {
      const result = await requestPasswordReset(email);
      if (result?.error) {
        setError(result.error);
        return;
      }
      setMessage(result?.message ?? "");
      setStep(1);
    });
  };

  const handleVerifyOtp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    startTransition(async () => {
      const result = await verifyResetOtp(email, otp);
      if (result?.error) {
        setError(result.error);
        return;
      }
      setMessage(result?.message ?? "");
      setStep(2);
    });
  };

  const handleResetPassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    startTransition(async () => {
      const result = await updatePassword(password);
      if (result?.error) {
        setError(result.error);
        return;
      }
      router.replace("/");
    });
  };

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-stone-50 px-4 py-10 text-center sm:px-6 sm:py-16">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Kembali
        </Link>

        <h1 className="mb-2 text-2xl font-bold tracking-tight text-stone-900">
          Lupa Password
        </h1>
        <p className="mb-6 text-sm text-stone-500">
          {step === 0 && "Masukkan email untuk menerima kode OTP."}
          {step === 1 && "Masukkan 6 digit kode OTP yang dikirim ke email."}
          {step === 2 && "Buat password baru untuk akunmu."}
        </p>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-left text-sm text-red-600"
          >
            {error}
          </p>
        )}

        {message && !error && (
          <p className="mb-4 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-left text-sm text-green-700">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {message}
          </p>
        )}

        {step === 0 && (
          <form onSubmit={handleRequestOtp} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm text-left font-medium text-stone-700">
              Email
              <span className="relative block">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Masukan email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={inputClass}
                />
              </span>
            </label>

            <button
              type="submit"
              disabled={isPending}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:py-2.5"
            >
              {isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {isPending ? "Mengirim..." : "Kirim OTP"}
            </button>
          </form>
        )}

        {step === 1 && (
          <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm text-left font-medium text-stone-700">
              Kode OTP
              <span className="relative block">
                <KeyRound
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  name="otp"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Masukan 6 digit OTP"
                  value={otp}
                  onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
                  className={inputClass}
                />
              </span>
            </label>

            <button
              type="submit"
              disabled={isPending}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:py-2.5"
            >
              {isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {isPending ? "Memverifikasi..." : "Verifikasi OTP"}
            </button>

            <button
              type="button"
              disabled={isPending}
              onClick={() => {
                setError("");
                setMessage("");
                setOtp("");
                setStep(0);
              }}
              className="text-sm font-medium text-stone-500 transition-colors hover:text-stone-900 disabled:opacity-60"
            >
              Ganti email?
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm text-left font-medium text-stone-700">
              Password baru
              <PasswordInput
                name="password"
                placeholder="Masukan password baru"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <p className="-mt-2 text-left text-xs text-stone-500">
              Minimal 8 karakter, mengandung huruf, angka, dan simbol.
            </p>

            <button
              type="submit"
              disabled={isPending}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:py-2.5"
            >
              {isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {isPending ? "Menyimpan..." : "Reset Password"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
