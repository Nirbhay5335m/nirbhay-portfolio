import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificationsSection from "@/components/CertificationsSection";
import TrainingSection from "@/components/TrainingSection";
import ResumeSection from "@/components/ResumeSection";
import ExtracurricularSection from "@/components/ExtracurricularSection";
import EducationSection from "@/components/EducationSection";
import Footer from "@/components/Footer";
import ParticlesBackground from "@/components/ParticlesBackground";

const Index = () => (
  <>
    <ParticlesBackground />
    <Navbar />
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ExperienceSection />
    <ProjectsSection />
    <CertificationsSection />
    <EducationSection />
    <TrainingSection />
    <ExtracurricularSection />
    <ResumeSection />
    <ContactSection />
    <Footer />
  </>
);

export default Index;
