import { GraduationCap, BookOpen, Award } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: "B.Tech, Computer Science Engineering (Cyber Security)",
      institution: "Pranveer Singh Institute of Technology, AKTU Lucknow",
      duration: "2022 – 2026",
      grade: "75.04%",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      degree: "Intermediate (12th)",
      institution: "Shri Ram Public School, CBSE",
      duration: "2021 – 2022",
      grade: "68.2%",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      degree: "High School (10th)",
      institution: "Shri Ram Public School, CBSE", 
      duration: "2019 – 2020",
      grade: "86.3%",
      icon: <Award className="w-6 h-6" />
    }
  ];

  const coursework = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming", 
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Cyber Security Fundamentals"
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Passionate about cybersecurity and full-stack development, I combine technical expertise 
            with creative problem-solving to build secure, efficient solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Personal Story */}
          <div className="space-y-6">
            <div className="cyber-card">
              <h3 className="text-2xl font-semibold mb-4 text-primary">My Journey</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  As a Computer Science undergraduate specializing in Cyber Security, I'm driven by 
                  the fascinating intersection of technology and security. My journey began with a 
                  curiosity about how systems work and evolved into a passion for protecting them.
                </p>
                <p>
                  I believe in the power of collaboration and continuous learning. Whether it's 
                  solving complex algorithmic problems, building full-stack applications, or 
                  analyzing security vulnerabilities, I approach each challenge with determination 
                  and creativity.
                </p>
                <p>
                  Beyond technical skills, I'm fascinated by behavioral psychology and how it 
                  applies to cybersecurity. Understanding human factors in security breaches is 
                  just as important as understanding the technical aspects.
                </p>
              </div>
            </div>

            {/* Interests */}
            <div className="cyber-card">
              <h3 className="text-xl font-semibold mb-4 text-primary">Interests</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Technical</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Cybersecurity challenges</li>
                    <li>• ML for security</li>
                    <li>• Competitive coding</li>
                    <li>• Hackathons</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">Personal</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Behavioral psychology</li>
                    <li>• Logic puzzles</li>
                    <li>• Strategy games</li>
                    <li>• Traveling</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Education & Coursework */}
          <div className="space-y-6">
            {/* Education */}
            <div className="cyber-card">
              <h3 className="text-2xl font-semibold mb-6 text-primary">Education</h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg text-primary">
                      {edu.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                      <p className="text-muted-foreground text-sm mb-1">{edu.institution}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">{edu.duration}</span>
                        <span className="text-sm font-medium text-accent">{edu.grade}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant Coursework */}
            <div className="cyber-card">
              <h3 className="text-xl font-semibold mb-4 text-primary">Relevant Coursework</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {coursework.map((course, index) => (
                  <div key={index} className="skill-pill text-center">
                    {course}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;