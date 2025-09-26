import { Section } from '../components/Section';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { motion } from 'motion/react';
import { 
  Code2, 
  Database, 
  Layers, 
  Settings, 
  Smartphone, 
  Globe, 
  ArrowRight, 
  Mail, 
  Star,
  CheckCircle,
  Zap,
  Shield,
  Clock
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ServicesPage() {
  const services = [
    {
      icon: Code2,
      title: "Frontend Development",
      description: "Creating stunning, responsive user interfaces with React, TypeScript, and modern CSS frameworks.",
      features: ["React & Next.js", "TypeScript", "Tailwind CSS", "Motion & Animations"],
      gradient: "from-accent-blue/20 to-accent-cyan/20",
      iconColor: "text-accent-blue"
    },
    {
      icon: Database,
      title: "Backend Development",
      description: "Building robust server-side applications and APIs with Node.js, Python, and cloud services.",
      features: ["Node.js & Express", "Python & Django", "Database Design", "API Development"],
      gradient: "from-primary/20 to-accent-purple/20",
      iconColor: "text-primary"
    },
    {
      icon: Layers,
      title: "Full Stack Development",
      description: "End-to-end web application development from database to user interface.",
      features: ["Complete Web Apps", "Database Integration", "Authentication", "Payment Systems"],
      gradient: "from-accent-cyan/20 to-accent-blue/20",
      iconColor: "text-accent-cyan"
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Cross-platform mobile applications using React Native and progressive web technologies.",
      features: ["React Native", "PWA Development", "Cross-Platform", "App Store Deploy"],
      gradient: "from-accent-pink/20 to-accent-purple/20",
      iconColor: "text-accent-pink"
    },
    {
      icon: Globe,
      title: "Web Design & UX",
      description: "User-centered design creating intuitive and visually appealing digital experiences.",
      features: ["UI/UX Design", "Wireframing", "Prototyping", "User Research"],
      gradient: "from-accent-purple/20 to-primary/20",
      iconColor: "text-accent-purple"
    },
    {
      icon: Settings,
      title: "Maintenance & Support",
      description: "Ongoing website maintenance, updates, and technical support to keep your site running smoothly.",
      features: ["Regular Updates", "Bug Fixes", "Performance Optimization", "24/7 Support"],
      gradient: "from-accent-blue/20 to-accent-cyan/20",
      iconColor: "text-accent-blue"
    }
  ];

  const portfolioProjects = [
    {
      title: "E-Commerce Platform",
      description: "Modern online store with payment integration and admin dashboard",
      image: "https://images.unsplash.com/photo-1642132652860-471b4228023e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1NjA5OTYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["React", "Node.js", "Stripe", "MongoDB"],
      category: "Full Stack"
    },
    {
      title: "Web Application Dashboard",
      description: "Analytics dashboard with real-time data visualization",
      image: "https://images.unsplash.com/photo-1641567535859-c58187ac4954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBhcHBsaWNhdGlvbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTYwOTgyNDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["TypeScript", "Charts", "Real-time", "API"],
      category: "Frontend"
    },
    {
      title: "Mobile App Interface",
      description: "Cross-platform mobile app with native performance",
      image: "https://images.unsplash.com/photo-1707836916010-3c4ad261936c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBzY3JlZW58ZW58MXx8fHwxNzU2MDUwMTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["React Native", "iOS", "Android", "Firebase"],
      category: "Mobile"
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick turnaround times without compromising quality"
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Built with security best practices and reliable hosting"
    },
    {
      icon: Clock,
      title: "Ongoing Support",
      description: "Continued maintenance and support after launch"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden theme-transition">
      {/* Hero Section */}
      <Section className="relative overflow-hidden pt-20 md:pt-32">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
        
        <div className="relative text-center max-w-5xl mx-auto">
          {/* Hero Badge */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="gradient-primary text-white border-0 px-6 py-3 text-sm md:text-base rounded-full">
              Professional Web Development
            </Badge>
          </motion.div>

          {/* Hero Title */}
          <motion.h1 
            className="mb-6 text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Web Development Services
          </motion.h1>

          {/* Hero Tagline */}
          <motion.p 
            className="mb-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Transform your ideas into powerful digital solutions with modern web technologies. 
            From stunning frontends to robust backends, I deliver complete web applications that drive results.
          </motion.p>

          {/* Hero CTA */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button 
              size="lg" 
              className="gradient-primary text-white border-0 glow-primary hover:scale-105 transition-all duration-300 group"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-foreground bg-card/80 backdrop-blur-glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
            >
              View Portfolio
            </Button>
          </motion.div>

          {/* Benefits Row */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className="flex items-center gap-3 justify-center md:justify-start">
                <div className="p-2 bg-gradient-to-br from-primary/20 to-accent-purple/20 rounded-lg border border-primary/20">
                  <benefit.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-medium text-foreground">{benefit.title}</h4>
                  <p className="text-xs text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Floating decorative elements */}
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

      {/* Services Section */}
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
              My Services
            </motion.h2>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Comprehensive web development solutions tailored to your business needs.
            </motion.p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-card/80 backdrop-blur-glass border-border/50 hover:border-primary/30 transition-all duration-300 group h-full">
                  <CardHeader>
                    <div className={`mb-4 inline-flex p-4 bg-gradient-to-br ${service.gradient} rounded-xl border border-border/20 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className={`h-8 w-8 ${service.iconColor}`} />
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Portfolio Preview Section */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-cyan/5 to-transparent rounded-3xl" />
        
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
              Recent Projects
            </motion.h2>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Take a look at some of my recent work and successful project implementations.
            </motion.p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {portfolioProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-card/80 backdrop-blur-glass border-border/50 hover:border-primary/30 transition-all duration-300 group overflow-hidden h-full">
                  <div className="relative">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="gradient-secondary text-white border-0">
                        {project.category}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="border-primary/20 text-primary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Portfolio CTA */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Button 
              className="gradient-secondary text-white border-0 hover:scale-105 transition-all duration-300 group"
            >
              View Full Portfolio
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* Process Section */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/5 via-transparent to-primary/5 rounded-3xl" />
        
        <div className="relative text-center">
          <motion.h2 
            className="mb-4 text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            My Development Process
          </motion.h2>
          <motion.p 
            className="mb-12 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A streamlined approach that ensures quality results and client satisfaction.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8">
            {[
              { step: "01", title: "Discovery", description: "Understanding your needs and project requirements" },
              { step: "02", title: "Planning", description: "Creating detailed project roadmap and timelines" },
              { step: "03", title: "Development", description: "Building your solution with regular updates" },
              { step: "04", title: "Launch", description: "Testing, deployment, and ongoing support" }
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/20 to-accent-purple/20 rounded-full border border-primary/20">
                  <span className="text-xl font-medium bg-gradient-to-r from-primary to-accent-purple bg-clip-text text-transparent">
                    {phase.step}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-medium text-foreground">{phase.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Call to Action Section */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent-purple/10 to-accent-cyan/10 rounded-3xl" />
        
        <motion.div 
          className="relative text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="mb-6">
            <Badge className="gradient-accent text-white border-0 px-6 py-3 text-base rounded-full">
              Ready to Start?
            </Badge>
          </div>
          
          <h2 className="mb-6 text-3xl md:text-4xl lg:text-6xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent leading-tight">
            Let's Build Something Amazing Together
          </h2>
          
          <p className="mb-8 text-lg md:text-xl text-muted-foreground leading-relaxed">
            Ready to transform your ideas into powerful web applications? 
            Contact me today for a free consultation and project quote.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              className="gradient-primary text-white border-0 glow-primary hover:scale-105 transition-all duration-300 group"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get Free Consultation
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-foreground bg-card/80 backdrop-blur-glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
            >
              Schedule a Call
            </Button>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-accent-cyan" />
              <span>5+ years experience</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              <span>50+ projects completed</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent-purple" />
              <span>24-48h response time</span>
            </div>
          </div>
        </motion.div>

        {/* Enhanced floating elements */}
        <motion.div
          className="absolute -top-8 -left-8 w-24 h-24 rounded-full bg-gradient-to-r from-accent-cyan/20 to-accent-blue/20 blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute -bottom-8 -right-8 w-20 h-20 rounded-full bg-gradient-to-r from-accent-pink/30 to-accent-purple/30 blur-lg"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.8, 0.4],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </Section>
    </div>
  );
}