import { motion } from "framer-motion";
import { Youtube, TrendingUp, Megaphone } from "lucide-react";

const activities = [
  {
    icon: Youtube,
    title: "YouTube Channel Growth",
    desc: "Built an educational YouTube channel from scratch to 100K+ subscribers using SEO strategies and audience analytics.",
  },
  {
    icon: TrendingUp,
    title: "LPU Revenue Generation Model",
    desc: "Participated in and was selected for LPU's Student Centric Revenue Generation Model, generating ₹42,000+ revenue.",
  },
  {
    icon: Megaphone,
    title: "Content Creation & Digital Initiatives",
    desc: "Active in content creation, digital marketing, and educational tech initiatives leveraging modern tools and platforms.",
  },
];

export default function ExtracurricularSection() {
  return (
    <section id="extracurricular" className="py-24">
      <div className="container max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mb-12 text-center"
        >
          Extra <span className="gradient-text">Curricular</span>
        </motion.h2>

        <div className="space-y-4">
          {activities.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 bg-card border rounded-xl p-5 card-hover"
            >
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                <a.icon size={20} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-sm">{a.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
