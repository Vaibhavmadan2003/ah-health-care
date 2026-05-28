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
      icon: '🏠',
      title: 'Household Shifting',
      description: 'Complete home relocation services with careful packing and safe transportation of all household items.',
      features: ['Furniture Moving', 'Appliance Shifting', 'Fragile Item Care', 'Unpacking Service']
    },
    {
      icon: '🏢',
      title: 'Office Relocation',
      description: 'Professional office moving services with minimal downtime and secure handling of office equipment.',
      features: ['IT Equipment Moving', 'Furniture Relocation', 'Document Handling', 'Setup Service']
    },
    {
      icon: '📦',
      title: 'Packing Services',
      description: 'Expert packing solutions using quality materials to ensure maximum protection during transit.',
      features: ['Quality Materials', 'Professional Packing', 'Labeling System', 'Custom Solutions']
    },
    {
      icon: '🚛',
      title: 'Loading & Unloading',
      description: 'Safe loading and unloading services with trained professionals and proper equipment.',
      features: ['Trained Staff', 'Safety Equipment', 'Careful Handling', 'Quick Service']
    },
    {
      icon: '🏘️',
      title: 'Local Shifting',
      description: 'Local moving services within the city with same-day delivery and affordable rates.',
      features: ['Same Day Service', 'Local Expertise', 'Affordable Rates', 'Quick Delivery']
    },
    {
      icon: '🚚',
      title: 'Transportation',
      description: 'Safe and reliable transportation services across India with GPS tracking and insurance.',
      features: ['GPS Tracking', 'Insurance Coverage', 'All India Service', 'Timely Delivery']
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
            Moving <span className="text-blue-600">Solutions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive packing and moving services to meet all your relocation needs 
            with professional service and competitive rates.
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
                  href="tel:+919607704225"
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors"
                >
                  Get Quote
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Need Custom Moving Solution?</h3>
            <p className="text-blue-100 mb-6">
              Contact us for customized packing and moving services tailored to your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919607704225"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
              >
                📞 Call: +91 96077 04225
              </a>
              <a
                href="https://wa.me/919607704225"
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