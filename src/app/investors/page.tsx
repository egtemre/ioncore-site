import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function InvestorsPage() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] text-gray-900">
      <Navbar />

      <div className="mx-auto max-w-[700px] px-6 py-32">
        <h1 className="text-3xl font-light tracking-tight text-gray-900 mb-2">
          Investors
        </h1>
        <p className="text-base text-gray-700 leading-relaxed font-light">
          Building advanced energy technologies
        </p>

        <div className="h-px bg-gradient-to-r from-transparent via-[#047857]/30 to-transparent my-16" />

        <section className="space-y-5">
          <h2 className="text-sm font-normal text-[#047857] uppercase tracking-wider">Overview</h2>
          <p className="text-gray-700 leading-[1.8] text-[15px] font-light">
            IonCore Energy is developing proprietary electrochemical energy storage technologies 
            based on advanced materials research. Our focus is on creating practical, scalable 
            solutions for the clean energy transition.
          </p>
        </section>

        <div className="h-px bg-gradient-to-r from-transparent via-[#047857]/30 to-transparent my-16" />

        <section className="space-y-5">
          <h2 className="text-sm font-normal text-[#047857] uppercase tracking-wider">Contact</h2>
          <p className="text-gray-700 leading-[1.8] text-[15px] font-light">
            For investment inquiries and partnership opportunities, please reach out via email.
          </p>
          <a 
            href="mailto:info@ioncore.energy" 
            className="inline-block text-gray-800 hover:text-[#047857] transition-colors font-light"
          >
            info@ioncore.energy
          </a>
        </section>
      </div>

      <Footer />
    </div>
  );
}
