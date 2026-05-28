'use client';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">📦</span>
              </div>
              <div>
                <h1 className="text-2xl font-black text-blue-600 tracking-wider font-serif">AYUSH</h1>
                <p className="text-sm text-gray-400 font-medium">Packers & Movers</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Ayush Packers and Movers provides professional packing, moving, and relocation services 
              in Pune and across India. We specialize in household shifting, office relocation, 
              and safe transportation services at affordable prices with customer satisfaction guarantee.
            </p>
            <div className="flex space-x-4">
              <a
                href="tel:+919607704225"
                className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors"
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/919607704225"
                className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-300 hover:text-blue-600 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-blue-600 transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="text-gray-300 hover:text-blue-600 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-blue-600 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-gray-300">🏠 Household Shifting</span>
              </li>
              <li>
                <span className="text-gray-300">🏢 Office Relocation</span>
              </li>
              <li>
                <span className="text-gray-300">📦 Packing Services</span>
              </li>
              <li>
                <span className="text-gray-300">🚛 Loading & Unloading</span>
              </li>
              <li>
                <span className="text-gray-300">🏘️ Local Shifting</span>
              </li>
              <li>
                <span className="text-gray-300">🚚 Transportation</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📞</span>
              </div>
              <div>
                <div className="font-semibold">Phone</div>
                <div className="text-gray-400">+91 96077 04225</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📧</span>
              </div>
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-gray-400">ayushagale252@gmail.com</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📍</span>
              </div>
              <div>
                <div className="font-semibold">Location</div>
                <div className="text-gray-400">Kasarsai, Maharashtra</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Ayush Packers and Movers. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>🛡️ Fully Insured</span>
              <span>⭐ Trusted Service</span>
              <span>📦 Professional Packing</span>
              <span>🚛 Safe Transportation</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;