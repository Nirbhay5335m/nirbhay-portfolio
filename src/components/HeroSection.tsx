import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import profileImg from "@/assets/nirbhay-profile.png";
import { useEffect, useState } from "react";

const roles = ["Aspiring Data Analyst", "Aspiring Software Engineer"];

function TypingAnimation() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (phase === "typing") {
      if (text.length < currentRole.length) {
        const timeout = setTimeout(() => {
          setText(currentRole.slice(0, text.length + 1));
        }, 80);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setPhase("deleting"), 3000);
        return () => clearTimeout(timeout);
      }
    }

    if (phase === "deleting") {
      if (text.length > 0) {
        const timeout = setTimeout(() => {
          setText(currentRole.slice(0, text.length - 1));
        }, 40);
        return () => clearTimeout(timeout);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setPhase("typing");
      }
    }
  }, [text, phase, roleIndex]);

  return (
    <span className="text-primary font-medium">
      {text}
      <span className="inline-block w-[2px] h-[1.2em] bg-primary ml-1 align-middle animate-[blink_1s_step-end_infinite]" />
    </span>
  );
}

function TypingName() {
  const name = "Nirbhay Kumar";
  const [text, setText] = useState("");

  useEffect(() => {
    if (text.length < name.length) {
      const timeout = setTimeout(() => {
        setText(name.slice(0, text.length + 1));
      }, 120);
      return () => clearTimeout(timeout);
    }
  }, [text]);

  return (
    <>
      {text}
      {text.length < name.length && (
        <span className="inline-block w-[3px] h-[0.8em] bg-primary ml-1 align-middle animate-[blink_1s_step-end_infinite]" />
      )}
    </>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
        backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />

      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight leading-[1.1] mb-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                Hello, I'm
              </motion.span>
              <br />
              <span className="gradient-text">
                <TypingName />
              </span>
            </h1>
            <div className="text-lg md:text-xl mb-8 h-8">
              <TypingAnimation />
            </div>

            <div className="flex items-center gap-4 mb-8">
              <a href="#contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity">
                <Mail size={16} /> Get in Touch
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 border px-6 py-3 rounded-lg font-medium text-sm hover:bg-muted transition-colors">
                View Projects
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a href="https://github.com/Nirbhay5335m" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/nirbhay-kumar9123/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:nirbhaykumarr77@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary/40 to-accent/40 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500 animate-[pulse_3s_ease-in-out_infinite]" />
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary/20 shadow-2xl">
                <img src={profileImg} alt="Nirbhay Kumar" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors animate-bounce block">
            <ArrowDown size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}