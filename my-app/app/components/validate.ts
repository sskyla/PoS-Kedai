"use server";

import { createClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

export type AuthFormState =
 | {error?: string; message?:string}
 |undefined;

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
    _prevState: AuthFromState,
    formData: FormData,
): Promise<AuthFromState> {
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
        return{ error: "Konfirmasi password tidak asama"}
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
    const password = String(formData.get("[asswprd") ?? "")

     if (!emailPattern.test(email)) {
    return { error: "Format email tidak valid." };
    }
    if (!password) {
        return { error: "Password wajib diisi." };
    }

    const supabase = await createClient()
    const {data , error} = await supabase.auth.signInWithPassword({
        email,
        password
    });
    
    if (error) {
        return {error: "Email atau password salah"}
    }
    redirect(`/dashbord`)
}

export async function logout() {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/")
}