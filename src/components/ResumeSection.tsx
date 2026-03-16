import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, X } from "lucide-react";

export default function ResumeSection() {
  const [showCV, setShowCV] = useState(false);

  return (
    <section id="resume" className="py-24 bg-card/50">
      <div className="container max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-heading mb-4">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-muted-foreground mb-8">
            View or download my CV for a complete overview of my qualifications.
          </p>
          <button
            onClick={() => setShowCV(true)}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <FileText size={16} /> View CV
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {showCV && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-8 px-4"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
            onClick={(e) => e.target === e.currentTarget && setShowCV(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="relative w-full"
              style={{
                maxWidth: "800px",
                backgroundColor: "#ffffff",
                color: "#1a1a1a",
                boxShadow: "0 4px 30px rgba(0,0,0,0.15)",
                fontFamily: "'Times New Roman', 'Georgia', serif",
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setShowCV(false)}
                className="fixed top-4 right-4 z-50 p-2 rounded-full shadow-md transition-colors"
                style={{ color: "#fff", backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <X size={20} />
              </button>

              {/* Resume Content */}
              <div className="px-12 py-10" style={{ lineHeight: 1.5 }}>
                {/* Header */}
                <div className="text-center mb-1">
                  <h1
                    className="text-2xl font-bold tracking-wide"
                    style={{ color: "#1a1a1a", fontFamily: "'Times New Roman', serif" }}
                  >
                    Nirbhay Kumar
                  </h1>
                </div>

                <div
                  className="flex justify-between text-xs mt-2 pb-4"
                  style={{ borderBottom: "1.5px solid #2563eb", color: "#444" }}
                >
                  <div className="space-y-0.5">
                    <p>
                      LinkedIn:{" "}
                      <a href="https://www.linkedin.com/in/nirbhay-kumar9123/" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb" }}>
                        linkedin.com/in/nirbhay-kumar9123
                      </a>
                    </p>
                    <p>
                      Github:{" "}
                      <a href="https://github.com/Nirbhay5335m" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb" }}>
                        github.com/Nirbhay5335m
                      </a>
                    </p>
                  </div>
                  <div className="text-right space-y-0.5">
                    <p>Email: nirbhaykumarr77@gmail.com</p>
                    <p>Mobile: +91-9123253782</p>
                  </div>
                </div>

                {/* SKILLS */}
                <SectionTitle>Skills</SectionTitle>
                <ul className="text-xs space-y-1 mt-1" style={{ color: "#333" }}>
                  <li><strong>Languages:</strong> Python, C++, Java, C</li>
                  <li><strong>Web Technologies:</strong> HTML, CSS, JavaScript</li>
                  <li><strong>Frameworks:</strong> Streamlit</li>
                  <li><strong>Data & Analytics:</strong> Pandas, NumPy, SQL, MS Excel, Power BI</li>
                  <li><strong>Tools/Platforms:</strong> MySQL, GitHub, Netlify, OBS Studio, Oracle DB</li>
                  <li><strong>Soft Skills:</strong> Problem-Solving, Team Player, Time Management, Adaptability</li>
                </ul>

                {/* EXPERIENCE */}
                <SectionTitle>Experience</SectionTitle>
                <div className="mt-1">
                  <div className="flex justify-between items-baseline">
                    <p className="text-sm font-bold" style={{ color: "#1a1a1a" }}>PhysicsWallah Private Limited</p>
                    <p className="text-xs" style={{ color: "#555" }}>Mar '24 – Sep '24</p>
                  </div>
                  <p className="text-xs italic" style={{ color: "#444" }}>YouTube Associate – SEO & Operations</p>
                  <ul className="text-xs mt-1 space-y-1 pl-4" style={{ color: "#333", listStyleType: "disc" }}>
                    <li>Coordinated with the marketing and operations team to plan and run SEO based campaigns to reach out to students for admissions</li>
                    <li>Handled social media activities and leveraged SEO strategies such as keyword optimization and content structuring to maximize reach, engagement, and audience interaction</li>
                    <li>Utilized OBS Studio to manage and schedule live lecture sessions for instructors conducting online classes</li>
                    <li>Supported digital promotion of National Scholarship Admission Test (NSAT)</li>
                    <li>Contributed to 2.5 Lakh+ admissions during tenure</li>
                  </ul>
                </div>

                {/* PROJECTS */}
                <SectionTitle>Projects</SectionTitle>
                <div className="mt-1 space-y-3">
                  <div>
                    <div className="flex justify-between items-baseline">
                      <p className="text-sm font-bold" style={{ color: "#1a1a1a" }}>
                        AI Growth Assistant – AI Powered YouTube Analytics Tool
                      </p>
                      <p className="text-xs" style={{ color: "#555" }}>Oct '25 – Nov '25</p>
                    </div>
                    <ul className="text-xs mt-1 space-y-1 pl-4" style={{ color: "#333", listStyleType: "disc" }}>
                      <li>Built an AI Tool that analyzes YouTube channel using API-based data extraction and keyword detection</li>
                      <li>Integrated Gemini-powered topic generation and SEO suggestions tailored to each channel's niche</li>
                      <li>Developed a Streamlit dashboard for real time stats, trends and content insight</li>
                      <li>Enabled data-driven content planning by identifying high-impact video ideas and optimization opportunities</li>
                      <li>Deployed and operationalized AI-driven YouTube analytics model achieving 3M+ views within 28 days</li>
                      <li><strong>Tech Stack:</strong> Python, Streamlit, YouTube Data API v3, Google Gemini API, Pandas, Scikit Learn</li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex justify-between items-baseline">
                      <p className="text-sm font-bold" style={{ color: "#1a1a1a" }}>
                        Electric Vehicle Analytics – Dashboard
                      </p>
                      <p className="text-xs" style={{ color: "#555" }}>Mar '25 – Jul '25</p>
                    </div>
                    <ul className="text-xs mt-1 space-y-1 pl-4" style={{ color: "#333", listStyleType: "disc" }}>
                      <li>Created an interactive Power BI dashboard to analyze electric vehicle data including BEV and PHEV distribution, total vehicles, and average electric range</li>
                      <li>Designed KPI cards to show total vehicles, average range, share of BEVs and PHEVs, and CAFV eligibility status</li>
                      <li>Implemented slicers and filters for city, electric utility, vehicle type, and model year to support dynamic analysis</li>
                      <li>Optimized data model and relationships to improve dashboard performance and responsiveness</li>
                      <li><strong>Tech Stack:</strong> Power BI, Power Query, DAX, MS Excel</li>
                    </ul>
                  </div>
                </div>

                {/* CERTIFICATES */}
                <SectionTitle>Certificates</SectionTitle>
                <div className="mt-1 space-y-1 text-xs" style={{ color: "#333" }}>
                  <div className="flex justify-between items-baseline">
                    <p>Introduction to Internet of Things – NPTEL</p>
                    <p className="shrink-0 ml-4" style={{ color: "#555" }}>Nov '25</p>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <p>ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM – Infosys</p>
                    <p className="shrink-0 ml-4" style={{ color: "#555" }}>Aug '25</p>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <p>Unraveling Basic Python towards ML/AI – CSE Pathshala</p>
                    <p className="shrink-0 ml-4" style={{ color: "#555" }}>Mar '24</p>
                  </div>
                </div>

                {/* ACHIEVEMENTS */}
                <SectionTitle>Achievements</SectionTitle>
                <div className="mt-1 space-y-2 text-xs" style={{ color: "#333" }}>
                  <div>
                    <div className="flex justify-between items-baseline">
                      <p className="font-bold" style={{ color: "#1a1a1a" }}>YouTube Silver Creator Award (100K+ Subscribers)</p>
                      <p className="shrink-0 ml-4" style={{ color: "#555" }}>Sep '25</p>
                    </div>
                    <p className="mt-0.5">Built and scaled an educational content channel to 100K+ subscribers using SEO optimization, audience analytics, and structured content strategy</p>
                  </div>
                  <div>
                    <div className="flex justify-between items-baseline">
                      <p className="font-bold" style={{ color: "#1a1a1a" }}>Selected in Student Centric Revenue Generation Model (SCRGM LPU)</p>
                      <p className="shrink-0 ml-4" style={{ color: "#555" }}>Nov '24</p>
                    </div>
                  </div>
                </div>

                {/* EDUCATION */}
                <SectionTitle>Education</SectionTitle>
                <div className="mt-1 space-y-2 text-xs" style={{ color: "#333" }}>
                  <div className="flex justify-between">
                    <div>
                      <p className="font-bold text-sm" style={{ color: "#1a1a1a" }}>Lovely Professional University, Phagwara, Punjab</p>
                      <p>Bachelor of Technology – Computer Science and Engineering; CGPA: 7.03</p>
                    </div>
                    <p style={{ color: "#555" }} className="shrink-0">Aug '23 – Present</p>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="font-bold text-sm" style={{ color: "#1a1a1a" }}>SN College Shamal Khaira Deo, Rohtas, Bihar</p>
                      <p>Intermediate; Score: 74</p>
                    </div>
                    <p style={{ color: "#555" }} className="shrink-0">Apr '20 – Mar '22</p>
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: "#1a1a1a" }}>Children Garden School, Bhabua, Bihar</p>
                    <p>Matriculation; Score: 81.6</p>
                  </div>
                </div>

                {/* Download Button */}
                <div className="mt-8 pt-4 text-center" style={{ borderTop: "1px solid #ddd" }}>
                  <a
                    href="/Nirbhay_Kumar_CV.pdf"
                    download="Nirbhay_Kumar_CV.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#2563eb", fontFamily: "Inter, sans-serif" }}
                  >
                    <Download size={16} /> Download Resume PDF
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 mb-1">
      <h2
        className="text-sm font-bold uppercase tracking-widest"
        style={{ color: "#2563eb" }}
      >
        {children}
      </h2>
      <div className="mt-0.5" style={{ borderBottom: "1px solid #2563eb" }} />
    </div>
  );
}
