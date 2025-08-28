"use client"

import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <nav className="flex items-center h-16 px-4 border-b">
        <span className="font-bold text-lg flex items-center gap-2">
          Fraction Admin
        </span>
      </nav>
      <main className="flex flex-1 items-center justify-center">
        <LoginForm />
      </main>
    </div>
  )
}
