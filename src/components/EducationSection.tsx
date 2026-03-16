import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology – Computer Science and Engineering",
    institution: "Lovely Professional University, Phagwara, Punjab",
    duration: "Aug 2023 – Present",
    score: "CGPA: 7.03",
    icon: GraduationCap,
  },
  {
    degree: "Intermediate",
    institution: "SN College Shamal Khaira Deo, Rohtas, Bihar",
    duration: "Apr 2020 – Mar 2022",
    score: "Score: 74",
    icon: Award,
  },
  {
    degree: "Matriculation",
    institution: "Children Garden School, Bhabua, Bihar",
    duration: "Apr 2019 – Mar 2020",
    score: "Score: 81.6",
    icon: Award,
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-24">
      <div className="container max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mb-12 text-center"
        >
          <span className="gradient-text">Education</span>
        </motion.h2>

        <div className="relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {education.map((ed, i) => {
              const Icon = ed.icon;
              return (
                <motion.div
                  key={ed.degree}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative pl-16 md:pl-20"
                >
                  <div className="absolute left-3 md:left-5 top-5 w-6 h-6 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>

                  <div className="bg-card border rounded-xl p-6 card-hover">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0 hidden sm:flex">
                        <Icon size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading font-bold text-base">{ed.degree}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{ed.institution}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-3">
                          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar size={12} /> {ed.duration}
                          </span>
                          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-primary/10 text-primary">
                            {ed.score}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
