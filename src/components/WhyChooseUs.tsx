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
      icon: '🏥',
      title: 'Expert Care',
      description: 'Professional medical expertise with years of experience in sleep healthcare and diagnostics.'
    },
    {
      icon: '🔬',
      title: 'Modern Equipment',
      description: 'State-of-the-art medical equipment and technology for accurate diagnosis and treatment.'
    },
    {
      icon: '🏠',
      title: 'Home Services',
      description: 'Comfortable home-based sleep studies and healthcare services at your convenience.'
    },
    {
      icon: '👨‍⚕️',
      title: 'Qualified Staff',
      description: 'Experienced and certified medical professionals dedicated to your health and care.'
    },
    {
      icon: '⏰',
      title: 'Timely Service',
      description: 'Prompt appointment scheduling and efficient healthcare service delivery.'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Round-the-clock medical support and assistance for all your healthcare needs.'
    },
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'Complete confidentiality and secure handling of all medical information and records.'
    },
    {
      icon: '⭐',
      title: 'Patient Satisfaction',
      description: 'Dedicated to providing excellent healthcare service with 5.0★ rating and patient satisfaction.'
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
            Why <span className="text-blue-600">AH Health Care</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We are committed to providing the best sleep healthcare services with expertise, 
            modern equipment, and patient satisfaction as our top priorities.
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
                Trusted Healthcare Provider in Srinagar, Kashmir
              </h3>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Our commitment to excellence and patient care has earned us the trust 
                of families throughout Kashmir with 5.0★ rating and 33 positive reviews.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+919103012340"
                  className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors text-center"
                >
                  📞 Call Now
                </a>
                <a
                  href="https://wa.me/919103012340"
                  className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors text-center"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>

            {/* Right Stats */}
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">5.0★</div>
                <div className="text-blue-200">Customer Rating</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">33+</div>
                <div className="text-blue-200">Happy Reviews</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-blue-200">Expert Care</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-blue-200">Healthcare Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
            <blockquote className="text-xl text-gray-700 italic mb-6">
              "AH Health Care provided excellent sleep diagnostics service with professional care. 
              Modern equipment, expert consultation, and very reasonable rates. Highly recommended!"
            </blockquote>
            <div className="font-semibold text-gray-800">- Satisfied Patient</div>
            <div className="text-gray-600">Family from Srinagar</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;