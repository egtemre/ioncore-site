import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] text-gray-900">
      <Navbar />

      <div className="mx-auto max-w-[700px] px-6 py-32">
        <h1 className="text-3xl font-light tracking-tight text-gray-900 mb-2">
          Solutions
        </h1>
        <p className="text-base text-gray-700 leading-relaxed font-light">
          Practical energy storage systems
        </p>

        <div className="h-px bg-gradient-to-r from-transparent via-[#047857]/30 to-transparent my-16" />

        <section className="space-y-5">
          <h2 className="text-sm font-normal text-[#047857] uppercase tracking-wider">Energy Storage</h2>
          <p className="text-gray-700 leading-[1.8] text-[15px] font-light">
            Advanced battery systems for energy storage applications, developed through rigorous 
            materials research and electrochemical engineering. Focus on reliability, performance, 
            and practical deployment.
          </p>
        </section>

        <div className="h-px bg-gradient-to-r from-transparent via-[#047857]/30 to-transparent my-16" />

        <section className="space-y-5">
          <h2 className="text-sm font-normal text-[#047857] uppercase tracking-wider">Applications</h2>
          <div className="space-y-5 text-gray-700 text-[15px] font-light leading-[1.8]">
            <p>
              Our research targets practical energy storage challenges across grid-scale 
              applications, renewable integration, and industrial systems.
            </p>
            <p>
              Development emphasizes manufacturability, cost-effectiveness, and long-term 
              reliability based on fundamental materials science principles.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
