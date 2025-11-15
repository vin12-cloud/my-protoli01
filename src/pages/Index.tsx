import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Mail, Github, Linkedin, Star, Briefcase, Award, GraduationCap } from "lucide-react";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  const skills = [
    "React", "TypeScript", "JavaScript", "Node.js", "Python",
    "HTML/CSS", "Tailwind CSS", "Git", "REST APIs", "SQL"
  ];

  const achievements = [
    { icon: Briefcase, text: "2 Job Offers Received", color: "text-accent" },
    { icon: Star, text: "5-Star Client Satisfaction", color: "text-primary-glow" },
    { icon: Award, text: "3 Years Experience", color: "text-primary" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-card/80 backdrop-blur-lg border-b border-border z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              OJ
            </h2>
            <div className="hidden md:flex gap-6">
              {["Home", "About", "Skills", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveSection(item.toLowerCase())}
                  className={`transition-colors hover:text-primary ${
                    activeSection === item.toLowerCase() ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <Badge className="bg-primary/20 text-primary border-primary/30">
                <GraduationCap className="w-4 h-4 mr-2" />
                High School Final Year
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Ominyi <span className="bg-gradient-primary bg-clip-text text-transparent">Joshua</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Software Developer | 3 Years Experience
              </p>
              <p className="text-lg text-foreground/80">
                Passionate about creating elegant solutions to complex problems. 
                Specialized in full-stack development with a keen eye for user experience.
              </p>
              <div className="flex gap-4 pt-4">
                <Button 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                  onClick={() => window.location.href = 'mailto:vincentominyi26@gmail.com'}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Me
                </Button>
                <Button 
                  variant="outline" 
                  className="border-border hover:bg-secondary"
                  onClick={() => window.location.href = 'tel:0916832645'}
                >
                  <Code2 className="w-4 h-4 mr-2" />
                  Call Me
                </Button>
              </div>
              <div className="flex gap-4 pt-2">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
                   className="text-muted-foreground hover:text-primary transition-colors">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                   className="text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
              <div className="text-sm text-muted-foreground pt-2">
                <p>📧 vincentominyi26@gmail.com</p>
                <p>📱 0916832645</p>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full"></div>
              <div className="relative aspect-square rounded-2xl bg-gradient-primary p-1">
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                  <Code2 className="w-32 h-32 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 px-6 bg-gradient-secondary">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, idx) => (
              <Card key={idx} className="p-6 bg-card border-border hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg bg-primary/10 ${achievement.color}`}>
                    <achievement.icon className="w-6 h-6" />
                  </div>
                  <p className="font-semibold text-foreground">{achievement.text}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Technical <span className="bg-gradient-primary bg-clip-text text-transparent">Skills</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Technologies I work with to bring ideas to life
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, idx) => (
              <Badge
                key={idx}
                variant="outline"
                className="px-6 py-3 text-base border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors cursor-default"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gradient-secondary">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8 md:p-12 bg-card border-border">
            <h2 className="text-3xl font-bold mb-6">
              About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="space-y-4 text-foreground/90 text-lg leading-relaxed">
              <p>
                I'm a dedicated software developer currently in my final year of high school, 
                with three years of hands-on experience building web applications and solving 
                real-world problems through code.
              </p>
              <p>
                My path of growth began with kode10x, where I honed my skills and discovered 
                my passion for creating impactful digital solutions. This journey has been 
                marked by continuous learning and growth, leading me to receive two job offers—a 
                testament to my commitment to excellence and ability to deliver high-quality solutions.
              </p>
              <p>
                With a 5-star client satisfaction rating, I pride myself on not just writing 
                code, but creating experiences that users love. I believe in clean code, 
                intuitive design, and the power of technology to make a positive impact.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">
            Let's <span className="bg-gradient-primary bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              onClick={() => window.location.href = 'mailto:vincentominyi26@gmail.com'}
            >
              <Mail className="w-5 h-5 mr-2" />
              Email Me
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-border hover:bg-secondary"
              onClick={() => window.location.href = 'tel:0916832645'}
            >
              Call: 0916832645
            </Button>
          </div>
          <p className="text-muted-foreground">
            Or reach me at: vincentominyi26@gmail.com
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto max-w-6xl text-center text-muted-foreground">
          <p>© 2024 Ominyi Joshua. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
