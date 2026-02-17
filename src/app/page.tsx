"use client";

import { useState } from "react";
import ThreeIntro from "@/components/ThreeIntro";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);
  const [showHero, setShowHero] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleIntroFinish = () => {
    setIntroDone(true);
    setTimeout(() => setShowHero(true), 300);
    setTimeout(() => setShowContent(true), 900);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {!introDone && <ThreeIntro onFinish={handleIntroFinish} />}

      {/* Site content (reveals after intro with staggered animation) */}
      {introDone && (
        <>
        <Navbar />

        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          <div className={`absolute inset-0 ${showHero ? 'animate-fade-in' : 'opacity-0'}`}>
            <img
              src="https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1920&q=90"
              alt="Canadian landscape"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/60 to-white" />
          </div>
          
          <div className="relative z-10 flex h-full items-center justify-center px-6">
            <div className={`max-w-[900px] text-center ${showContent ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <h1 className="text-5xl md:text-7xl font-light tracking-tight text-gray-900 mb-8 leading-tight">
                Pioneering Clean Energy
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed mb-12">
                Advanced solid-state electrochemistry and next-generation energy storage technologies
              </p>
              <div className="flex gap-4 justify-center">
                <a
                  href="#research"
                  className="inline-block bg-[#047857] px-8 py-4 text-sm text-white hover:bg-[#059669] transition-all duration-300 font-medium tracking-wide shadow-lg hover:shadow-xl"
                >
                  Explore Our Research
                </a>
                <a
                  href="/contact"
                  className="inline-block border-2 border-gray-900 px-8 py-4 text-sm text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 font-medium tracking-wide"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
          
          <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 ${showContent ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="flex flex-col items-center gap-2 text-gray-600">
              <span className="text-xs font-medium tracking-wider">SCROLL</span>
              <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        <div id="research" className={`mx-auto max-w-[1100px] px-6 py-24 ${showContent ? 'animate-fade-in-up' : 'opacity-0'}`} style={{animationDelay: '0.3s'}}>
          
          {/* Main Intro Section */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-4">
              IonCore Energy Inc.
            </h1>
            <p className="text-xl text-gray-600 max-w-[700px] mx-auto">
              Advanced energy storage and solid-state electrochemistry
            </p>
          </div>

          {/* Founder Section - Card Style */}
          <section className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-12 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">About the Founder</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base">
              <p>
                I am a PhD candidate in mechanical engineering and the founder of IonCore Energy Inc.,
                focused on advanced energy storage and electrochemical technologies.
              </p>
              <p>
                My research centers on solid-state electrochemistry, hydrogen carriers, fuel cells,
                and next-generation battery materials. I work at the intersection of materials science,
                electrochemistry, and sustainable energy systems to develop scalable and low-cost
                energy technologies for real-world applications.
              </p>
            </div>
          </section>

          {/* Research Areas - Grid Style */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Research Focus Areas</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#047857] rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Solid-State Electrochemistry</h3>
                <p className="text-gray-600 text-sm">Advanced materials and interfaces for next-generation energy storage</p>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#047857] rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Hydrogen Carriers & Fuel Cells</h3>
                <p className="text-gray-600 text-sm">Hydrogen storage systems and electrochemical conversion technologies</p>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#047857] rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Battery Materials</h3>
                <p className="text-gray-600 text-sm">Next-generation battery materials and thin films for improved performance</p>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#047857] rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Advanced Coatings & Semiconductors</h3>
                <p className="text-gray-600 text-sm">Capacitors, 2D materials, and semiconductors for energy applications</p>
              </div>
            </div>
          </section>

          {/* Experience & Location - Two Column */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Experience</h2>
              <p className="text-gray-700 leading-relaxed">
                Published research articles and experience as a battery scientist and R&amp;D engineer
                in industry, with a focus on translating lab-scale innovation into practical systems.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Location</h2>
              <p className="text-gray-700 leading-relaxed">
                📍 Oshawa, Ontario, Canada
              </p>
            </div>
          </div>

        </div>

        <Footer />
        </>
      )}
    </main>
  );
}
