import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import FloatingWhatsApp from '../components/FloatingWhatsApp'

export default function Home(){
  return (
    <>
      <Head>
        <title>Tinko — Empowering Young Innovators</title>
        <meta name="description" content="Tinko: Empowering youth 7-23 with robotics, electronics, entrepreneurship and soft-skills education." />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          <Hero />

          {/* ABOUT */}
          <section id="about" className="py-12">
            <div className="container">
              <h2 className="text-2xl font-bold">About Tinko</h2>
              <p className="mt-4 text-gray-300">Tinko is a full-stack education pipeline for ages <strong>7–23</strong>. We integrate Robotics, Electronics/IoT, Entrepreneurship, and Soft Skills into a continuous journey — emphasizing practical projects, merit-based progression, and real-world pathways to jobs and startups.</p>

              <div className="mt-6 grid md:grid-cols-2 gap-6">
                <div className="p-5 bg-[#0b0b0d] rounded-lg border border-gray-800">
                  <h4 className="font-semibold">Mission</h4>
                  <p className="text-sm text-gray-300 mt-2">To equip African youth with practical hardware & software skills and entrepreneurial mindset to create economic value and launch tech ventures.</p>
                </div>
                <div className="p-5 bg-[#0b0b0d] rounded-lg border border-gray-800">
                  <h4 className="font-semibold">Vision</h4>
                  <p className="text-sm text-gray-300 mt-2">To make Africa a global hub for robotics talent and hardware startups by building a generation of creators from age 7 to 23.</p>
                </div>
              </div>
            </div>
          </section>

          {/* PROGRAMS */}
          <section id="programs" className="py-12">
            <div className="container grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-[#0b0b0d] rounded-xl border border-gray-800">
                <h3 className="font-semibold">Robotics</h3>
                <p className="text-sm text-gray-300 mt-2">Hands-on robot building & programming for beginners to advanced.</p>
              </div>

              <div className="p-6 bg-[#0b0b0d] rounded-xl border border-gray-800">
                <h3 className="font-semibold">Electronics & IoT</h3>
                <p className="text-sm text-gray-300 mt-2">Sensors, microcontrollers, and practical electronics projects, from kits to networked systems.</p>
              </div>

              <div className="p-6 bg-[#0b0b0d] rounded-xl border border-gray-800">
                <h3 className="font-semibold">Entrepreneurship</h3>
                <p className="text-sm text-gray-300 mt-2">Idea validation, MVP design, pitching, and startup basics for young founders.</p>
              </div>
            </div>
          </section>

          {/* LEVELS -- kept as before */}
          <section id="levels" className="py-12">
            <div className="container">
              <h2 className="text-2xl font-bold">Our Levels</h2>
              <p className="text-gray-400 mt-2">A competency-based ladder: students progress when ready, not by age.</p>

              <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                <div className="p-5 bg-[#0b0b0d] rounded-lg border border-gray-800">
                  <strong>🔵 Sparks (7–10)</strong>
                  <div className="text-sm text-gray-300 mt-2">Discovery, play-based robotics, and foundational logic.</div>
                </div>

                <div className="p-5 bg-[#0b0b0d] rounded-lg border border-gray-800">
                  <strong>🟢 Builders (10–13)</strong>
                  <div className="text-sm text-gray-300 mt-2">Arduino, sensors, motors, and basic programming.</div>
                </div>

                <div className="p-5 bg-[#0b0b0d] rounded-lg border border-gray-800">
                  <strong>🟠 Innovators (13–16)</strong>
                  <div className="text-sm text-gray-300 mt-2">Integrated projects, system design, and problem solving.</div>
                </div>

                <div className="p-5 bg-[#0b0b0d] rounded-lg border border-gray-800">
                  <strong>🔴 Leaders (16–18)</strong>
                  <div className="text-sm text-gray-300 mt-2">Team leadership, product development, pitching, and competitions.</div>
                </div>

                <div className="p-5 bg-[#0b0b0d] rounded-lg border border-gray-800">
                  <strong>🟣 PRO (18–22)</strong>
                  <div className="text-sm text-gray-300 mt-2">Advanced robotics, IoT, apps, and startup incubation.</div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-12 bg-gradient-to-r from-black/10 to-black/5">
            <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold">Join the TINKO Pipeline</h3>
                <p className="text-gray-300 mt-2">Sign up for a demo, book a school integration, or partner with us to build the next generation of tech talent.</p>
              </div>
              <div>
                <a href="/contact" className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#00d1ff] to-[#ff00b7] text-black font-semibold">Apply / Book a Demo</a>
              </div>
            </div>
          </section>

        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  )
}
