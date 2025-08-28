interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="lex h-screen flex-col items-center justify-center text-center">
      {children}
    </div>
  )
}
