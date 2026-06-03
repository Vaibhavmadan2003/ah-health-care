'use client';

import { useState, useEffect } from 'react';

const About = () => {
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

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="mb-6">
              <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ABOUT US
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Your Trusted <span className="text-blue-600">Healthcare</span> Partner
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                AH Health Care is a leading sleep clinic in Srinagar, Kashmir providing 
                comprehensive sleep diagnostics and healthcare services. Located in Kak Sarai, 
                Shahi Hamdan Complex, we specialize in home-based sleep studies, CPAP/BiPAP services, 
                24-hour Holter monitoring, and advanced sleep diagnostics.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our experienced medical team focuses on expert care, modern equipment, and patient 
                satisfaction. We provide reliable healthcare services with proper diagnosis, 
                personalized treatment, and ongoing support for sleep disorders and cardiac health.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">5.0★</div>
                <div className="text-gray-600 font-medium">Rating (33 Reviews)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
                <div className="text-gray-600 font-medium">Expert Care</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-gray-600 font-medium">Healthcare</div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Main Image */}
              <div className="bg-gradient-to-br from-blue-100 to-indigo-200 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                    <div className="text-4xl mb-3">🛏️</div>
                    <h4 className="font-bold text-gray-800 mb-2">Sleep Study</h4>
                    <p className="text-sm text-gray-600">Home-based diagnostics</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                    <div className="text-4xl mb-3">😴</div>
                    <h4 className="font-bold text-gray-800 mb-2">CPAP/BiPAP</h4>
                    <p className="text-sm text-gray-600">Therapy services</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                    <div className="text-4xl mb-3">❤️</div>
                    <h4 className="font-bold text-gray-800 mb-2">Holter Monitor</h4>
                    <p className="text-sm text-gray-600">24-hour heart monitoring</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                    <div className="text-4xl mb-3">🩺</div>
                    <h4 className="font-bold text-gray-800 mb-2">Consultation</h4>
                    <p className="text-sm text-gray-600">Expert medical advice</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-blue-600 text-white rounded-full p-4 shadow-lg">
                <div className="text-center">
                  <div className="text-xl font-bold">🏥</div>
                  <div className="text-xs">Healthcare</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;