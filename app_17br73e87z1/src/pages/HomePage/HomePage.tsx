import { Toaster } from '@/components/ui/sonner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import ContactSection from './sections/ContactSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-center" richColors closeButton />
      <Header />
      <main>
        <HeroSection />
        <div style={{ contentVisibility: 'auto', containIntrinsicSize: '100vh' }}>
          <AboutSection />
        </div>
        <div style={{ contentVisibility: 'auto', containIntrinsicSize: '100vh' }}>
          <ProjectsSection />
        </div>
        <div style={{ contentVisibility: 'auto', containIntrinsicSize: '80vh' }}>
          <SkillsSection />
        </div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
