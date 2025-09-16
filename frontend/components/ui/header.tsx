import { ModeToggle } from "@/components/ui/mode-toggle"

export function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-2 border-b">
      <h1 className="text-lg font-semibold">Mon Dashboard</h1>
      <ModeToggle />
    </header>
  )
}
