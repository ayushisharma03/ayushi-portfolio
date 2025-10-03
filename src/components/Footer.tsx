import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 bg-background/80 backdrop-blur-md border-t border-border">
      <div className="max-w-6xl mx-auto">
        {/* Scroll to Top Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={scrollToTop}
            className="p-3 bg-primary/20 hover:bg-primary/30 rounded-full text-primary hover:text-primary-glow transition-all duration-300 hover:scale-110 group"
          >
            <ArrowUp className="w-5 h-5 group-hover:animate-float" />
          </button>
        </div>

        {/* Main Footer Content */}
        <div className="text-center space-y-6">
          {/* Logo/Name */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-2">Ayushi Sharma</h3>
            <p className="text-muted-foreground">
              Computer Science • Cyber Security • Full-Stack Development
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Skills
            </button>
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Projects
            </button>
            <button 
              onClick={() => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Achievements
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Contact
            </button>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

          {/* Copyright and Attribution */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <span>© {currentYear} Ayushi Sharma. Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>and lots of ☕</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span>Built with React & Tailwind CSS</span>
            </div>
          </div>

          {/* Inspirational Quote */}
          <div className="pt-4">
            <p className="text-xs text-muted-foreground/80 italic max-w-md mx-auto">
              "The best way to predict the future is to create it. Securing digital worlds, one line of code at a time."
            </p>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-4 left-4 w-2 h-2 bg-primary/20 rounded-full animate-pulse"></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-accent/30 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-6 left-1/3 w-1.5 h-1.5 bg-primary-glow/20 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-8 right-1/4 w-1 h-1 bg-accent/25 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;