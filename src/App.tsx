import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveFeatures } from './components/InteractiveFeatures';
import { ProjectShowcaseSlider } from './components/ProjectShowcaseSlider';
import { ThemeShowcase } from './components/ThemeShowcase';
import { Section } from './components/Section';
import { Footer } from './components/Footer';
import { BackgroundDecorations } from './components/BackgroundDecorations';
import { Button } from './components/ui/button';
import { motion } from 'motion/react';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <BackgroundDecorations />
      <Hero 
        title="Frontend Developer"
        subtitle="Building Modern Web Experiences"
        description="Passionate about creating responsive, user-friendly web applications with cutting-edge technologies. Specializing in React, TypeScript, and modern frontend development."
        primaryAction={{
          label: "Contact me",
          onClick: () => navigate('/contact')
        }}
        secondaryAction={{
          label: "Discover my portfolio",
          onClick: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />
      <InteractiveFeatures />
      <div id="projects">
        <ProjectShowcaseSlider />
      </div>
      <ThemeShowcase />
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent rounded-3xl" />
        <motion.div 
          className="relative text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-6 text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent">
            Let's Build Something Amazing
          </h2>
          <p className="mb-8 text-lg md:text-xl text-muted-foreground">
            Ready to bring your next project to life? I'm passionate about creating exceptional web experiences that users love and businesses grow with.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="gradient-primary text-white border-0 glow-primary hover:scale-105 transition-all duration-300"
              onClick={() => navigate('/contact')}
            >
              Get In Touch
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-foreground bg-card/80 backdrop-blur-glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
              onClick={() => navigate('/services')}
            >
              View Services
            </Button>
          </div>
        </motion.div>
      </Section>
      <Footer />
    </>
  );
}

function AppContent() {
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <Navbar items={navItems} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<><BackgroundDecorations /><AboutPage /><Footer /></>} />
        <Route path="/services" element={<><BackgroundDecorations /><ServicesPage /><Footer /></>} />
        <Route path="/contact" element={<><BackgroundDecorations /><ContactPage /><Footer /></>} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" defaultColorScheme="blue">
      <AppContent />
    </ThemeProvider>
  );
}
