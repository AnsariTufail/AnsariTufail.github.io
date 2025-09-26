import { Section } from './Section';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
// import exampleImage from 'figma:asset/2eaa2a168fdc1ce35d93cda66d4b5995144ac835.png';

const exampleImage = 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&auto=format&fit=crop&q=80';

export function About() {
  return (
    <Section className="relative overflow-hidden min-h-screen flex items-center">

      <div className="relative w-full max-w-7xl mx-auto">
        {/* About me badge */}
        <motion.div 
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="gradient-primary text-white border-0 px-6 py-3 text-base md:text-lg rounded-full">
            About me
          </Badge>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Content */}
          <motion.div 
            className="space-y-6 md:space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Greeting */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4">
                <span className="bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent">
                  Hi
                </span>
              </h1>
              <h2 className="text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed">
                I am Priyanshu from Mumbai, India. I love web application development and specialized in React, Frontend Development, and I am looking to start a freelance business. I am excited to share my portfolio with the tech community.
              </h2>
            </div>

            {/* Contact section */}
            <motion.div 
              className="space-y-6 pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h3 className="text-2xl md:text-3xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent">
                Contact
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* Email */}
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="p-2 bg-card/80 backdrop-blur-glass rounded-lg border border-border/50 group-hover:border-primary/50 transition-all duration-300">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    priyanshu2020@gmail.com
                  </span>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="p-2 bg-card/80 backdrop-blur-glass rounded-lg border border-border/50 group-hover:border-primary/50 transition-all duration-300">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    919-181-247
                  </span>
                </div>

                {/* GitHub */}
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="p-2 bg-card/80 backdrop-blur-glass rounded-lg border border-border/50 group-hover:border-primary/50 transition-all duration-300">
                    <Github className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    priyanshu.web.01@github.com
                  </span>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="p-2 bg-card/80 backdrop-blur-glass rounded-lg border border-border/50 group-hover:border-primary/50 transition-all duration-300">
                    <Linkedin className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    linkedin.com/in/priyanshu.tech
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Profile image */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 to-accent-blue/30 rounded-full blur-3xl scale-110" />
              
              {/* Profile image container */}
              <div className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-accent-cyan/30 shadow-2xl">
                  <ImageWithFallback
                    src={exampleImage}
                    alt="Priyanshu - Web App Developer"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Additional glow rings */}
                <div className="absolute inset-0 rounded-full border-2 border-accent-cyan/20 animate-pulse-glow" />
                <div className="absolute inset-4 rounded-full border border-accent-blue/20 animate-pulse-glow" style={{ animationDelay: '1s' }} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating decorative elements */}
        <motion.div
          className="absolute top-20 right-20 w-16 h-16 rounded-full bg-gradient-to-r from-accent-cyan/20 to-accent-blue/20 blur-xl"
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
          className="absolute bottom-20 left-20 w-12 h-12 rounded-full bg-gradient-to-r from-primary/30 to-accent-purple/30 blur-lg"
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-1/2 left-10 w-8 h-8 rounded-full bg-gradient-to-r from-accent-pink/40 to-accent-purple/40 blur-md"
          animate={{
            x: [0, 15, 0],
            opacity: [0.3, 0.6, 0.3],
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