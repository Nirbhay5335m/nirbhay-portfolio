import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AI Growth Assistant",
    subtitle: "AI Powered YouTube Analytics Tool",
    description: "An AI-powered tool that analyzes YouTube channel data using APIs and provides SEO suggestions, topic ideas, and performance insights through an interactive dashboard.",
    features: [
      "YouTube Data API integration for channel data extraction",
      "Gemini AI integration for topic generation and SEO recommendations",
      "Streamlit dashboard for real-time analytics",
      "Data-driven content insights",
    ],
    tech: ["Python", "Streamlit", "YouTube Data API v3", "Google Gemini API", "Pandas", "Scikit-learn"],
    impact: "Generated insights that helped achieve 3M+ views within 28 days",
    github: "https://github.com/Nirbhay5335m/YT-Project",
  },
  {
    title: "EV Analytics Dashboard",
    subtitle: "Electric Vehicle Analytics Dashboard",
    description: "Interactive Power BI dashboard analyzing electric vehicle adoption trends.",
    features: [
      "Visualization of BEV and PHEV distribution",
      "KPI cards for vehicle metrics",
      "Interactive filters for dynamic analysis",
      "Optimized data models",
    ],
    tech: ["Power BI", "Power Query", "DAX", "MS Excel"],
    github: "https://github.com/Nirbhay5335m/EV-VEHICLE-DASHBOARD",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="container max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mb-12 text-center"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="flex flex-col gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl border p-6 md:p-8 card-hover"
            >
              <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                <div>
                  <h3 className="font-heading text-xl font-bold">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.subtitle}</p>
                </div>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium border px-4 py-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <Github size={16} /> View on GitHub
                </a>
              </div>

              <p className="text-muted-foreground mb-4">{p.description}</p>

              <ul className="space-y-1 mb-4">
                {p.features.map((f) => (
                  <li key={f} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1.5 shrink-0">•</span> {f}
                  </li>
                ))}
              </ul>

              {p.impact && (
                <p className="text-sm font-medium text-accent mb-4">
                  ⚡ {p.impact}
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="px-2.5 py-1 text-xs bg-primary/10 text-primary rounded-md font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
