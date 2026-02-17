import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Research & Technology",
  description: "Our research spans fundamental materials science to practical device engineering, focusing on solid-state batteries, electrochemistry, hydrogen fuel cells, and semiconductor materials.",
  keywords: [
    "solid-state batteries",
    "electrochemistry research",
    "hydrogen fuel cells",
    "semiconductor materials",
    "battery research",
    "materials science"
  ],
  openGraph: {
    title: "Research & Technology | IonCore Energy Inc.",
    description: "Our research spans fundamental materials science to practical device engineering, focusing on next-generation energy storage and conversion technologies.",
  },
};

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-16 px-6 border-b border-gray-200">
        <div className="max-w-[900px] mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Research & Technology
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our research spans fundamental materials science to practical device engineering, 
            focusing on next-generation energy storage and conversion technologies.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-6 py-20">
        
        {/* Research Areas */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">Core Research Areas</h2>
          
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Solid-State Electrochemistry</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Fundamental research in solid-state ionic transport, interfacial phenomena, and 
                electrochemical kinetics. We develop novel electrolyte materials and architectures 
                for next-generation energy storage systems with improved safety and energy density.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Focus:</strong> Ion conductivity, interface engineering, solid electrolyte synthesis
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Hydrogen Carriers & Fuel Cells</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Investigation of chemical hydrogen storage materials, catalysts, and fuel cell systems. 
                Our work emphasizes practical storage density, reversibility, and system integration 
                for real-world hydrogen energy applications.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Focus:</strong> Chemical hydrides, catalyst development, fuel cell optimization
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Advanced Battery Materials</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Research in cathode and anode materials, solid electrolytes, and electrode-electrolyte 
                interfaces. We emphasize improving energy density, cycle life, and safety through 
                materials engineering and processing optimization.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Focus:</strong> High-capacity electrodes, stable interfaces, long-term cycling performance
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Thin Films & 2D Materials</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Synthesis and characterization of thin film materials and two-dimensional structures 
                for electrochemical applications. We investigate structure-property relationships in 
                nanoscale systems to enable new functionalities.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Focus:</strong> Thin film deposition, 2D material synthesis, nanoscale characterization
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Capacitors & High-Power Storage</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Development of high-power electrochemical capacitors and hybrid energy storage systems. 
                Research in electrode materials, electrolytes, and device architectures for improved 
                power density, efficiency, and lifetime.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Focus:</strong> Supercapacitor materials, hybrid devices, power optimization
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Coatings & Protective Layers</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Protective coatings for electrochemical systems and semiconductor materials for energy 
                applications. Our work focuses on stability enhancement, performance optimization, and 
                integration into practical devices.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Focus:</strong> Surface modification, passivation layers, long-term stability
              </p>
            </div>
          </div>
        </section>

        <div className="h-px bg-gray-200 mb-20" />

        {/* Methodology */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Research Methodology</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Our research integrates computational modeling, materials synthesis, advanced characterization, 
            and electrochemical testing. We maintain focus on fundamental understanding while considering 
            practical constraints of manufacturability and scalability.
          </p>
          
          <div className="bg-gray-50 border border-gray-200 p-8 rounded-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Capabilities</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Materials synthesis and processing optimization</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Electrochemical characterization and device testing</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Advanced analytical techniques and microstructural analysis</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Computational modeling and simulation</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Industrial-scale feasibility assessment</span>
              </li>
            </ul>
          </div>
        </section>

        <div className="h-px bg-gray-200 mb-20" />

        {/* Applications */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Target Applications</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Our technologies are developed with specific real-world applications in mind, ensuring 
            research directions align with market needs and societal impact.
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="mr-3 text-[#047857] font-bold">•</span>
              <span>Electric vehicle batteries with improved range and safety</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-[#047857] font-bold">•</span>
              <span>Grid-scale energy storage for renewable integration</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-[#047857] font-bold">•</span>
              <span>Portable electronics and consumer devices</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-[#047857] font-bold">•</span>
              <span>Hydrogen storage and fuel cell systems</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-[#047857] font-bold">•</span>
              <span>Industrial and aerospace applications</span>
            </li>
          </ul>
        </section>

      </div>

      <Footer />
    </main>
  );
}
