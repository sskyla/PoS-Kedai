import { ReceiptText, Store } from 'lucide-react'
import Link from 'next/link'
import { connection } from 'next/server'
import React, { ReactNode, Suspense } from 'react'
import { ProductsProvider, type Product } from '@/lib/products'
import { createClient } from '@/lib/supabase/server'
import LogoutBtn from '../components/logoutbtn'

async function ProductsLoader({ children }: { children: ReactNode }) {
  await connection()
  let products: Product[] = []

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('products')
      .select('id, name, category, price')
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Gagal memuat produk:', error.message)
    } else {
      products = (data ?? []) as Product[]
    }
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'digest' in error &&
      (error as { digest?: string }).digest === 'HANGING_PROMISE_REJECTION'
    ) {
      throw error
    }
    console.error('Gagal memuat produk:', error)
  }

  return (
    <ProductsProvider initialProducts={products}>
      {children}
    </ProductsProvider>
  )
}

export default function Layout({children} : {children: ReactNode}) {
  return (
    <div className='flex min-h-screen flex-col bg-stone-100'>
      <header className='sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-stone-200 bg-white px-3 sm:h-16 sm:px-6'>
        <div className='flex min-w-0 items-center gap-2'>
          <span className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-stone-100'>
            <Store className='size-5' aria-hidden="true"/>
          </span>
          <span className='min-w-0'>
            <span className='block truncate text-sm font-bold text-stone-900'>
              Becoffee
            </span>
            <span className='block text-xs text-stone-500'>
              Kasir
            </span>
          </span>
        </div>

        <div className='flex shrink-0 items-center gap-2 sm:gap-3'>
          <Link
          href="/dashboard/riwayat"
          aria-label="Riwayat"
          className='inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400'>
            <ReceiptText className='size-4' aria-hidden="true"/>
            <span className='hidden sm:inline'>Riwayat</span>
          </Link>
          <Suspense
            fallback={
              <div className="flex items-center gap-3">
                <div className="h-9 w-20 animate-pulse rounded-full bg-stone-200" />
                <div className="size-9 animate-pulse rounded-full bg-stone-200" />
              </div>
            }
          >
            <LogoutBtn/>
          </Suspense>
        </div>
      </header>

      <main className="flex-1 p-3 pb-28 sm:p-6 sm:pb-28 xl:pb-6">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 2xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-36 animate-pulse rounded-xl bg-stone-200"
                  />
                ))}
              </div>
              <div className="h-96 animate-pulse rounded-2xl bg-stone-200" />
            </div>
          }
        >
          <ProductsLoader>{children}</ProductsLoader>
        </Suspense>
      </main>
    </div>
  )
}
