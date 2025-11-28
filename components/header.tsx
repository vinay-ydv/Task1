"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-b-primary/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-[0_2px_20px_rgba(59,130,246,0.5)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
        <Link href="#" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold text-sm">
            TF
          </div>
          <span className="text-lg font-bold">
            <span className="text-foreground">Task</span>
            <span className="text-primary">Flow</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Features
          </a>
          <a
            href="#testimonials"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Testimonials
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="hidden sm:inline-flex bg-transparent">
            Sign In
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/90 text-white text-xs sm:text-sm">
            Get Started
          </Button>
        </div>
      </nav>
    </header>
  )
}
