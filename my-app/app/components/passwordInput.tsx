"use client"
import { useState, type ChangeEvent } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
type PasswordInputProps ={
    name: string;
    placeholder?:string;
    autoComplete?:string;
    value?:string;
    onChange?:(event: ChangeEvent<HTMLInputElement>) => void;
};

export default function PasswordInput({
    name,
    placeholder,
    autoComplete,
    value,
    onChange,
}: PasswordInputProps) {
    const [visible, setvisible] = useState(false);

    return (
        <span className="relative block">
            <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" aria-hidden="true"
            />
            <input
            type={visible ? "text": "password"}
            name={name}
            placeholder={placeholder}
            autoComplete={autoComplete}
            value={value}
            onChange={onChange}
            className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2.5 pr-12 pl-10 text-base text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none sm:text-sm"
            />
            <button 
            type="button"
            onClick={()=> setvisible((value)=> !value)}
            aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
            className="absolute top-1/2 right-1.5 flex size-9 -translate-y-1/2 items-center justify-center rounded text-stone-400 transition-colors hover:text-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400">
                {visible? (
                    <EyeOff className="size-4" aria-hidden="true"/>
                ):(
                    <Eye className="size-4" aria-hidden="true"/>
                )}
            </button>
        </span>


    )
}
 