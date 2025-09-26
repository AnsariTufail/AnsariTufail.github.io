import React from 'react';
import { useState, useEffect } from 'react';
import { Section } from './Section';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles, Zap, Palette, Users, Globe } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1700619663145-34b53a04d940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBzZXR1cHxlbnwxfHx8fDE3NTU4MjkyNTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Modern Workspace",
    subtitle: "Productivity Redefined",
    description: "Create inspiring work environments with our clean, minimalist design principles that enhance focus and collaboration.",
    badge: "Workspace",
    icon: Zap
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1730206562928-0efd62560435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMHN0dWRpb3xlbnwxfHx8fDE3NTU3OTcwMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Creative Studio",
    subtitle: "Design Innovation Hub",
    description: "Transform your creative process with tools and environments designed for breakthrough thinking and artistic expression.",
    badge: "Creative",
    icon: Palette
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1568952433726-3896e3881c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbnxlbnwxfHx8fDE3NTU4MTgxNjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Technology Innovation",
    subtitle: "Future-Ready Solutions",
    description: "Leverage cutting-edge technology and innovative approaches to build products that shape tomorrow's digital landscape.",
    badge: "Innovation",
    icon: Sparkles
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1582005450386-52b25f82d9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NTU4NzI3NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Digital Collaboration",
    subtitle: "Connected Teams",
    description: "Enable seamless teamwork across any distance with collaborative tools that bring people together and amplify collective creativity.",
    badge: "Collaboration",
    icon: Users
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1551650992-ee4fd47df41f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU1ODcyNzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Interface Design",
    subtitle: "User-Centric Experiences",
    description: "Craft intuitive and beautiful interfaces that put users first, combining aesthetic appeal with functional excellence.",
    badge: "UX/UI",
    icon: Globe
  }
];

export function ModernSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        prevSlide();
      } else if (event.key === 'ArrowRight') {
        nextSlide();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 8000);

    return () => clearInterval(interval);
  }, [currentSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.9
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.9
    })
  };

  const currentSlideData = slides[currentSlide];
  const IconComponent = currentSlideData.icon;

  return (
    <Section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/5 via-transparent to-primary/5 rounded-3xl" />
      
      {/* Section Header */}
      <div className="relative text-center mb-12 md:mb-16">
        <motion.h2 
          className="mb-4 text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Showcase Gallery
        </motion.h2>
        <motion.p 
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Explore our curated collection of inspiring designs and innovative solutions that push creative boundaries.
        </motion.p>
      </div>

      {/* Slider Container */}
      <div className="relative max-w-6xl mx-auto">
        {/* Main Slider */}
        <div 
          className="relative h-[500px] md:h-[600px] lg:h-[500px] rounded-2xl overflow-hidden focus:outline-none"
          tabIndex={0}
          role="region"
          aria-label="Image slider"
          aria-live="polite"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 }
              }}
              className="absolute inset-0"
            >
              <Card className="h-full bg-card/80 backdrop-blur-glass border-border/50 overflow-hidden group">
                <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                  {/* Image Section */}
                  <div className="relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent-purple/20 z-10" />
                    <ImageWithFallback
                      src={currentSlideData.image}
                      alt={currentSlideData.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Floating Icon */}
                    <motion.div 
                      className="absolute top-6 left-6 p-3 bg-card/90 backdrop-blur-glass rounded-lg border border-border/50 z-20"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <IconComponent className="h-6 w-6 text-primary" />
                    </motion.div>
                  </div>
                  
                  {/* Content Section */}
                  <CardContent className="flex flex-col justify-center p-8 md:p-12 lg:p-16 pb-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <Badge className="gradient-primary text-white border-0 mb-4 inline-flex">
                        {currentSlideData.badge}
                      </Badge>
                      
                      <h3 className="mb-2 text-2xl md:text-3xl lg:text-4xl">
                        {currentSlideData.title}
                      </h3>
                      
                      <p className="text-lg md:text-xl text-primary mb-4">
                        {currentSlideData.subtitle}
                      </p>
                      
                      <p className="text-muted-foreground mb-8 leading-relaxed">
                        {currentSlideData.description}
                      </p>
                      
                      <Button className="gradient-primary text-white border-0 hover:scale-105 transition-all duration-300 group">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </motion.div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <Button
          variant="outline"
          size="icon"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-card/90 backdrop-blur-glass border-border/50 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 h-12 w-12"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-card/90 backdrop-blur-glass border-border/50 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 h-12 w-12"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-3 mt-8" role="tablist" aria-label="Slide navigation">
          {slides.map((slide, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              role="tab"
              aria-selected={index === currentSlide}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                index === currentSlide 
                  ? 'bg-primary scale-125' 
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="absolute bottom-6 left-6 z-30">
          <div className="bg-card/90 backdrop-blur-glass rounded-lg px-3 py-2 border border-border/50">
            <span className="text-sm text-muted-foreground">
              {currentSlide + 1} / {slides.length}
            </span>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-primary/10 to-accent-purple/10 rounded-full blur-xl animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-accent-cyan/10 to-accent-blue/10 rounded-full blur-xl animate-drift" />
    </Section>
  );
}