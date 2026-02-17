"use client";

import { useState, FormEvent } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Note: Metadata cannot be exported from Client Components
// SEO is handled by layout.tsx for this page

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to send message');
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-16 px-6 border-b border-gray-200">
        <div className="max-w-[900px] mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Get in touch for research collaborations, technology partnerships, 
            investment opportunities, or general inquiries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-6 py-20">
        
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We welcome inquiries from research collaborators, potential partners, 
                and investors interested in advanced energy storage technologies.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Email</h3>
              <a 
                href="mailto:ioncore36@gmail.com" 
                className="text-xl text-[#047857] hover:text-[#059669] transition-colors"
              >
                ioncore36@gmail.com
              </a>
              <p className="text-gray-600 mt-2">
                Primary contact for all inquiries. We typically respond within 1-2 business days.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Location</h3>
              <p className="text-lg text-gray-700">
                Oshawa, Ontario<br />
                Canada
              </p>
              <p className="text-gray-600 mt-2">
                Located in Canada's advanced manufacturing corridor with access to leading 
                research institutions and industrial partners.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#047857] focus:border-transparent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#047857] focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#047857] focus:border-transparent resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              {/* Status Messages */}
              {status === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-sm p-4">
                  <p className="text-green-800 text-sm">
                    ✓ Thank you! Your message has been sent successfully.
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-sm p-4">
                  <p className="text-red-800 text-sm">
                    ✗ {errorMessage}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-[#047857] text-white py-3 px-6 rounded-sm font-medium hover:bg-[#059669] transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>

              <p className="text-xs text-gray-500 text-center">
                We typically respond within 24-48 hours
              </p>
            </form>
          </div>
        </div>
        
        <div className="h-px bg-gray-200 my-20" />

        {/* Areas of Interest */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Areas of Interest</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            We welcome discussions in the following areas:
          </p>
          
          <div className="space-y-10">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Research Collaborations</h3>
              <p className="text-gray-700 leading-relaxed">
                Academic partnerships, joint research projects, and collaborative development 
                in electrochemical energy storage, materials science, and related fields.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Technology Partnerships</h3>
              <p className="text-gray-700 leading-relaxed">
                Industry partnerships for technology development, licensing opportunities, 
                and joint commercialization of novel energy storage solutions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Investment Opportunities</h3>
              <p className="text-gray-700 leading-relaxed">
                Funding for research and development, strategic investments in clean energy 
                technologies, and venture capital partnerships.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Consulting & Advisory</h3>
              <p className="text-gray-700 leading-relaxed">
                Technical consulting in battery technology, electrochemical systems, materials 
                development, and energy storage strategy.
              </p>
            </div>
          </div>
        </section>

        <div className="h-px bg-gray-200 mb-20" />

        {/* Response Time */}
        <section className="mb-20">
          <div className="bg-gray-50 border border-gray-200 p-8 rounded-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What to Expect</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Initial response within 1-2 business days</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Detailed technical discussions for qualified opportunities</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Confidentiality agreements available for sensitive discussions</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Professional and research-focused communication</span>
              </li>
            </ul>
          </div>
        </section>

      </div>

      <Footer />
    </main>
  );
}
