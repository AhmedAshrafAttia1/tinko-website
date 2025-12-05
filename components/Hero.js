"use client"
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Hero(){
  const images = [
    '/hero/student1.jpg',
    '/hero/student2.jpg',
    '/hero/student3.jpg',
    '/logo-on-dark.png' // logo slide
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent((s) => (s + 1) % images.length), 3800)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative h-[78vh] w-full overflow-hidden rounded-xl mb-10">
      {/* Background slides */}
      <div className="absolute inset-0">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`slide-${i}`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out
                        ${current === i ? 'opacity-100 scale-105 z-10' : 'opacity-0 scale-100 z-0'}`}
          />
        ))}
      </div>

      {/* overlay */}
      <div className="absolute inset-0 bg-black/60 z-20"></div>

      {/* content */}
      <div className="relative z-30 h-full flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 neon drop-shadow-lg">
          Tinko — Empowering Young Innovators
        </h1>

        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-6">
          A full learning journey for ages <strong>7–23</strong>. Hands-on Robotics, Electronics & IoT, Entrepreneurship and soft-skills — from Sparks to PRO.
        </p>

        <div className="flex gap-4 mb-6">
          <Link href="/contact" className="px-6 py-3 rounded-lg border border-gray-700 text-white hover:text-black hover:bg-white transition">
            Apply / Book a Demo
          </Link>

          <Link href="https://wa.me/201061278367" target="_blank" className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#00d1ff] to-[#ff00b7] text-black font-semibold shadow-lg">
            Message on WhatsApp
          </Link>
        </div>

        <p className="text-gray-400 text-sm">Workshops • School Integrations • Competitions • Mentorship • Startup Incubation</p>
      </div>

      {/* spinning logo floating (top-right) */}
      <div className="absolute top-6 right-6 z-40">
        <div className="w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-br from-white/5 to-white/3 p-3 shadow-lg">
          <img src="/logo.png" alt="logo" className="w-12 h-12 spin"/>
        </div>
      </div>
    </section>
  )
}
