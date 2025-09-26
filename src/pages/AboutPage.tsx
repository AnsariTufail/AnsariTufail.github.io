import { Section } from '../components/Section';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { motion } from 'motion/react';
import { Users, Target, Lightbulb, Heart, ArrowRight, Mail } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden theme-transition">
      {/* Hero Banner Section */}
      <Section className="relative overflow-hidden pt-20 md:pt-32">
        {/* Background gradient overlay - using your existing pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
        
        <div className="relative text-center max-w-4xl mx-auto">
          {/* Hero Badge */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="gradient-primary text-white border-0 px-6 py-3 text-sm md:text-base rounded-full">
              About Our Company
            </Badge>
          </motion.div>

          {/* Hero Title */}
          <motion.h1 
            className="mb-6 text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            About Us
          </motion.h1>

          {/* Hero Description */}
          <motion.p 
            className="mb-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            We're passionate about creating innovative digital solutions that empower businesses to thrive in the modern world.
          </motion.p>

          {/* Hero CTA */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button 
              size="lg" 
              className="gradient-primary text-white border-0 glow-primary hover:scale-105 transition-all duration-300 group"
            >
              Get In Touch
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-foreground bg-card/80 backdrop-blur-glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
            >
              Our Services
            </Button>
          </motion.div>

          {/* Floating accent elements */}
          <motion.div
            className="absolute -top-10 -right-10 w-20 h-20 rounded-full bg-gradient-to-r from-accent-pink/20 to-accent-purple/20 blur-xl"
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
            className="absolute -bottom-10 -left-10 w-16 h-16 rounded-full bg-gradient-to-r from-accent-cyan/20 to-accent-blue/20 blur-xl"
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
        </div>
      </Section>

      {/* Main Content Section - Image and Text */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent-purple/5 rounded-3xl" />
        
        <div className="relative">
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.h2 
              className="mb-4 text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Our Story
            </motion.h2>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Discover how we're transforming the digital landscape through innovation and collaboration.
            </motion.p>
          </div>

          {/* Image and Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            {/* Left side - Image */}
            <motion.div 
              className="relative order-2 lg:order-1"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-3xl overflow-hidden bg-card/80 backdrop-blur-glass border border-border/50 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent-purple/10" />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1579389248774-07907f421a6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NTYwOTEwMjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Our team collaborating"
                  className="w-full h-96 md:h-[500px] object-cover"
                />
              </div>
              
              {/* Floating decorative elements around image */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-accent-cyan/30 to-accent-blue/30 rounded-full blur-lg animate-pulse-glow" />
              <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-r from-accent-pink/40 to-accent-purple/40 rounded-full blur-md animate-drift" />
            </motion.div>

            {/* Right side - Content */}
            <motion.div 
              className="space-y-6 order-1 lg:order-2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl mb-6">
                Building the Future of Digital Experiences
              </h3>
              
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  Founded with a vision to bridge the gap between innovative technology and practical business solutions, we've been at the forefront of digital transformation for over a decade.
                </p>
                
                <p className="text-lg">
                  Our team of passionate developers, designers, and strategists work collaboratively to create web applications that not only look stunning but deliver exceptional user experiences and drive real business results.
                </p>
                
                <p className="text-lg">
                  We believe in the power of clean code, thoughtful design, and cutting-edge technology to solve complex challenges and create meaningful connections between brands and their audiences.
                </p>
              </div>

              <div className="pt-6">
                <Button 
                  className="gradient-secondary text-white border-0 hover:scale-105 transition-all duration-300 group"
                >
                  Learn More About Our Process
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Values Section */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-cyan/5 to-transparent rounded-3xl" />
        
        <div className="relative text-center mb-16">
          <motion.h2 
            className="mb-4 text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Values
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            The core principles that guide everything we do.
          </motion.p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {[
            {
              icon: Users,
              title: "Collaboration",
              description: "We believe in the power of working together to achieve extraordinary results.",
              gradient: "from-accent-blue/20 to-accent-cyan/20",
              iconColor: "text-accent-blue"
            },
            {
              icon: Target,
              title: "Excellence",
              description: "We strive for perfection in every project, delivering quality that exceeds expectations.",
              gradient: "from-primary/20 to-accent-purple/20",
              iconColor: "text-primary"
            },
            {
              icon: Lightbulb,
              title: "Innovation",
              description: "We embrace new technologies and creative solutions to solve complex challenges.",
              gradient: "from-accent-cyan/20 to-accent-blue/20",
              iconColor: "text-accent-cyan"
            },
            {
              icon: Heart,
              title: "Passion",
              description: "We love what we do and it shows in every line of code and pixel we create.",
              gradient: "from-accent-pink/20 to-accent-purple/20",
              iconColor: "text-accent-pink"
            }
          ].map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card/80 backdrop-blur-glass border-border/50 hover:border-primary/30 transition-all duration-300 group h-full">
                <CardHeader className="text-center">
                  <div className={`mb-4 inline-flex p-4 bg-gradient-to-br ${value.gradient} rounded-xl border border-border/20 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className={`h-8 w-8 ${value.iconColor}`} />
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors duration-300">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Call to Action Section */}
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
            Ready to Work Together?
          </h2>
          <p className="mb-8 text-lg md:text-xl text-muted-foreground leading-relaxed">
            Let's discuss your project and explore how we can help bring your vision to life with our expertise and passion for digital excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="gradient-primary text-white border-0 glow-primary hover:scale-105 transition-all duration-300 group"
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Us Today
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-foreground bg-card/80 backdrop-blur-glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
            >
              View Our Portfolio
            </Button>
          </div>
        </motion.div>
      </Section>
    </div>
  );
}