"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"
import { useState, useRef } from "react"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="w-full px-4 py-12 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">Get in touch</h2>
          <p className="text-lg text-muted-foreground">Have questions? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-8">
            <ContactInfoCard icon={Mail} title="Email" content="hello@taskflow.com" />
            <ContactInfoCard icon={Phone} title="Phone" content="+1 (555) 123-4567" />
            <ContactInfoCard icon={MapPin} title="Office" content="123 Innovation St, San Francisco, CA 94105" />
          </div>

          {/* Contact Form */}
          <ContactFormCard submitted={submitted} handleSubmit={handleSubmit} />
        </div>
      </div>
    </section>
  )
}

function ContactInfoCard({ icon: Icon, title, content }: { icon: any; title: string; content: string }) {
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
    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      className="flex gap-4 relative overflow-hidden rounded-lg p-4 -m-4 border border-transparent"
      style={{ transformStyle: "preserve-3d", transition: "transform 0.1s ease-out" }}
    >
      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 rounded-lg"
          style={{
            background: `radial-gradient(circle 120px at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(34, 197, 94, 0.6), transparent 70%)`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1px",
          }}
        />
      )}

      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(34, 197, 94, 0.15), transparent 40%)`,
          }}
        />
      )}

      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 relative z-10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <div className="relative z-10">
        <h3 className="font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-muted-foreground">{content}</p>
      </div>
    </div>
  )
}

function ContactFormCard({
  submitted,
  handleSubmit,
}: { submitted: boolean; handleSubmit: (e: React.FormEvent) => void }) {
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
      className="border border-border/40 bg-card p-8 relative overflow-hidden"
      style={{ transformStyle: "preserve-3d", transition: "transform 0.1s ease-out" }}
    >
      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 rounded-lg"
          style={{
            background: `radial-gradient(circle 150px at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(6, 182, 212, 0.6), transparent 70%)`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1px",
          }}
        />
      )}

      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(6, 182, 212, 0.15), transparent 40%)`,
          }}
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            Name
          </label>
          <Input id="name" placeholder="Your name" required className="bg-background border-border/40" />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            required
            className="bg-background border-border/40"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
            Message
          </label>
          <Textarea
            id="message"
            placeholder="Tell us how we can help..."
            rows={4}
            required
            className="bg-background border-border/40 resize-none"
          />
        </div>

        <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white">
          {submitted ? "Message sent! 🎉" : "Send Message"}
        </Button>
      </form>
    </Card>
  )
}
