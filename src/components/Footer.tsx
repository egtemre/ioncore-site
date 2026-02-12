import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-2">
              IonCore Energy Inc.
            </h3>
            <p className="text-gray-400 text-sm">
              Powering the future of clean energy through advanced electrochemistry and innovation.
            </p>
          </div>

          {/* Location */}
          <div className="md:text-right">
            <div className="flex items-center justify-start md:justify-end text-gray-300">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span className="text-sm">Oshawa, Ontario, Canada</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/5">
          <p className="text-center text-gray-500 text-sm">
            © 2026 IonCore Energy Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
