import { useState } from 'react';
import { Section } from './Section';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import sai from "../assets/sai.png";
import ranoutof from "../assets/ranoutof.png"
import optifii from "../assets/optifii.png"
import wdi from "../assets/wdi.png"
import sbi from "../assets/sbi.png"
import bio from "../assets/bio.png"

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: string;
  status: 'Completed' | 'In Progress' | 'Coming Soon';
  links: {
    live?: string;
  };
}

export function ProjectShowcaseSlider() {
  const [currentProject, setCurrentProject] = useState(0);

  const projects: Project[] = [
      {
      id: 'wdipl',
      title: 'WDIPL',
      description: 'Architecting Digital Success for Startups & Enterprises',
      longDescription: 'WDI is a dynamic and forward-thinking company dedicated to transforming businesses through cutting-edge technology and exceptional service.We design and build secure, AI-powered apps and software tailored for scale, speed, and user engagement.',
      image: wdi,
      technologies: ['ReactJs','TailwindCSS', 'Framer-Motion', 'MYSQL'],
      category: 'Web Application',
      status: 'Completed',
      links: {
        live: 'https://www.wdipl.com/',
      }
    },
    {
      id: 'saiservice',
      title: 'Sai Service',
      description: 'The Sai Service Group is the largest selling Maruti Suzuki dealership in India and has a presence in Pune, Kolhapur, Mumbai, Goa, Telangana and Kerala.',
      longDescription: 'The Sai Service Group is the largest selling Maruti Suzuki dealership in India and has a presence in Pune, Kolhapur, Mumbai, Goa, Telangana and Kerala.',
      image: sai,
      technologies: ['HTML', 'JavaScript', 'Bootstrap', 'CSS', 'Laravel'],
      category: 'Web Application',
      status: 'Completed',
      links: {
        live: 'https://www.saiservice.com/',
      }
    },
    {
      id: 'ranoutof',
      title: 'RanOutOf',
      description: 'Create, manage, and share grocery shopping lists effortlessly and never run out of anything again.',
      longDescription: 'The RanOutOf Admin Dashboard is a powerful web-based platform designed to manage the RanOutOf mobile app, which helps users create, organize, and share grocery shopping lists effortlessly. The dashboard allows administrators to monitor user activity, manage grocery categories, track product usage trends, and ensure users never run out of essential items.',
      image: ranoutof,
      technologies: ['ReactJs','ChakraUI', 'Node.js', 'MongoDB'],
      category: 'Dashboard',
      status: 'Completed',
      links: {
        live: '#',
      }
    },
    {
      id: 'bioimage',
      title: 'Bioimage',
      description: 'Cross-platform mobile app with native performance and modern UI.',
      longDescription: 'BioImage is an AI-driven web application that allows users to upload medical scan images of lungs, tongue, and head X-rays.It then provides users with a health percentage score, indicating the overall health status based on the uploaded scans.',
      image: bio,
      technologies: ['ReactJs', 'ChakraUI', 'Python', 'Redux', 'RestAPI'],
      category: 'Full Stack',
      status: 'Completed',
      links: {
        live: 'https://lymposcan.com/login',
      }
    },
    {
      id: 'zingHr',
      title: 'ZingHr',
      description: 'Employee Self Service Portal for HR Management.',
      longDescription: 'ZingHr is designed to simplify employee business travel while offering incentives for efficiency. Employees can book hotels, flights, and other travel essentials directly through the platform, submit for approvals, and earn reward points for cost-effective and timely bookings.',
      image: 'https://www.zinghr.com/wp-content/uploads/zinghr-home-usp-pointers-1.png',
      technologies: ['Next.js', 'MaterialUI', 'Redux', 'RestAPI'],
      category: 'Dashboard',
      status: 'In Progress',
      links: {
        live: '#',
      }
    },
    {
      id: 'sbi',
      title: 'SBI Life Rinn-Raksha',
      description: 'Employee Self Service Portal for HR Management.',
      longDescription: 'SBI Life – Rinn-Raksha is a credit life insurance plan designed to protect borrowers and their families from the burden of loan repayment in the event of unforeseen circumstances like death, terminal illness, or disability of the insured.',
      image: sbi,
      technologies: ['Angular', 'Angular Material', 'ChakraUI', 'RestAPI'],
      category: 'Dashboard',
      status: 'In Progress',
      links: {
        live: '#',
      }
    },
    {
      id: 'optifii',
      title: 'Optifii',
      description: 'Optifii – Smarter Expense Management for Modern Businesses',
      longDescription: 'Optifii is an AI-powered expense management platform that helps businesses gain full control over spending while simplifying the employee experience. From instant reimbursements to transparent advance requests and real-time financial insights, Optifii ensures every rupee is optimized.',
      image: optifii,
      technologies: ['Next.js', 'Framer Motion', 'MaterialUI',],
      category: 'Dashboard',
      status: 'Completed',
      links: {
        live: '#',
      }
    }
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToProject = (index: number) => {
    setCurrentProject(index);
  };

  const currentProj = projects[currentProject];

  return (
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
            Featured Projects
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Explore my recent work showcasing modern web development techniques and user-centered design.
          </motion.p>
        </div>

        {/* Main Project Display */}
        <div className="relative max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <Card className="bg-card/80 backdrop-blur-glass border-border/50 overflow-hidden min-h-[500px] lg:min-h-[400px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 h-full">
                  {/* Project Image */}
                  <div className="relative h-[420px] lg:h-[420px]">
                    <ImageWithFallback
                      src={currentProj.image}
                      alt={currentProj.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className={`${
                        currentProj.status === 'Completed' 
                          ? 'gradient-secondary' 
                          : currentProj.status === 'In Progress'
                          ? 'gradient-warning'
                          : 'gradient-accent'
                      } text-white border-0`}>
                        {currentProj.status}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="outline" className="border-white/30 text-white bg-black/50 backdrop-blur-sm">
                        {currentProj.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center min-h-[300px] lg:min-h-0">
                    <CardHeader className="p-0 mb-6">
                      <CardTitle className="text-2xl lg:text-3xl mb-3">
                        {currentProj.title}
                      </CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        {currentProj.longDescription}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="p-0">
                      {/* Technologies */}
                      <div className="mb-6">
                        <h4 className="text-sm text-muted-foreground mb-3">Built with:</h4>
                        <div className="flex flex-wrap gap-2">
                          {currentProj.technologies.map((tech) => (
                            <Badge key={tech} variant="outline" className="border-primary/30 text-primary">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        {currentProj.links.live && (
                          <Button 
                            className="gradient-primary text-white border-0 hover:scale-105 transition-all duration-300 flex-1"
                             onClick={() => window.open(currentProj.links.live, "_blank")}

                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View Project
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-6 lg:-left-12">
            <Button
              variant="outline"
              size="icon"
              onClick={prevProject}
              className="w-12 h-12 rounded-full bg-card/90 backdrop-blur-glass border-border/50 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 group"
            >
              <ChevronLeft className="h-5 w-5 group-hover:text-primary transition-colors" />
            </Button>
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 -right-6 lg:-right-12">
            <Button
              variant="outline"
              size="icon"
              onClick={nextProject}
              className="w-12 h-12 rounded-full bg-card/90 backdrop-blur-glass border-border/50 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 group"
            >
              <ChevronRight className="h-5 w-5 group-hover:text-primary transition-colors" />
            </Button>
          </div>
        </div>

        {/* Project Indicators */}
        <div className="flex justify-center mt-8 gap-2">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => goToProject(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentProject 
                  ? 'bg-gradient-to-r from-primary to-accent-purple scale-125' 
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>

        {/* Project Counter */}
        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-sm text-muted-foreground">
            Project {currentProject + 1} of {projects.length}
          </p>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-4 text-2xl text-foreground">
            Interested in working together?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Let's discuss your next project and bring your ideas to life with modern web technologies.
          </p>
          <Button 
            className="gradient-accent text-white border-0 hover:scale-105 transition-all duration-300"
          >
            Get In Touch
          </Button>
        </motion.div>
      </div>
    </Section>
  );
}