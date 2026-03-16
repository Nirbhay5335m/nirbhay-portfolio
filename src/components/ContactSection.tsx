import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const links = [
  { icon: Mail, label: "nirbhaykumarr77@gmail.com", href: "mailto:nirbhaykumarr77@gmail.com" },
  { icon: Phone, label: "+91-9123253782", href: "tel:+919123253782" },
  { icon: Linkedin, label: "LinkedIn Profile", href: "https://www.linkedin.com/in/nirbhay-kumar9123/" },
  { icon: Github, label: "GitHub Profile", href: "https://github.com/Nirbhay5335m" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-card/50">
      <div className="container max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-heading mb-4">Let's <span className="gradient-text">Connect</span></h2>
          <p className="text-muted-foreground mb-10">
            Open to opportunities, collaborations, and conversations about tech.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-background border rounded-xl p-4 card-hover text-left"
              >
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <l.icon size={20} />
                </div>
                <span className="text-sm font-medium truncate">{l.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
