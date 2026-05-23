"use client"

import { LoginForm } from "@/components/login-form"
import { RegisterForm } from "@/components/register-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useParams, useSearchParams } from "next/navigation"
import { Suspense, useMemo, useState } from "react"

function LoginPageInner() {
  const params = useParams<{ locale: string }>()
  const locale = params?.locale
  const searchParams = useSearchParams()
  const initialMode = useMemo<"login" | "register">(() => {
    return searchParams?.get("mode") === "register" ? "register" : "login"
  }, [searchParams])
  const [mode, setMode] = useState<"login" | "register">(initialMode)

  const withLocale = (href: string) => {
    if (!locale) return href
    if (!href.startsWith("/")) return href
    if (href === "/") return `/${locale}`
    return `/${locale}${href}`
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto grid min-h-[90vh] max-w-7xl overflow-hidden lg:grid-cols-2">

        {/* Left Side */}
        <div className="flex flex-col px-6 py-6 md:px-12 md:py-8">

          {/* Top */}
          <div className="flex items-center justify-between">
            <Link
              href={withLocale("/")}
              className="flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to shop
            </Link>

            {/* <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-lg font-bold text-white shadow-sm">
                D
              </div>

              <div className="hidden sm:block text-right">
                <h1 className="text-lg font-bold leading-none">
                  Davdid Shop
                </h1>

                <p className="text-xs text-gray-500">
                  Ecommerce Store
                </p>
              </div>
            </Link> */}
          </div>

          {/* Form */}
          <div className="flex flex-1 items-center justify-center py-10 lg:py-0">
            <div className="w-full max-w-sm space-y-4">
              {mode === "login" ? <LoginForm /> : <RegisterForm />}
              {mode === "login" ? (
                <p className="text-center text-sm text-muted-foreground">
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("register")}
                    className="font-semibold text-foreground hover:underline"
                  >
                    Register
                  </button>
                </p>
              ) : (
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("login")}
                    className="font-semibold text-foreground hover:underline"
                  >
                    Login
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop"
            alt="Premium Shoes"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center p-12 text-white">
            <div className="max-w-md space-y-5 text-center font-en">
              <h2 className="text-4xl font-bold tracking-tight xl:text-5xl">
                Step into excellence.
              </h2>

              <p className="text-lg leading-relaxed text-white/80">
                Experience the world's most premium footwear collection with modern comfort and timeless style.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginPageInner />
    </Suspense>
  )
}
