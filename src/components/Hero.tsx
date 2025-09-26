import { Section } from './Section';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { RefreshCw } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryAction?: {
    label: string;
    onClick?: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick?: () => void;
  };
  className?: string;
}

export function Hero({
  title = 'Build Amazing Products',
  subtitle = 'Design System',
  description = 'Create beautiful, responsive web applications with our comprehensive design system. Built with React and Tailwind CSS for maximum flexibility and consistency.',
  primaryAction = { label: 'Get Started' },
  secondaryAction = { label: 'Learn More' },
  className = ''
}: HeroProps) {
  return (
    <Section className={`relative overflow-hidden ${className}`}>
      {/* Your existing background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
      
      <div className="relative max-w-6xl mx-auto">
        {/* Top introduction badge */}
        <motion.div 
          className="mb-8 md:mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="gradient-primary text-white border-0 px-6 py-3 text-sm md:text-base rounded-full">
            ✨ Hii I'm Mohd Tufail Ansari
          </Badge>
        </motion.div>

        {/* Main content layout */}
        <div className="text-center">
          {/* Large heading - exactly like the image */}
          <motion.div 
            className="mb-8 md:mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-4xl lg:text-6xl xl:text-[6rem] leading-[0.85] tracking-tight mb-4">
              <span className="bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent block">
                Web App
              </span>
              <span className="bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent block">
                Developer
              </span>
              <span className="stroke-text block">
                & Freelancer
              </span>
            </h1>
          </motion.div>

          {/* Centered profile image - exactly like the image */}
          <motion.div
            className="relative mb-8 md:mb-12 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
              {/* Profile image with exact styling from image */}
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden bg-card/80 backdrop-blur-glass border-4 border-border/50 shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1603575448878-868a20723f5d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjR8fGRldmVsb3BlcnxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Priyanshu - Web App Developer & Freelancer"
                  className="w-full h-full object-cover"
                />
              </div>
          </motion.div>

          {/* Location subtitle - exactly like the image */}
          <motion.p 
            className="mb-12 md:mb-16 text-xl md:text-2xl lg:text-3xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            based in Mumbai, India.
          </motion.p>

          {/* Action buttons - exactly like the image */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button 
              size="lg" 
              onClick={primaryAction.onClick}
              className="gradient-primary text-white border-0 glow-primary hover:scale-105 transition-all duration-300 px-10 py-7 text-lg md:text-xl rounded-full"
            >
              Contact Me
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={secondaryAction.onClick}
              className="border-primary/30 text-foreground bg-card/80 backdrop-blur-glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 px-10 py-7 text-lg md:text-xl rounded-full"
            >
              Discover my portfolio
            </Button>
          </motion.div>
        </div>

        {/* Your existing floating accent elements */}
        <motion.div
          className="absolute top-20 right-10 w-24 h-24 rounded-full bg-gradient-to-r from-accent-pink/20 to-accent-purple/20 blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute bottom-20 left-10 w-20 h-20 rounded-full bg-gradient-to-r from-accent-cyan/20 to-accent-blue/20 blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Additional decorative elements for depth */}
        <motion.div
          className="absolute top-1/4 left-16 w-16 h-16 rounded-full bg-gradient-to-r from-primary/30 to-accent-purple/30 blur-xl"
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-3/4 right-20 w-12 h-12 rounded-full bg-gradient-to-r from-accent-cyan/40 to-primary/40 blur-lg"
          animate={{
            x: [0, 25, 0],
            y: [0, -15, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-1/2 left-8 w-8 h-8 rounded-full bg-gradient-to-r from-accent-pink/50 to-accent-purple/50 blur-md"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </Section>
  );
}