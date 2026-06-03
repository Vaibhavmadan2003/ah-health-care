'use client';

import { useState, useEffect } from 'react';

const Services = () => {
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

    const element = document.getElementById('services');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: '🛏️',
      title: 'Home-Based Sleep Study',
      description: 'Comprehensive sleep studies conducted in the comfort of your home with advanced monitoring equipment.',
      features: ['Professional Setup', 'Comfortable Environment', 'Detailed Analysis', 'Expert Consultation']
    },
    {
      icon: '😴',
      title: 'CPAP/BiPAP Services',
      description: 'Complete CPAP and BiPAP therapy services including equipment setup, maintenance, and monitoring.',
      features: ['Equipment Setup', 'Regular Monitoring', 'Maintenance Service', 'Treatment Adjustment']
    },
    {
      icon: '❤️',
      title: '24-Hour Holter Monitoring',
      description: 'Continuous heart rhythm monitoring for 24 hours to detect irregular heartbeats and cardiac issues.',
      features: ['Continuous Monitoring', 'Expert Analysis', 'Detailed Reports', 'Follow-up Care']
    },
    {
      icon: '🔬',
      title: 'Sleep Diagnostics',
      description: 'Advanced sleep disorder diagnosis using state-of-the-art equipment and expert medical analysis.',
      features: ['Modern Equipment', 'Expert Diagnosis', 'Comprehensive Tests', 'Treatment Planning']
    },
    {
      icon: '🩺',
      title: 'Sleep Consultation',
      description: 'Expert consultation for sleep disorders with personalized treatment plans and ongoing support.',
      features: ['Expert Consultation', 'Personalized Plans', 'Ongoing Support', 'Regular Follow-ups']
    },
    {
      icon: '🏥',
      title: 'Medical Equipment',
      description: 'High-quality medical equipment for sleep therapy and monitoring with technical support.',
      features: ['Quality Equipment', 'Technical Support', 'Training Provided', 'Maintenance Service']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            OUR SERVICES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Healthcare <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive sleep healthcare services with modern equipment and expert care 
            to help you achieve better sleep and improved health.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="text-5xl mb-6 text-center">{service.icon}</div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{service.title}</h3>
              <p className="text-gray-600 mb-6 text-center leading-relaxed">{service.description}</p>
              
              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <span className="w-4 h-4 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs mr-3">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <div className="mt-6 text-center">
                <a
                  href="tel:+919103012340"
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Need Personalized Healthcare?</h3>
            <p className="text-blue-100 mb-6">
              Contact us for personalized sleep healthcare services and expert consultation tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:09103012340"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
              >
                📞 Call: +91 91030 12340
              </a>
              <a
                href="https://wa.me/919103012340"
                className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;