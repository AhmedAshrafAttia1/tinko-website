import Link from 'next/link'

export default function Navbar(){
  return (
    <nav className="py-6">
      <div className="container flex items-center justify-between">
        
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Tinko" className="h-10 w-10 object-contain"/>
          <div>
            <div className="text-xl font-bold">TINKO</div>
            <div className="text-xs text-gray-400">Creating the Next Generation of Innovators</div>
          </div>
        </Link>

        <div className="space-x-6 hidden md:flex items-center text-gray-300">
          <Link href="#about">About</Link>
          <Link href="#programs">Programs</Link>
          <Link href="#levels">Levels</Link>
          <Link href="#partners">Partners</Link>

          <Link 
            href="https://wa.me/201061278367"
            target="_blank"
            className="px-4 py-2 bg-gradient-to-r from-[#00d1ff] to-[#ff00b7] rounded-md text-black font-semibold"
          >
            WhatsApp Us
          </Link>
        </div>

        {/* mobile */}
        <div className="md:hidden">
          <Link 
            href="https://wa.me/201061278367"
            target="_blank"
            className="px-3 py-2 bg-gradient-to-r from-[#00d1ff] to-[#ff00b7] rounded-md text-black font-semibold"
          >
            WhatsApp
          </Link>
        </div>
      </div>
    </nav>
  )
}


