import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold text-center text-primary sm:text-left">
          Home Page
        </h1>
        <Button variant="default" className="w-full sm:w-auto">
          <span className="text-sm font-medium">Default</span>
        </Button>
      </main>
    </div>
  )
}
