'use client';

import { useState, useEffect } from 'react';

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('why-choose-us');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'Professional packing with quality materials and secure handling of all your belongings.'
    },
    {
      icon: '👨‍💼',
      title: 'Expert Team',
      description: 'Experienced and trained professionals with years of expertise in packing and moving.'
    },
    {
      icon: '💰',
      title: 'Affordable Rates',
      description: 'Competitive pricing with transparent billing and no hidden charges for all services.'
    },
    {
      icon: '🚛',
      title: 'Modern Fleet',
      description: 'Well-maintained vehicles equipped with safety features for secure transportation.'
    },
    {
      icon: '⏰',
      title: 'Timely Delivery',
      description: 'On-time delivery with proper scheduling and efficient logistics management.'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Round-the-clock customer support to assist you throughout the moving process.'
    },
    {
      icon: '🛡️',
      title: 'Insurance Coverage',
      description: 'Complete insurance protection for your goods ensuring peace of mind during transit.'
    },
    {
      icon: '⭐',
      title: 'Customer Satisfaction',
      description: 'Dedicated to providing excellent service and ensuring 100% customer satisfaction.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            WHY CHOOSE US
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Why <span className="text-blue-600">Ayush Packers & Movers</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We are committed to providing the best packing and moving services with reliability, 
            safety, and customer satisfaction as our top priorities.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`text-center p-6 rounded-xl hover:bg-blue-50 transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Trusted by Hundreds of Families Across Maharashtra
              </h3>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Our commitment to excellence and customer satisfaction has earned us the trust 
                of families and businesses throughout the region.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+919607704225"
                  className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors text-center"
                >
                  📞 Call Now
                </a>
                <a
                  href="https://wa.me/919607704225"
                  className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors text-center"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>

            {/* Right Stats */}
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-blue-200">Happy Families</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">1000+</div>
                <div className="text-blue-200">Successful Moves</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-blue-200">Safe Delivery</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-blue-200">Customer Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
            <blockquote className="text-xl text-gray-700 italic mb-6">
              "Ayush Packers and Movers provided excellent service for our home relocation. 
              Professional team, careful handling, and very reasonable rates. Highly recommended!"
            </blockquote>
            <div className="font-semibold text-gray-800">- Satisfied Customer</div>
            <div className="text-gray-600">Family from Pune</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;