"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="w-full px-4 py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-1.5">
          <div className="h-2 w-2 rounded-full bg-accent"></div>
          <span className="text-xs font-medium text-muted-foreground">Trusted by 10,000+ teams worldwide</span>
        </div>

        <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Your team's complete task management platform
        </h1>

        <p className="mb-10 text-balance text-lg text-muted-foreground md:text-xl">
          Stop juggling between tools. TaskFlow brings all your project management, collaboration, and workflow
          automation into one beautiful, intuitive platform.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2">
            Start Free Trial <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline">
            Watch Demo
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 pt-12 border-t border-border/40">
          <div>
            <p className="text-2xl font-bold text-foreground">99.9%</p>
            <p className="text-sm text-muted-foreground">Uptime Guarantee</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">10k+</p>
            <p className="text-sm text-muted-foreground">Active Teams</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">500M+</p>
            <p className="text-sm text-muted-foreground">Tasks Managed</p>
          </div>
        </div>
      </div>
    </section>
  )
}
