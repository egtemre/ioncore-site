import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-[900px] mx-auto px-6 py-12">
        <div className="flex flex-col gap-6">
          {/* Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/about" className="text-gray-700 hover:text-[#047857] transition-colors font-medium">
              About
            </Link>
            <Link href="/technology" className="text-gray-700 hover:text-[#047857] transition-colors font-medium">
              Research
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-[#047857] transition-colors font-medium">
              Contact
            </Link>
            <a href="mailto:info@ioncore.energy" className="text-gray-700 hover:text-[#047857] transition-colors font-medium">
              info@ioncore.energy
            </a>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-gray-300">
            <p className="text-gray-500 text-xs font-light">
              © 2026 IonCore Energy Inc.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
