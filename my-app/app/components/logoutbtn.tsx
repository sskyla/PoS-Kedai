"use client"

import { LogOut } from "lucide-react"
import { logout } from "./actions"

export default function LogoutBtn(){
    return(
        <form action={logout}>
            <button
            type="submit"
            aria-label="Keluar"
            className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
            >
                <LogOut className="size-4" aria-hidden="true"/>
                <span className="hidden sm:inline">Keluar</span>
            </button>
        </form>
    )
}