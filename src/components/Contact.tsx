import { useState } from 'react';
import { Mail, Phone, Linkedin, Github, ExternalLink, Send, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple form validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      // EmailJS configuration
      const templateParams = {
        user_name: formData.name,
        user_email: formData.email,
        message: formData.message,
        to_name: 'Ayushi Sharma',
      };

      await emailjs.send(
        'service_20ytstn', // Service ID
        'template_6xbmbu5', // Template ID
        templateParams,
        'ueoOX-Qo9f9IZDdLh' // Public Key
      );

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });

      // Reset form
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact me directly.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91-8340206147",
      href: "tel:+918340206147"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email", 
      value: "ayushi.sharma.cy21@gmail.com",
      href: "mailto:ayushi.sharma.cy21@gmail.com"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Lucknow, India",
      href: "#"
    }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-5 h-5" />,
      href: "https://linkedin.com/in/ayushisharma",
      color: "hover:text-blue-400"
    },
    {
      name: "GitHub", 
      icon: <Github className="w-5 h-5" />,
      href: "https://github.com/ayushisharma",
      color: "hover:text-gray-400"
    },
    {
      name: "HackerRank",
      icon: <ExternalLink className="w-5 h-5" />,
      href: "https://hackerrank.com",
      color: "hover:text-green-400"
    },
    {
      name: "LeetCode",
      icon: <ExternalLink className="w-5 h-5" />,
      href: "https://leetcode.com", 
      color: "hover:text-orange-400"
    }
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to collaborate on exciting projects or discuss opportunities? 
            I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="cyber-card">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Contact Information</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-all duration-300 group"
                  >
                    <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:animate-float">
                      {info.icon}
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{info.label}</div>
                      <div className="text-foreground font-medium">{info.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="cyber-card">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Connect With Me</h3>
              
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-all duration-300 group ${social.color}`}
                  >
                    <div className="group-hover:animate-float">
                      {social.icon}
                    </div>
                    <span className="font-medium">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <div className="cyber-card">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Info</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Response Time:</span>
                  <span className="text-accent">24-48 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Availability:</span>
                  <span className="text-accent">Open for opportunities</span>
                </div>
                <div className="flex justify-between">
                  <span>Time Zone:</span>
                  <span className="text-accent">IST (GMT+5:30)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="cyber-card">
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Send Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="bg-secondary/50 border-border focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email address"
                  className="bg-secondary/50 border-border focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project or opportunity..."
                  rows={6}
                  className="bg-secondary/50 border-border focus:border-primary transition-colors resize-none"
                />
              </div>

              <Button type="submit" disabled={isLoading} className="btn-cyber w-full group">
                <Send className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : 'group-hover:animate-float'}`} />
                {isLoading ? 'Sending...' : 'Send Message'}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-border/50">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>I'll respond within 24-48 hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="cyber-card max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-3 text-foreground">Let's Build Something Amazing</h3>
            <p className="text-muted-foreground mb-6">
              Whether it's a cybersecurity solution, a full-stack application, or a machine learning project, 
              I'm excited to bring your ideas to life.
            </p>
            <div className="flex justify-center gap-4">
              <Button 
                onClick={() => window.open('mailto:ayushi.sharma.cy21@gmail.com', '_blank')}
                className="btn-cyber"
              >
                Email Me Directly
              </Button>
              <Button 
                onClick={() => window.open('https://linkedin.com/in/ayushisharma', '_blank')}
                variant="outline" 
                className="btn-outline-cyber"
              >
                Connect on LinkedIn
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;