import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact(){
  return (
    <>
      <Head><title>Contact — Tinko</title></Head>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <h1 className="text-3xl font-bold">Contact & Apply</h1>
          <p className="text-gray-400 mt-2">Send us a message, apply to join a program, or book a demo for your school.</p>

          <div className="mt-6 max-w-xl">
            <form action="https://formspree.io/f/mayvlkzz" method="POST" className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300">Full Name</label>
                <input name="name" required className="mt-1 block w-full rounded-md bg-[#0b0b0d] border border-gray-800 p-2" />
              </div>
              <div>
                <label className="block text-sm text-gray-300">Email</label>
                <input name="email" type="email" required className="mt-1 block w-full rounded-md bg-[#0b0b0d] border border-gray-800 p-2" />
              </div>
              <div>
                <label className="block text-sm text-gray-300">Phone</label>
                <input name="phone" required className="mt-1 block w-full rounded-md bg-[#0b0b0d] border border-gray-800 p-2" />
              </div>
              <div>
                <label className="block text-sm text-gray-300">I want to (choose):</label>
                <select name="interest" className="mt-1 block w-full rounded-md bg-[#0b0b0d] border border-gray-800 p-2">
                  <option>Join a workshop</option>
                  <option>Book a school demo</option>
                  <option>Apply for a program</option>
                  <option>Partner / Sponsor</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-300">Message</label>
                <textarea name="message" rows="5" className="mt-1 block w-full rounded-md bg-[#0b0b0d] border border-gray-800 p-2"></textarea>
              </div>
              <div>
                <button type="submit" className="px-5 py-3 rounded-md bg-gradient-to-r from-[#00d1ff] to-[#ff00b7] text-black font-semibold">Send Message</button>
              </div>
            </form>

            <div className="mt-8 text-gray-400 text-sm">
              <p><strong>Email:</strong> <a href="mailto:tinko.tech0@gmail.com" className="text-gray-300">tinko.tech0@gmail.com</a></p>
              <p><strong>WhatsApp:</strong> <a href="https://wa.me/201061278367" className="text-gray-300">01061278367</a></p>
            </div>
          </div>

        </main>
        <Footer />
      </div>
    </>
  )
}
