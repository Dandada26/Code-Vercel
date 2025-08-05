import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"
import { Menu, Mountain } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { LanguageSwitcher } from "./language-switcher"

export default async function Header() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const navLinks = [
    { href: "/", label: "home" },
    { href: "/manuales", label: "manuals" },
    { href: "/herramientas", label: "tools" },
    { href: "/blog", label: "blog" },
    { href: "/acerca", label: "about" },
    { href: "/contacto", label: "contact" },
  ]

  return (
    <header className="flex h-20 w-full shrink-0 items-center px-4 md:px-6 bg-white shadow-sm">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden bg-transparent">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <Link href="#" className="mr-6 flex items-center" prefetch={false}>
            <Mountain className="h-6 w-6" />
            <span className="ml-2 font-bold">ReeferTec</span>
          </Link>
          <div className="grid gap-2 py-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex w-full items-center py-2 text-lg font-semibold"
                prefetch={false}
              >
                {link.label.charAt(0).toUpperCase() + link.label.slice(1)}
              </Link>
            ))}
          </div>
        </SheetContent>
      </Sheet>
      <Link href="/" className="mr-6 hidden lg:flex items-center" prefetch={false}>
        <Mountain className="h-6 w-6" />
        <span className="ml-2 font-bold text-lg">ReeferTec</span>
      </Link>
      <nav className="hidden lg:flex gap-6 ml-auto items-center text-sm font-medium">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="hover:underline hover:underline-offset-4" prefetch={false}>
            {link.label.charAt(0).toUpperCase() + link.label.slice(1)}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4 ml-auto">
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium hidden sm:inline">{user.email}</span>
            <form action="/auth/signout" method="post">
              <Button type="submit">Sign Out</Button>
            </form>
          </div>
        ) : (
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
        )}
        <LanguageSwitcher />
      </div>
    </header>
  )
}
