import { motion } from "framer-motion";

const skillCategories = [
  { title: "Programming Languages", skills: ["Python", "C++", "Java", "C"] },
  { title: "Web Technologies", skills: ["HTML", "CSS", "JavaScript"] },
  { title: "Data & Analytics", skills: ["Pandas", "NumPy", "SQL", "MS Excel", "Power BI"] },
  { title: "Tools & Platforms", skills: ["MySQL", "GitHub", "Netlify", "Oracle DB", "OBS Studio"] },
  { title: "Frameworks", skills: ["Streamlit"] },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-card/50">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mb-12 text-center"
        >
          Technical <span className="gradient-text">Skills</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background rounded-xl p-6 border card-hover"
            >
              <h3 className="font-heading font-semibold text-sm text-primary uppercase tracking-wider mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span key={s} className="px-3 py-1.5 text-sm bg-muted rounded-md font-medium">
                    {s}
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
