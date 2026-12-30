"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";


export type AuthFormState =
  | { error?: string; message?: string }
  | undefined;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePass(password:string): string | null {
    if (password.length <8){
        return "Password minimal 8 karakter."
    }
    if (!/[A-Za-z]/.test(password)) {
        return "Password harus mengandung huruf."
    }
    if (!/[0-9]/.test(password)) {
        return "Password harus mengandung angka."
    }
    if (!/[^A-Za-z0-9]/.test(password)) {
        return "Password harus mengandung simbol, mis: ! @ # $ %."
    }
    return null;
}

export async function SignUP(
    _prevState: AuthFormState,
    formData: FormData,
): Promise<AuthFormState> {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "");
    const confirmPass = String(formData.get("confirmPass") ?? "");

    if (name.length < 2) {
        return {error: "Nama minimal 2 karakter."}
    }
    if (!emailPattern.test(email)) {
        return {error: "Format email tidak valid."}
    }

    const passwordError = validatePass(password)
    if (passwordError) {
        return {error : passwordError}
    }
    if (password !== confirmPass) {
        return{ error: "Konfirmasi password tidak sama."}
    }

    const supabase = await createClient();
    const {data , error} = await supabase.auth.signUp({
        email,
        password,
        options:{
            data:{name},
        },
    });

    if(error){
        return {error :error.message}
    }
    if (!data.session) {
        return{
            message: "Akun berhasil dibuat. cek email untuk konfirmasi sebelum login"
        };
    }
    redirect(`/dashboard`)
}

export async function login(
    _prevState: AuthFormState,
    formData:FormData,
): Promise<AuthFormState> {
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "")

     if (!emailPattern.test(email)) {
    return { error: "Format email tidak valid." };
    }
    if (!password) {
        return { error: "Password wajib diisi." };
    }

    const supabase = await createClient()
    const { error } = await supabase.auth.signInWithPassword({
        email,
        password
    });
    
    if (error) {
        return {error: "Email atau password salah"}
    }
    redirect(`/dashboard`)
}

export async function logout() {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/")
}

export async function requestPasswordReset(
    emailInput: string,
): Promise<AuthFormState> {
    const email = emailInput.trim().toLowerCase();

    if (!emailPattern.test(email)) {
        return { error: "Format email tidak valid." };
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
        return { error: error.message };
    }

    return { message: "Kode OTP telah dikirim ke email jika email terdaftar." };
}

export async function verifyResetOtp(
    emailInput: string,
    otpInput: string,
): Promise<AuthFormState> {
    const email = emailInput.trim().toLowerCase();
    const token = otpInput.trim();

    if (!emailPattern.test(email)) {
        return { error: "Format email tidak valid." };
    }
    if (!/^\d{6}$/.test(token)) {
        return { error: "Kode OTP harus 6 digit angka." };
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: "recovery",
    });

    if (error) {
        return { error: "Kode OTP salah atau sudah kedaluwarsa." };
    }

    return { message: "OTP berhasil diverifikasi. Silakan buat password baru." };
}

export async function updatePassword(password: string): Promise<AuthFormState> {
    const passwordError = validatePass(password);
    if (passwordError) {
        return { error: passwordError };
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
        return { error: "Sesi verifikasi tidak valid. Silakan ulangi dari awal." };
    }

    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) {
        return { error: updateError.message };
    }

    await supabase.auth.signOut();
    return { message: "Password berhasil diubah. Silakan login lagi." };
}
