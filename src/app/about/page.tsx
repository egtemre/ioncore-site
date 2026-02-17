import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us",
  description: "IonCore Energy Inc. is a research-driven company advancing energy storage technologies through fundamental science and practical engineering in Oshawa, Ontario.",
  openGraph: {
    title: "About IonCore Energy Inc.",
    description: "A research-driven company advancing energy storage technologies through fundamental science and practical engineering.",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-16 px-6 border-b border-gray-200">
        <div className="max-w-[900px] mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            About IonCore Energy
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            A research-driven company advancing energy storage technologies through 
            fundamental science and practical engineering.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-6 py-20">
        
        {/* Mission */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            IonCore Energy Inc. develops advanced energy storage systems through rigorous 
            materials science and electrochemical research. Our work focuses on translating 
            fundamental discoveries into practical, scalable technologies that address the 
            critical challenges of the global energy transition.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We combine deep scientific expertise with industrial experience to create 
            solutions that are both technically innovative and commercially viable.
          </p>
        </section>

        <div className="h-px bg-gray-200 mb-20" />

        {/* Approach */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">Our Approach</h2>
          
          <div className="space-y-10">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Scientific Rigor</h3>
              <p className="text-gray-700 leading-relaxed">
                All development is grounded in fundamental materials science, electrochemistry, 
                and engineering principles. We validate our work through systematic testing, 
                peer-reviewed research, and reproducible methodologies.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Practical Focus</h3>
              <p className="text-gray-700 leading-relaxed">
                Technologies are designed with manufacturability and real-world deployment in mind. 
                We prioritize scalability, cost-effectiveness, and economic viability from the 
                earliest research stages to ensure commercial relevance.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Industrial Experience</h3>
              <p className="text-gray-700 leading-relaxed">
                Direct experience in battery R&D and industrial engineering informs our approach 
                to bridging lab-scale innovation and practical systems. We understand both the 
                science and the challenges of bringing new technologies to market.
              </p>
            </div>
          </div>
        </section>

        <div className="h-px bg-gray-200 mb-20" />

        {/* Leadership */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Leadership & Expertise</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            IonCore Energy is founded and led by a PhD researcher with extensive expertise in 
            electrochemical energy storage. The founder brings a unique combination of academic 
            research depth and industrial R&D experience.
          </p>
          
          <div className="bg-gray-50 border border-gray-200 p-8 rounded-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Qualifications & Experience</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>PhD Candidate in Mechanical Engineering, specializing in electrochemical energy storage</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Published researcher in materials science and battery technology</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Former Battery Scientist and R&D Engineer in industry</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[#047857] font-bold">•</span>
                <span>Expertise in solid-state electrochemistry, hydrogen storage, fuel cells, and advanced battery materials</span>
              </li>
            </ul>
          </div>
        </section>

        <div className="h-px bg-gray-200 mb-20" />

        {/* Location */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Location</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Based in <strong>Oshawa, Ontario, Canada</strong> — strategically located in Canada's 
            advanced manufacturing corridor with access to world-class research institutions and 
            industrial partners.
          </p>
        </section>

      </div>

      <Footer />
    </main>
  );
}
