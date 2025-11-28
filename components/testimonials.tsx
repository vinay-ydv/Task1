"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useRef, useState } from "react"

const testimonials = [
  {
    name: "Sarah Chen",
    title: "Product Manager at TechCorp",
    content:
      "TaskFlow transformed how our team communicates. We reduced project timelines by 30% and everyone loves the interface.",
    rating: 5,
    avatar: "👩‍💼",
  },
  {
    name: "Marcus Johnson",
    title: "CEO at DesignStudio",
    content:
      "The automation features alone saved our team 10 hours per week. It's a no-brainer investment for any growing company.",
    rating: 5,
    avatar: "👨‍💼",
  },
  {
    name: "Emily Rodriguez",
    title: "Team Lead at StartupXYZ",
    content: "Best purchase we've made all year. The support team is incredible and the product keeps getting better.",
    rating: 5,
    avatar: "👩‍🦱",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full px-4 py-12 md:py-20 bg-card/50">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">Loved by teams everywhere</h2>
          <p className="text-lg text-muted-foreground">See what our customers have to say about TaskFlow.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[0] }) {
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
      className="relative border-2 border-border/40 bg-background p-8 hover:border-primary/30 transition-all duration-300 overflow-hidden"
      style={{ transformStyle: "preserve-3d", transition: "transform 0.1s ease-out" }}
    >
      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(30, 58, 138, 0.4), transparent 40%)`,
          }}
        />
      )}

      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 rounded-lg"
          style={{
            background: `radial-gradient(circle 250px at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(30, 58, 138, 1), transparent 60%)`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "2px",
          }}
        />
      )}

      <div className="mb-4 flex gap-1">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-accent text-accent" />
        ))}
      </div>

      <p className="mb-6 text-foreground leading-relaxed">{testimonial.content}</p>

      <div className="flex items-center gap-3">
        <div className="text-2xl">{testimonial.avatar}</div>
        <div>
          <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">{testimonial.title}</p>
        </div>
      </div>
    </Card>
  )
}
