import React, { useEffect, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import bannerImg1 from '../../../assets/banner/banner1.png';
import bannerImg2 from '../../../assets/banner/banner2.png';
import bannerImg3 from '../../../assets/banner/banner3.png';

// const bannerImages = [bannerImg1, bannerImg2, bannerImg3];

const bannerImages = [
  // 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1200&h=500&fit=crop',
  // 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=500&fit=crop',
  // 'https://images.unsplash.com/photo-1605792657660-596af9009e82?w=1200&h=500&fit=crop',
  bannerImg1,
  bannerImg2,
  bannerImg3,
];
const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % bannerImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % bannerImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      prev => (prev - 1 + bannerImages.length) % bannerImages.length
    );
  };

  return (
    <div className="mb-5">
      <section className="relative w-full h-[450px] sm:h-[550px] lg:h-[650px] overflow-hidden mb-4">
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === 0 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-full h-full bg-gradient-to-br from-gray-50 to-lime-50 relative overflow-hidden">
            <svg
              className="absolute bottom-0 left-0 w-full h-2/3"
              viewBox="0 0 1440 600"
              preserveAspectRatio="none"
            >
              <path
                d="M0,400 Q360,300 720,350 T1440,400 L1440,600 L0,600 Z"
                fill="#bef264"
                opacity="0.8"
              />
              <path
                d="M0,450 Q360,350 720,400 T1440,450 L1440,600 L0,600 Z"
                fill="#d9f99d"
                opacity="0.6"
              />
            </svg>

            <svg
              className="absolute top-20 left-8 sm:left-20 w-12 sm:w-16 h-12 sm:h-16"
              viewBox="0 0 80 80"
              fill="none"
            >
              <circle
                cx="25"
                cy="15"
                r="6"
                fill="#0d9488"
                stroke="#0f766e"
                strokeWidth="2"
              />
              <path
                d="M25 22 L25 42 M25 32 L35 28 M25 42 L20 55 M25 42 L32 55"
                stroke="#0d9488"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <rect
                x="32"
                y="25"
                width="10"
                height="8"
                rx="2"
                fill="#0d9488"
                stroke="#0f766e"
                strokeWidth="1.5"
              />
              <line
                x1="10"
                y1="60"
                x2="50"
                y2="60"
                stroke="#0d9488"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="max-w-2xl">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
                  We Make Sure Your{' '}
                  <span className="text-lime-500">Parcel Arrives</span> On Time{' '}
                  <span className="text-gray-700">- No Fuss.</span>
                </h1>

                <div className="flex items-center space-x-3 mb-8">
                  <div className="h-1 w-12 bg-teal-600 rounded-full"></div>
                  <div className="h-1 w-8 bg-gray-300 rounded-full"></div>
                  <div className="h-1 w-8 bg-gray-300 rounded-full"></div>
                  <div className="h-1 w-8 bg-gray-300 rounded-full"></div>
                </div>

                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-lime-400 hover:bg-lime-500 text-gray-900 font-bold rounded-full transition flex items-center space-x-2 text-sm sm:text-base shadow-lg">
                    <span>Track Your Parcel</span>
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                  <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-white hover:bg-gray-50 text-gray-900 font-bold rounded-full transition border-2 border-gray-900 text-sm sm:text-base shadow-lg">
                    Track Boxes
                  </button>
                </div>
              </div>

              <div className="hidden lg:block absolute right-8 xl:right-20 bottom-0 w-96 h-96">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <line
                    x1="220"
                    y1="100"
                    x2="220"
                    y2="180"
                    stroke="#d1d5db"
                    strokeWidth="2"
                  />
                  <line
                    x1="260"
                    y1="120"
                    x2="260"
                    y2="180"
                    stroke="#d1d5db"
                    strokeWidth="2"
                  />
                  <line
                    x1="180"
                    y1="160"
                    x2="280"
                    y2="160"
                    stroke="#d1d5db"
                    strokeWidth="2"
                  />

                  <ellipse cx="160" cy="340" rx="35" ry="8" fill="#1f2937" />
                  <ellipse cx="280" cy="340" rx="35" ry="8" fill="#1f2937" />

                  <circle
                    cx="160"
                    cy="335"
                    r="25"
                    fill="#1f2937"
                    stroke="#374151"
                    strokeWidth="3"
                  />
                  <circle
                    cx="280"
                    cy="335"
                    r="25"
                    fill="#1f2937"
                    stroke="#374151"
                    strokeWidth="3"
                  />
                  <circle cx="160" cy="335" r="12" fill="white" />
                  <circle cx="280" cy="335" r="12" fill="white" />
                  <path
                    d="M160 323 L165 335 L160 347 L155 335 Z"
                    fill="#1f2937"
                  />
                  <path
                    d="M280 323 L285 335 L280 347 L275 335 Z"
                    fill="#1f2937"
                  />

                  <path
                    d="M140 310 L140 280 L180 260 L220 260 L220 310 Z"
                    fill="#d9f99d"
                    stroke="#1f2937"
                    strokeWidth="3"
                  />
                  <path
                    d="M220 310 L300 310 L300 280 L260 260 L220 260 Z"
                    fill="#bef264"
                    stroke="#1f2937"
                    strokeWidth="3"
                  />

                  <path
                    d="M185 265 Q185 255 195 255 L210 255 Q220 255 220 265 L220 275 L185 275 Z"
                    fill="#a3e635"
                    stroke="#1f2937"
                    strokeWidth="2"
                  />

                  <circle
                    cx="210"
                    cy="230"
                    r="18"
                    fill="#f3f4f6"
                    stroke="#1f2937"
                    strokeWidth="2"
                  />
                  <circle cx="206" cy="228" r="3" fill="#1f2937" />
                  <path
                    d="M210 235 Q215 237 218 235"
                    stroke="#1f2937"
                    strokeWidth="1.5"
                    fill="none"
                  />

                  <path
                    d="M195 225 Q195 215 210 215 Q225 215 225 225 L223 230 L197 230 Z"
                    fill="#bef264"
                    stroke="#1f2937"
                    strokeWidth="2"
                  />
                  <ellipse cx="210" cy="230" rx="15" ry="3" fill="#a3e635" />

                  <path
                    d="M210 248 L210 290 M210 260 L230 265 M210 260 L190 265"
                    stroke="#1f2937"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M200 250 Q210 245 220 250 L220 270 Q210 275 200 270 Z"
                    fill="#bef264"
                    stroke="#1f2937"
                    strokeWidth="2"
                  />

                  <circle
                    cx="200"
                    cy="268"
                    r="8"
                    fill="none"
                    stroke="#1f2937"
                    strokeWidth="2.5"
                  />
                  <circle cx="200" cy="268" r="3" fill="#1f2937" />

                  <rect
                    x="95"
                    y="240"
                    width="10"
                    height="90"
                    fill="#94a3b8"
                    stroke="#1f2937"
                    strokeWidth="2"
                  />
                  <rect
                    x="125"
                    y="240"
                    width="10"
                    height="90"
                    fill="#94a3b8"
                    stroke="#1f2937"
                    strokeWidth="2"
                  />
                  <rect
                    x="85"
                    y="320"
                    width="60"
                    height="8"
                    fill="#64748b"
                    stroke="#1f2937"
                    strokeWidth="2"
                  />

                  <path
                    d="M140 260 L100 260 L100 240"
                    stroke="#1f2937"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />

                  <g transform="translate(320, 200)">
                    <rect
                      x="0"
                      y="0"
                      width="40"
                      height="35"
                      fill="#1f2937"
                      stroke="#000"
                      strokeWidth="2"
                      rx="2"
                    />
                    <rect
                      x="5"
                      y="40"
                      width="35"
                      height="30"
                      fill="#374151"
                      stroke="#000"
                      strokeWidth="2"
                      rx="2"
                    />
                    <rect
                      x="45"
                      y="10"
                      width="30"
                      height="35"
                      fill="#1f2937"
                      stroke="#000"
                      strokeWidth="2"
                      rx="2"
                    />
                    <rect
                      x="45"
                      y="50"
                      width="30"
                      height="25"
                      fill="#4b5563"
                      stroke="#000"
                      strokeWidth="2"
                      rx="2"
                    />
                    <rect
                      x="10"
                      y="75"
                      width="40"
                      height="30"
                      fill="#bef264"
                      stroke="#000"
                      strokeWidth="2"
                      rx="2"
                    />
                    <rect
                      x="50"
                      y="80"
                      width="25"
                      height="25"
                      fill="#d9f99d"
                      stroke="#000"
                      strokeWidth="2"
                      rx="2"
                    />

                    <rect x="15" y="8" width="15" height="2" fill="#d9f99d" />
                    <rect
                      x="15"
                      y="13"
                      width="20"
                      height="1.5"
                      fill="#d9f99d"
                    />
                    <circle cx="68" cy="95" r="4" fill="#fef08a" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-full h-full bg-gradient-to-br from-teal-900 to-teal-700">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="max-w-2xl">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  Fast & Secure{' '}
                  <span className="text-lime-300">Nationwide Delivery</span>
                </h1>
                <p className="text-lg sm:text-xl text-teal-100 mb-8">
                  Track your packages in real-time with our advanced GPS system
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-lime-400 hover:bg-lime-500 text-gray-900 font-bold rounded-full transition text-sm sm:text-base shadow-lg">
                    Get Started
                  </button>
                  <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold rounded-full transition border-2 border-white text-sm sm:text-base">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800">
            <div className="absolute inset-0 bg-lime-400/10"></div>
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="max-w-2xl">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  <span className="text-lime-400">24/7</span> Customer Support
                </h1>
                <p className="text-lg sm:text-xl text-gray-300 mb-8">
                  Our dedicated team is always ready to assist you
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-lime-400 hover:bg-lime-500 text-gray-900 font-bold rounded-full transition text-sm sm:text-base shadow-lg">
                    Contact Us
                  </button>
                  <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold rounded-full transition border-2 border-white text-sm sm:text-base">
                    View Services
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition group z-20"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition group z-20"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          {bannerImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? 'bg-lime-400 w-8 sm:w-10'
                  : 'bg-white/50 hover:bg-white/70 w-2 sm:w-3'
              }`}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Banner;
