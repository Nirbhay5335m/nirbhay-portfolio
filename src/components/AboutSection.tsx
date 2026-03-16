import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading mb-8">About <span className="gradient-text">Me</span></h2>
          <p className="text-muted-foreground leading-relaxed text-lg mb-10">
            I am a Computer Science student passionate about transforming raw data into meaningful insights. I enjoy working with data analysis, dashboards, and visualization to help understand patterns and make smarter decisions.
          </p>

          <div className="bg-card rounded-xl p-6 border flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
              <GraduationCap size={24} />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg">Lovely Professional University</h3>
              <p className="text-muted-foreground text-sm">B.Tech Computer Science and Engineering</p>
              <p className="text-sm font-medium mt-1">CGPA: 7.03</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
