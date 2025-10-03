import { Download, Mail, Eye, Github, Linkedin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        {/* Text Content */}
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-accent font-medium text-lg">Hello, I'm</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
              <span className="gradient-text">Ayushi Sharma</span>
            </h1>
            <div className="text-2xl sm:text-3xl text-muted-foreground space-y-2">
              <div className="block">Computer Science Undergraduate</div>
              <div className="block text-primary">Cyber Security Enthusiast</div>
              <div className="block">Full-Stack Developer</div>
            </div>
          </div>

          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Motivated and detail-oriented Computer Science undergraduate specializing in 
            Cyber Security, adept at Java, Python, SQL, and DSA, with strong problem-solving 
            and collaborative skills.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('projects')}
              className="btn-cyber group"
            >
              <Eye className="w-4 h-4 mr-2 group-hover:animate-float" />
              View My Work
            </Button>
            
            <Button 
              variant="outline"
              className="btn-outline-cyber group"
            >
              <Download className="w-4 h-4 mr-2 group-hover:animate-float" />
              Download Resume
            </Button>
            
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="btn-outline-cyber group"
            >
              <Mail className="w-4 h-4 mr-2 group-hover:animate-float" />
              Contact Me
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center pt-4">
            <a 
              href="https://linkedin.com/in/ayushisharma" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com/ayushisharma" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="mailto:ayushi.sharma.cy21@gmail.com"
              className="p-3 rounded-full bg-secondary hover:bg-primary/20 hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="relative mt-12">
          <div className="flex justify-center space-x-8">
            <div className="w-20 h-20 bg-primary/10 rounded-full animate-float flex items-center justify-center">
              <div className="w-8 h-8 bg-primary/30 rounded-full"></div>
            </div>
            <div className="w-16 h-16 bg-accent/10 rounded-full animate-float flex items-center justify-center" style={{ animationDelay: '1s' }}>
              <div className="w-6 h-6 bg-accent/30 rounded-full"></div>
            </div>
            <div className="w-12 h-12 bg-primary-glow/10 rounded-full animate-float flex items-center justify-center" style={{ animationDelay: '2s' }}>
              <div className="w-4 h-4 bg-primary-glow/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full p-1">
          <div className="w-1 h-3 bg-primary rounded-full animate-bounce mx-auto"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;