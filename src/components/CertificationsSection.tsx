import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Trophy, X, Eye } from "lucide-react";

import certNptel from "@/assets/cert-nptel.png";
import certInfosys from "@/assets/cert-infosys.png";
import certCsePathshala from "@/assets/cert-cse-pathshala.png";

const certs = [
  { name: "Introduction to Internet of Things – NPTEL", image: certNptel },
  { name: "ChatGPT-4 Prompt Engineering – Infosys", image: certInfosys },
  { name: "Basic Python towards ML/AI – CSE Pathshala", image: certCsePathshala },
];

const achievements = [
  {
    title: "YouTube Silver Creator Award – 100K Subscribers",
    desc: "Built and scaled an educational YouTube channel using SEO and audience analytics.",
  },
  {
    title: "Selected in LPU Student Centric Revenue Generation Model",
    desc: "Generated ₹42,000+ revenue within 2 months.",
  },
];

export default function CertificationsSection() {
  const [viewCert, setViewCert] = useState<string | null>(null);

  return (
    <>
      {/* Certificates first */}
      <section id="certificates" className="py-24 bg-card/50">
        <div className="container max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading mb-12 text-center"
          >
            <span className="gradient-text">Certificates</span>
          </motion.h2>

          <div className="space-y-4">
            {certs.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between bg-background border rounded-xl p-5 cursor-pointer card-hover"
                onClick={() => setViewCert(c.image)}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                    <Award size={18} />
                  </div>
                  <span className="text-sm font-medium">{c.name}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary shrink-0">
                  <Eye size={14} /> View
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="py-24">
        <div className="container max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading mb-12 text-center"
          >
            Key <span className="gradient-text">Achievements</span>
          </motion.h2>

          <div className="space-y-4">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 bg-card border rounded-xl p-5 card-hover"
              >
                <div className="p-2.5 rounded-lg bg-secondary/20 text-secondary shrink-0">
                  <Trophy size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold">{a.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Image Modal */}
      <AnimatePresence>
        {viewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setViewCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setViewCert(null)}
                className="absolute -top-3 -right-3 z-10 p-2 rounded-full bg-background border shadow-lg hover:bg-muted transition-colors"
              >
                <X size={18} />
              </button>
              <img
                src={viewCert}
                alt="Certificate"
                className="w-full rounded-xl border shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
