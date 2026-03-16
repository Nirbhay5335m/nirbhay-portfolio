import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

const trainings = [
  { title: "Basics of C Programming Language", desc: "Completed foundational training in C Programming including variables, loops, functions, arrays, and problem solving fundamentals." },
  { title: "Python for AI/ML", desc: "Hands-on training covering machine learning fundamentals, data preprocessing, and model building." },
  { title: "Generative AI Tools", desc: "Practical exposure to prompt engineering and AI-powered content generation tools." },
];

export default function TrainingSection() {
  return (
    <section id="training" className="py-24">
      <div className="container max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mb-12 text-center"
        >
          Training & <span className="gradient-text">Learning</span>
        </motion.h2>

        <div className="space-y-4">
          {trainings.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 bg-card border rounded-xl p-5"
            >
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                <BookOpen size={18} />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-sm">{t.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
