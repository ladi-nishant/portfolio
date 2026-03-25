import React, { useState, useEffect } from 'react';
import { ChevronRight, ExternalLink, Award, Briefcase, Code, Mail, Github, Linkedin, Instagram, Terminal, Cpu, Database, GraduationCap } from 'lucide-react';
import Navigation from './Components/Navigation/Navigation';
import AwardItem from './Components/AwardItem/AwardItem';
import ProjectCard from './Components/ProjectCard/ProjectCard';
import ProjectListItem from './Components/ProjectCard/ProjectListItem';
import ExperienceItem from './Components/AwardItem/ExperienceItem';
import Section from './Components/ProjectCard/Section';
// Animated Code Rain Component with green theme
const CodeRain = () => {
  const [drops, setDrops] = useState([]);

  const codeSnippets = [
    'const', 'function', 'return', 'async', 'await', 'import', 'export', 'class', 'extends',
    'if', 'else', 'for', 'while', 'map', 'filter', 'reduce', 'useState', 'useEffect',
    '{}', '[]', '()', '=>', '&&', '||', '===', '!==', 'true', 'false', 'null', 'undefined',
    'React', 'Node', 'MongoDB', 'Express', 'API', 'JSON', 'HTTP', 'CSS', 'HTML', 'JS'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setDrops(prev => {
        const newDrops = [...prev];
        // Add new drop occasionally
        if (Math.random() < 0.08) {
          newDrops.push({
            id: Math.random(),
            x: Math.random() * 100,
            y: -10,
            speed: 0.5 + Math.random() * 1,
            text: codeSnippets[Math.floor(Math.random() * codeSnippets.length)],
            opacity: 0.2 + Math.random() * 0.3
          });
        }
        // Update existing drops
        return newDrops
          .map(drop => ({ ...drop, y: drop.y + drop.speed }))
          .filter(drop => drop.y < 110); // Remove drops that fall off screen
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {drops.map(drop => (
        <div
          key={drop.id}
          className="absolute text-green-400 text-xs font-mono transition-all duration-200"
          style={{
            left: `${drop.x}%`,
            top: `${drop.y}%`,
            opacity: drop.opacity,
            transform: 'translateX(-50%)'
          }}
        >
          {drop.text}
        </div>
      ))}
    </div>
  );
};

// Glitch Text Component
const GlitchText = ({ children, className = "" }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.05) {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 200);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className={`${className} ${isGlitching ? 'animate-pulse text-green-400' : ''} transition-colors duration-200`}>
      {children}
    </span>
  );
};

// Code Block Decoration
const CodeBlock = ({ snippet, className = "" }) => (
  <div className={`bg-neutral-900/80 border border-green-500/20 rounded p-2 font-mono text-xs text-green-400/60 ${className}`}>
    <span className="text-green-500/40">{'// '}</span>{snippet}
  </div>
);

// Enhanced HoverCard with code theme
const HoverCard = ({ children, content }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="cursor-pointer"
      >
        {children}
      </div>
      {isVisible && (
        <div className="absolute z-20 p-3 bg-neutral-900/95 backdrop-blur-sm border border-green-500/30 rounded-lg shadow-lg text-sm text-white top-full left-0 mt-2 min-w-64 animate-in fade-in duration-200">
          <div className="flex items-center gap-2 mb-2 text-green-400 text-xs">
            <Terminal className="w-3 h-3" />
            <span>system.info</span>
          </div>
          {content}
        </div>
      )}
    </div>
  );
};

function App() {
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeaderVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const featuredProjects = [
    {
      title: "StudioSync",
      description: "Innovating YouTube Collaboration. Utilized React, Node.js, and PostgreSQL to implement features for comprehensive timeline annotations, enabling precise feedback and revision management directly within the video interface. Implemented real-time communication with RabbitMQ for enhanced project coordination.",
      link: "https://github.com/ladi-nishant",
      image: null
    },
    {
      title: "HealthByte",
      description: "Comprehensive web application facilitating doctor-patient interactions. Implemented appointment scheduling, video consultations using WebRTC, and prescription management. Leveraged blockchain for secure fundraising. Utilized React, Node.js, MongoDB, and WebRTC.",
      link: "https://github.com/ladi-nishant",
      image: null
    },
    {
      title: "FlashPost",
      description: "Feature-rich blogging platform. Designed user-friendly features for content creators, including content management and JWT authentication. Implemented Editor.js WYSIWYG blog editor, Express.js rate limiting, and keyword search.",
      link: "https://github.com/ladi-nishant",
      image: null
    },
    {
      title: "Toolex",
      description: "Advanced web security framework integrating browser vulnerability testing and real-time attack detection. Engineered high-throughput pipelines using Node.js, Redis, and PostgreSQL to achieve sub-100ms alert latency.",
      link: "https://github.com/ladi-nishant",
      image: null
    }
  ];

  const experiences = [
    {
      company: "FarmUI",
      role: "Open Source Contributor",
      period: "2025",
      description: "Contributed to FarmUI, an open-source, animation-rich UI component library built on ShadCN and Radix UI. Specialized in delivering seamless user experiences with captivating animations."
    },
    {
      company: "npx Jutsu-git",
      role: "Open Source Contributor",
      period: "2025",
      description: "Contributed a Git enhancement tool with AI-powered commit messages, optimizing productivity by simplifying commits. Built with Node.js and Git APIs. Achieved 1300+ Downloads."
    }
  ];

  const certifications = [
    {
      title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
      organization: "Oracle",
      year: "2024",
      description: "Certification demonstrating foundational knowledge of AI concepts and Oracle Cloud Infrastructure."
    },
    {
      title: "AWS Educate Introduction to Generative AI - Training Badge",
      organization: "Amazon Web Services (AWS)",
      year: "2024",
      description: "Training badge earned for completing the introduction to Generative AI on AWS Educate."
    },
    {
      title: "Introduction to Hardware and Operating Systems",
      organization: "Certification",
      year: "2024",
      description: "Fundamentals of computer hardware components and operating system management."
    },
    {
      title: "Azure Databricks Platform Architect",
      organization: "Microsoft Azure / Databricks",
      year: "2024",
      description: "Certification covering data platform architecture using Azure Databricks."
    },
    {
      title: "Oracle Data Platform Certified Foundations Associate",
      organization: "Oracle",
      year: "2024",
      description: "Demonstrates foundational understanding of Oracle Data Platform capabilities."
    }
  ];

  const education = [
    {
      title: "B.Tech in Computer Science",
      organization: "Lovely Professional University",
      year: "2027",
      description: "Courses: Operating Systems, Data Structures, Analysis Of Algorithms, Networking, Databases."
    },
    {
      title: "Higher Secondary (+2), Science Stream",
      organization: "Lakshmipat Singhania College, Rayagada",
      year: "2022",
      description: "Completed Higher Secondary education in Science with strong foundation in mathematics and physics."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 relative overflow-hidden font-mono">
      {/* Animated Code Rain */}
      <CodeRain />

      {/* Navigation */}
      <Navigation />

      {/* Enhanced Background layers with code theme */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#22c55e_0.5px,transparent_0.5px),linear-gradient(to_bottom,#22c55e_0.5px,transparent_0.5px)] bg-[size:80px_80px] opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/95 via-transparent to-neutral-950/95"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#404040_0.3px,transparent_0.3px),linear-gradient(to_bottom,#404040_0.3px,transparent_0.3px)] bg-[size:20px_20px] opacity-5"></div>

      {/* Floating code elements */}
      <div className="absolute top-20 left-10 opacity-10 hidden lg:block">
        <CodeBlock snippet="import { Portfolio } from './components';" />
      </div>
      <div className="absolute top-40 right-20 opacity-10 hidden lg:block rotate-12">
        <CodeBlock snippet="const developer = 'Ladi Nishant';" />
      </div>
      <div className="absolute bottom-40 left-20 opacity-10 hidden lg:block -rotate-6">
        <CodeBlock snippet="export default App;" />
      </div>

      {/* Main content */}
      <main className="relative z-10 flex-1 pt-20">
        <div className="container mx-auto px-6 sm:px-8 md:px-12 max-w-4xl py-12">
          {/* Enhanced Header */}
          <section id="home" className={`mb-20 transform transition-all duration-700 relative ${headerVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="flex items-center gap-2 mb-4 text-green-400 text-sm">
              <Terminal className="w-4 h-4" />
              <span className="font-mono">nishant@portfolio:~$</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight font-mono">
              <span className="text-green-500/60">{'const '}</span>
              <GlitchText>Ladi Nishant</GlitchText>
              <span className="text-green-500/60">{' = {'}</span>
            </h1>
            
            <p className="text-green-300/80 text-lg sm:text-xl mb-6 font-light ml-4">
              <span className="text-green-500/60">role: </span>"Backend Developer",
            </p>
            <p className="text-green-300/60 text-base mb-4 ml-4">
              <span className="text-green-500/60">location: </span>"India",
            </p>
            <p className="text-neutral-400 text-base leading-relaxed mb-4 max-w-2xl ml-4">
              <span className="text-green-500/60">description: </span>"I build scalable web applications with expertise in React.js, Node.js, and distributed architectures. Passionate about performance and user experience."
            </p>
            <p className="text-neutral-400 text-base leading-relaxed mb-6 max-w-2xl ml-4">
              <span className="text-green-500/60">hiring: </span>"If you are hiring, reach out via email!"
            </p>
            <p className="text-green-500/60 mb-8">{'};'}</p>

            {/* Enhanced Social Links */}
            <div className="flex flex-wrap gap-6 mb-6">
              <a href="https://github.com/ladi-nishant" className="flex items-center gap-2 text-green-300/80 hover:text-green-300 transition-colors duration-300 underline decoration-1 underline-offset-4 text-sm font-mono group">
                <Github className="w-4 h-4 group-hover:animate-pulse" />
                github.connect()
              </a>
              <a href="https://linkedin.com/in/ladi-nishant" className="flex items-center gap-2 text-green-300/80 hover:text-green-300 transition-colors duration-300 underline decoration-1 underline-offset-4 text-sm font-mono group">
                <Linkedin className="w-4 h-4 group-hover:animate-pulse" />
                linkedin.network()
              </a>
            </div>

            {/* Enhanced Email */}
            <a
              href="https://mail.google.com/mail/?view=cm&to=nishant6038@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-green-400/80 hover:text-green-300 transition-colors duration-300 underline decoration-1 underline-offset-4 text-sm font-mono group"
            >
              <Mail className="w-4 h-4 group-hover:animate-pulse" />
              <span>sendEmail("nishant6038@gmail.com")</span>
            </a>
          </section>

          <Section id="work" title="Work" icon={Cpu} delay={400}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={index}
                  title={project.title}
                  description={project.description}
                  link={project.link}
                  image={project.image}
                  delay={500 + index * 100}
                />
              ))}
            </div>
          </Section>

          <Section id="experience" title="Experience" icon={Briefcase} delay={600}>
            <div className="space-y-0">
              {experiences.map((exp, index) => (
                <ExperienceItem
                  key={index}
                  company={exp.company}
                  role={exp.role}
                  period={exp.period}
                  description={exp.description}
                  delay={700 + index * 100}
                />
              ))}
            </div>
          </Section>

          <Section id="certifications" title="Certifications" icon={Award} delay={800}>
            <div className="space-y-0">
              {certifications.map((cert, index) => (
                <AwardItem
                  key={index}
                  title={cert.title}
                  organization={cert.organization}
                  year={cert.year}
                  description={cert.description}
                  link="https://www.linkedin.com/in/ladi-nishant/details/certifications/"
                  delay={900 + index * 100}
                />
              ))}
            </div>
          </Section>

          <Section id="education" title="Education" icon={GraduationCap} delay={1000}>
            <div className="space-y-0">
              {education.map((edu, index) => (
                <AwardItem
                  key={index}
                  title={edu.title}
                  organization={edu.organization}
                  year={edu.year}
                  description={edu.description}
                  delay={1100 + index * 100}
                />
              ))}
            </div>
          </Section>
        </div>
      </main>

      {/* Enhanced Footer with code theme */}
      <footer className="relative z-10 w-full">
        <div className="w-full py-16 flex justify-center items-center relative">
          <div className="absolute top-4 left-4 text-green-500/40 font-mono text-xs">
            {'/* End of Portfolio */'}
          </div>
          <div className="w-full text-green-600/30 text-[10vw] font-extrabold tracking-tighter select-none text-center font-mono">
            <GlitchText>N  I  S  H  A  N  T</GlitchText>
          </div>
          <div className="absolute bottom-4 right-4 text-green-500/40 font-mono text-xs">
            {'</html>'}
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}

export default App;