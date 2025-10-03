import { Code, Database, Wrench, Brain, Users, Lightbulb } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-6 h-6" />,
      skills: ["Java", "Python", "C", "JavaScript", "HTML", "CSS", "Node.js"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Databases & Tools", 
      icon: <Database className="w-6 h-6" />,
      skills: ["MySQL", "DBMS", "GitHub", "REST APIs", "Version Control"],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Frameworks & Libraries",
      icon: <Wrench className="w-6 h-6" />,
      skills: ["Express.js", "React", "Next.js", "Nest.js", "Tailwind CSS", "React Native"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Machine Learning",
      icon: <Brain className="w-6 h-6" />,
      skills: ["Scikit-learn", "NLP", "Data Preprocessing", "Model Evaluation"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Software Engineering",
      icon: <Code className="w-6 h-6" />,
      skills: ["OOPs", "DSA", "SDLC", "Testing", "System Design", "Web Security"],
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "Soft Skills",
      icon: <Users className="w-6 h-6" />,
      skills: ["Problem-Solving", "Teamwork", "Communication", "Adaptability", "Creativity"],
      color: "from-teal-500 to-cyan-500"
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-background/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit spanning programming, cybersecurity, machine learning, 
            and full-stack development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="cyber-card group hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="skill-pill transform hover:scale-105 transition-all duration-200"
                    style={{ animationDelay: `${(index * 0.1) + (skillIndex * 0.05)}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Skill Count */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Skills</span>
                  <span className="font-medium text-primary">{category.skills.length}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="text-center cyber-card">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-muted-foreground">Programming Languages & Frameworks</div>
          </div>
          <div className="text-center cyber-card">
            <div className="text-3xl font-bold text-accent mb-2">8+</div>
            <div className="text-muted-foreground">Certifications Completed</div>
          </div>
          <div className="text-center cyber-card">
            <div className="text-3xl font-bold text-primary-glow mb-2">200+</div>
            <div className="text-muted-foreground">Problems Solved</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="cyber-card inline-block">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Lightbulb className="w-5 h-5 text-accent" />
              <span>Always learning new technologies and improving existing skills</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;