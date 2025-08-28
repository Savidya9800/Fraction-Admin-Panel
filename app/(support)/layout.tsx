interface SupportLayoutProps {
  children: React.ReactNode
}

export default function SupportLayout({ children }: SupportLayoutProps) {
  return (
    <div className="lex h-screen flex-col items-center justify-center text-center">
      {children}
    </div>
  )
}
