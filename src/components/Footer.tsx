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
                <span className="text-white font-bold text-xl">🏥</span>
              </div>
              <div>
                <h1 className="text-2xl font-black text-blue-600 tracking-wider font-serif">AH HEALTH CARE</h1>
                <p className="text-sm text-gray-400 font-medium">Sleep Diagnostics</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              AH Health Care is a leading sleep clinic in Srinagar, Kashmir offering comprehensive 
              sleep diagnostics, CPAP/BiPAP services, home-based sleep studies, and 24-hour Holter 
              monitoring with expert care and modern equipment for better sleep health.
            </p>
            <div className="flex space-x-4">
              <a
                href="tel:09103012340"
                className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors"
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/919103012340"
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
                <span className="text-gray-300">🛏️ Home Sleep Study</span>
              </li>
              <li>
                <span className="text-gray-300">😴 CPAP/BiPAP Services</span>
              </li>
              <li>
                <span className="text-gray-300">❤️ Holter Monitoring</span>
              </li>
              <li>
                <span className="text-gray-300">🔬 Sleep Diagnostics</span>
              </li>
              <li>
                <span className="text-gray-300">🩺 Sleep Consultation</span>
              </li>
              <li>
                <span className="text-gray-300">🏥 Medical Equipment</span>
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
                <div className="text-gray-400">091030 12340</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📧</span>
              </div>
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-gray-400">abrarhamid791@gmail.com</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📍</span>
              </div>
              <div>
                <div className="font-semibold">Location</div>
                <div className="text-gray-400">Srinagar, J&K</div>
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
              © 2024 AH Health Care. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>🏥 Expert Care</span>
              <span>⭐ 5.0★ Rating</span>
              <span>🔬 Modern Equipment</span>
              <span>🏠 Home Services</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;