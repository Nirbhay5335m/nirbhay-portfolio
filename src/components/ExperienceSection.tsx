import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-card/50">
      <div className="container max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mb-12 text-center"
        >
          Work <span className="gradient-text">Experience</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-background rounded-xl border p-6 md:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
              <Briefcase size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-heading font-bold text-lg">PhysicsWallah Private Limited</h3>
              <p className="text-primary text-sm font-medium">YouTube Associate – SEO & Operations</p>
              <p className="text-xs text-muted-foreground mt-1 mb-4">March 2024 – September 2024</p>

              <ul className="space-y-2 mb-4">
                {[
                  "Worked with marketing and operations teams to execute SEO-based campaigns",
                  "Optimized content using keyword research and structured metadata",
                  "Managed live lecture sessions using OBS Studio",
                  "Supported promotion of National Scholarship Admission Test (NSAT)",
                  "Contributed to 2.5 Lakh+ admissions during tenure",
                ].map((r) => (
                  <li key={r} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1 shrink-0">•</span> {r}
                  </li>
                ))}
              </ul>

              <div className="flex gap-4">
                <div className="bg-muted rounded-lg px-4 py-2 text-center">
                  <p className="font-heading font-bold text-lg">2.5L+</p>
                  <p className="text-xs text-muted-foreground">Admissions</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
