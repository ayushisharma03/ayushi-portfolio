import { ExternalLink, Github, Shield, Brain, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: "C-Sarathi",
      subtitle: "College Helpdesk Web Application",
      description: "Full-stack web application designed to provide secure access to college resources and support services. Built with modern security practices and RESTful API architecture.",
      features: [
        "Secure user authentication and authorization",
        "RESTful API design with Express.js",
        "Security headers implementation with Helmet.js", 
        "Real-time helpdesk ticket management",
        "Responsive UI for mobile and desktop"
      ],
      technologies: ["Node.js", "Express.js", "REST API", "Helmet.js", "GitHub", "Web Security"],
      icon: <Server className="w-8 h-8" />,
      gradient: "from-blue-500 to-cyan-500",
      demoLink: "#",
      codeLink: "#"
    },
    {
      title: "Bait-Blocker", 
      subtitle: "Spam Email & URL Detection System",
      description: "Machine learning-powered system for detecting spam emails and malicious URLs using advanced NLP techniques and feature extraction algorithms.",
      features: [
        "Advanced NLP preprocessing and tokenization",
        "Feature extraction using TF-IDF and n-grams", 
        "Multiple ML models with ensemble methods",
        "Real-time classification with high accuracy",
        "Comprehensive model evaluation metrics"
      ],
      technologies: ["Python", "Scikit-learn", "NLP", "Data Preprocessing", "Model Evaluation"],
      icon: <Brain className="w-8 h-8" />,
      gradient: "from-purple-500 to-pink-500",
      demoLink: "#",
      codeLink: "#"
    }
  ];

  const upcomingProjects = [
    {
      title: "SecureVault",
      description: "Personal password manager with end-to-end encryption",
      status: "In Development"
    },
    {
      title: "CyberGuard Dashboard", 
      description: "Real-time cybersecurity monitoring dashboard",
      status: "Planning"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Showcasing my expertise in cybersecurity, machine learning, and full-stack development 
            through real-world applications.
          </p>
        </div>

        {/* Main Projects */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`cyber-card group ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} lg:flex lg:gap-8 lg:items-center`}
            >
              <div className="lg:flex-1 space-y-6">
                {/* Project Header */}
                <div className="flex items-start gap-4">
                  <div className={`p-4 rounded-xl bg-gradient-to-r ${project.gradient} text-white flex-shrink-0`}>
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
                    <p className="text-primary font-medium">{project.subtitle}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features */}
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="skill-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <Button className="btn-cyber group">
                    <ExternalLink className="w-4 h-4 mr-2 group-hover:animate-float" />
                    Live Demo
                  </Button>
                  <Button variant="outline" className="btn-outline-cyber group">
                    <Github className="w-4 h-4 mr-2 group-hover:animate-float" />
                    View Code
                  </Button>
                </div>
              </div>

              {/* Project Visual */}
              <div className="lg:flex-1 mt-8 lg:mt-0">
                <div className={`relative rounded-xl p-8 bg-gradient-to-br ${project.gradient} text-white`}>
                  <div className="absolute inset-0 bg-black/20 rounded-xl"></div>
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-4">
                      {project.icon}
                      <span className="font-semibold">{project.title}</span>
                    </div>
                    <div className="space-y-2 text-sm opacity-90">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        <span>Security-First Architecture</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4" />
                        <span>Advanced ML Algorithms</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Server className="w-4 h-4" />
                        <span>Scalable Backend</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Projects */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-8">
            <span className="gradient-text">Upcoming Projects</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingProjects.map((project, index) => (
              <div key={index} className="cyber-card border-dashed border-2 border-primary/30">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-foreground">{project.title}</h4>
                  <span className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full">
                    {project.status}
                  </span>
                </div>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="cyber-card max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-3 text-foreground">Interested in Collaboration?</h3>
            <p className="text-muted-foreground mb-6">
              I'm always open to discussing new projects, creative ideas, or opportunities to contribute to your vision.
            </p>
            <Button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-cyber"
            >
              Let's Connect
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;