export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-10 mt-20">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-white">TINKO</h2>
          <p className="mt-3 text-sm">
            Building the region’s first full-stack learning pipeline in Robotics, Electronics, and Tech Entrepreneurship — empowering learners from age 7 to 23.
          </p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="font-bold text-white mb-4">Follow Us</h3>
          <ul className="space-y-2">
            <li><a href="https://instagram.com/tinko_tech" target="_blank" rel="noreferrer" className="hover:text-white">Instagram</a></li>
            <li><a href="https://linkedin.com/company/tinko-tech" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a></li>
            <li><a href="https://tiktok.com/@tinko_tech" target="_blank" rel="noreferrer" className="hover:text-white">TikTok</a></li>
            <li><a href="https://youtube.com/@tinko_tech0" target="_blank" rel="noreferrer" className="hover:text-white">YouTube</a></li>
            <li><a href="https://facebook.com/profile.php?id=61579056446296" target="_blank" rel="noreferrer" className="hover:text-white">Facebook</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-white mb-4">Contact Us</h3>
          <ul className="space-y-2">
            <li>
              <a href="mailto:tinko.tech0@gmail.com" className="hover:text-white">
                tinko.tech0@gmail.com
              </a>
            </li>
            <li>
              <a href="https://wa.me/201061278367" target="_blank" rel="noreferrer" className="hover:text-white">
                WhatsApp: 01061278367
              </a>
            </li>
          </ul>
        </div>

      </div>

      <p className="text-center text-sm text-gray-500 mt-10">
        © {new Date().getFullYear()} TINKO. All Rights Reserved.
      </p>
    </footer>
  );
}
