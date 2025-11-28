"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { CheckCircle2, Users, Zap, BarChart3, Lock, Clock } from "lucide-react"
import { useRef, useState } from "react"

const features = [
  {
    icon: Users,
    title: "Real-time Collaboration",
    description:
      "Work together seamlessly with live updates, comments, and @mentions. Your team stays in sync across all devices.",
  },
  {
    icon: Zap,
    title: "Automation & Workflows",
    description:
      "Automate repetitive tasks and create custom workflows. Focus on what matters with intelligent task routing.",
  },
  {
    icon: BarChart3,
    title: "Powerful Analytics",
    description:
      "Get insights into team productivity with detailed reports and performance metrics. Track progress in real-time.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "Bank-level encryption, SSO authentication, and SOC 2 compliance. Your data is protected with military-grade security.",
  },
  {
    icon: Clock,
    title: "Smart Time Tracking",
    description: "Automatically track time spent on tasks. Understand team capacity and identify bottlenecks.",
  },
  {
    icon: CheckCircle2,
    title: "Template Library",
    description: "Choose from 50+ professionally designed templates. Get started in seconds, not weeks.",
  },
]

export function Features() {
  return (
    <section id="features" className="w-full px-4 py-12 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Everything you need to succeed
          </h2>
          <p className="text-lg text-muted-foreground">
            Built with the features modern teams demand, without the complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return <FeatureCard key={index} feature={feature} Icon={Icon} />
          })}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ feature, Icon }: { feature: (typeof features)[0]; Icon: any }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setCursorPosition({ x, y })

    // Tilt effect
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -10
    const rotateY = ((x - centerX) / centerX) * 10

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    }
  }

  return (
    <Card
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden border-2 border-border/40 bg-card p-6 transition-all duration-300"
      style={{ transformStyle: "preserve-3d", transition: "transform 0.1s ease-out" }}
    >
      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 rounded-lg"
          style={{
            background: `radial-gradient(circle 150px at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(59, 130, 246, 0.6), transparent 70%)`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "2px",
          }}
        />
      )}

      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
          }}
        />
      )}

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-primary/5 to-transparent transition-opacity duration-300"></div>
      <div className="relative">
        <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
      </div>
    </Card>
  )
}
