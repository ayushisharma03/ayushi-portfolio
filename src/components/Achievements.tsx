import { Trophy, Star, Award, Target, Code, Zap } from 'lucide-react';

const Achievements = () => {
  const platforms = [
    {
      name: "HackerRank",
      achievements: ["4-Star in C Programming", "4-Star in Python", "100+ Problems Solved"],
      icon: <Code className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      link: "https://hackerrank.com"
    },
    {
      name: "LeetCode", 
      achievements: ["100+ DSA Problems Solved", "Consistent Problem Solver", "Algorithm Expert"],
      icon: <Target className="w-6 h-6" />,
      color: "from-orange-500 to-red-500",
      link: "https://leetcode.com"
    },
    {
      name: "Salesforce Trailhead",
      achievements: ["Multiple Badges Earned", "Agentblazer Champion Certificate", "Platform Specialist"],
      icon: <Zap className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500", 
      link: "https://trailhead.salesforce.com"
    },
    {
      name: "Infosys Springboard",
      achievements: ["8+ Certifications Completed", "Programming Expert", "Continuous Learner"],
      icon: <Award className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      link: "https://infyspringboard.onwingspan.com"
    }
  ];

  const certifications = [
    {
      title: "Programming Fundamentals with Python",
      issuer: "Infosys Springboard",
      date: "2024",
      category: "Programming"
    },
    {
      title: "Introduction to Cybersecurity", 
      issuer: "Cisco",
      date: "2024",
      category: "Security"
    },
    {
      title: "Agentblazer Champion Certificate",
      issuer: "Salesforce",
      date: "2024", 
      category: "Platform"
    },
    {
      title: "Advanced Java Programming",
      issuer: "Infosys Springboard",
      date: "2024",
      category: "Programming"
    },
    {
      title: "Database Management Systems",
      issuer: "Infosys Springboard", 
      date: "2023",
      category: "Database"
    },
    {
      title: "Web Development Fundamentals",
      issuer: "Infosys Springboard",
      date: "2023",
      category: "Web Dev"
    }
  ];

  const stats = [
    { label: "Problems Solved", value: "200+", icon: <Code className="w-5 h-5" /> },
    { label: "Certifications", value: "8+", icon: <Award className="w-5 h-5" /> },
    { label: "Platforms", value: "4", icon: <Star className="w-5 h-5" /> },
    { label: "Skills Mastered", value: "25+", icon: <Trophy className="w-5 h-5" /> }
  ];

  return (
    <section id="achievements" className="py-20 px-4 bg-background/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Achievements & <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Recognition of my dedication to continuous learning and technical excellence across multiple platforms.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="cyber-card text-center group hover:scale-105 transition-all duration-300">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:animate-float">
                  {stat.icon}
                </div>
              </div>
              <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Platform Achievements */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {platforms.map((platform, index) => (
            <div 
              key={index} 
              className="cyber-card group hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-4 rounded-xl bg-gradient-to-r ${platform.color} text-white`}>
                  {platform.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{platform.name}</h3>
                  <a 
                    href={platform.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:text-accent transition-colors"
                  >
                    View Profile →
                  </a>
                </div>
              </div>
              
              <div className="space-y-3">
                {platform.achievements.map((achievement, achievementIndex) => (
                  <div key={achievementIndex} className="flex items-center gap-3">
                    <Trophy className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-muted-foreground">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Grid */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8">
            <span className="gradient-text">Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className="cyber-card group hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Award className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                    {cert.category}
                  </span>
                </div>
                
                <h4 className="font-semibold text-foreground mb-2 leading-tight">
                  {cert.title}
                </h4>
                
                <div className="space-y-1 text-sm">
                  <p className="text-muted-foreground">{cert.issuer}</p>
                  <p className="text-accent font-medium">{cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recognition Section */}
        <div className="mt-16 text-center">
          <div className="cyber-card max-w-3xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-gradient-to-r from-primary to-accent rounded-full text-white">
                <Star className="w-8 h-8" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Commitment to Excellence</h3>
            <p className="text-muted-foreground">
              These achievements reflect my dedication to continuous learning, problem-solving, and 
              staying current with industry standards. I believe in learning by doing and constantly 
              challenging myself with new technologies and complex problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;