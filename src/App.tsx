/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code2, 
  Layers, 
  Database, 
  Terminal, 
  Trophy, 
  GraduationCap,
  ChevronRight,
  Briefcase,
  Cpu,
  Globe,
  Cloud,
  Server,
  ShieldCheck,
  Activity,
  Zap
} from "lucide-react";
import { useState, useEffect } from "react";

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-12"
  >
    <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">{title}</h2>
    {subtitle && <p className="text-gray-400 max-w-2xl">{subtitle}</p>}
    <div className="h-1 w-20 bg-blue-600 mt-4 rounded-full" />
  </motion.div>
);

const ProjectCard = ({ project }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-6 rounded-2xl border border-white/5 flex flex-col h-full"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-blue-600/10 rounded-xl text-blue-500">
        <Code2 size={24} />
      </div>
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
        <ExternalLink size={20} />
      </a>
    </div>
    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
    <p className="text-gray-400 text-sm mb-4 flex-grow">{project.description}</p>
    <div className="flex flex-wrap gap-2 mt-auto">
      {project.tech.map((t: string) => (
        <span key={t} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-white/5 rounded-md text-gray-300">
          {t}
        </span>
      ))}
    </div>
  </motion.div>
);

const SkillBadge = ({ name, icon: Icon }: any) => (
  <div className="flex items-center gap-3 glass px-4 py-3 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 group">
    <Icon size={18} className="text-blue-500 group-hover:scale-110 transition-transform" />
    <span className="text-sm font-medium">{name}</span>
  </div>
);

const SystemNode = ({ icon: Icon, label, sublabel, color = "blue" }: any) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="flex flex-col items-center gap-2"
  >
    <div className={`p-4 rounded-2xl glass border border-${color}-500/20 text-${color}-500 shadow-[0_0_20px_rgba(59,130,246,0.1)]`}>
      <Icon size={32} />
    </div>
    <div className="text-center">
      <p className="text-xs font-bold uppercase tracking-tighter">{label}</p>
      {sublabel && <p className="text-[10px] text-gray-500">{sublabel}</p>}
    </div>
  </motion.div>
);

const ConnectionLine = ({ horizontal = true, className = "" }: { horizontal?: boolean; className?: string }) => (
  <div className={`flex items-center justify-center ${horizontal ? "h-px w-12" : "w-px h-12"} bg-gradient-to-r from-transparent via-blue-500/50 to-transparent ${className}`}>
    <motion.div 
      animate={{ 
        x: horizontal ? [-20, 20] : 0, 
        y: horizontal ? 0 : [-20, 20],
        opacity: [0, 1, 0] 
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      className={`w-1 h-1 bg-blue-400 rounded-full shadow-[0_0_8px_#60a5fa]`}
    />
  </div>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      title: "SatyamBazar",
      description: "A high-performance e-commerce engine. Implemented complex vendor/admin workflows, integrated Stripe for secure transactions, and used Inngest for reliable background job processing. Optimized media delivery via ImageKit.",
      tech: ["Next.js", "PostgreSQL (Neon)", "Stripe", "Clerk", "Inngest", "Tailwind"],
      link: "https://gbspublication-4xkeveltc-satyam-jhas-projects.vercel.app/"
    },
    {
      title: "StudyNotion",
      description: "Scalable MERN-based ed-tech platform. Engineered a robust content delivery system, integrated Razorpay for seamless payments, and designed a normalized MongoDB schema for efficient course management.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Razorpay", "Cloudinary"],
      link: "https://studynotion-master.vercel.app/"
    },
    {
      title: "Document Search System",
      description: "Advanced full-text search engine. Leveraged Elasticsearch for relevance scoring and advanced filtering across PDFs. Integrated automated metadata extraction and indexing for high-speed document discovery.",
      tech: ["Elasticsearch", "Node.js", "MongoDB", "PDF.js", "Express"],
      link: "https://github.com/satyamjha09/pdfsearch"
    }
  ];

  const experience = [
    {
      role: "Full Stack Developer",
      company: "IntelliSqr",
      period: "Dec 2025 - Jan 2026",
      location: "Saket, New Delhi",
      points: [
        "Architected horizontal and vertical scaling strategies for high-load databases, improving system reliability by 40%.",
        "Optimized SEO and Core Web Vitals using Next.js Server-Side Rendering (SSR) and Incremental Static Regeneration (ISR).",
        "Streamlined state management across microservices using Redux Toolkit, significantly reducing boilerplate and state-related bugs.",
        "Maintained high-availability backend services using Node.js, Express, and MySQL with a focus on low-latency response times."
      ]
    },
    {
      role: "Full Stack Developer",
      company: "Whizco",
      period: "Apr 2025 - Nov 2025",
      location: "Punjabi Bagh, India",
      points: [
        "Engineered secure, high-throughput RESTful APIs using Node.js and Express.js to handle peak traffic spikes.",
        "Implemented Redis caching layers and MySQL indexing strategies to reduce query execution time by 60%.",
        "Built highly responsive, performance-optimized React interfaces using Tailwind CSS and modern design patterns.",
        "Implemented complex Redux-based state synchronization to minimize unnecessary re-renders and improve UI fluidity."
      ]
    }
  ];

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass py-4" : "py-6"}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter"
          >
            SATYAM<span className="text-blue-500">JHA</span>
          </motion.div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          </div>
          <motion.a 
            href="mailto:satyamjhaok588@gmail.com"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-sm font-bold transition-all"
          >
            Hire Me
          </motion.a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
        </div>

        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 glass rounded-full text-xs font-bold tracking-widest uppercase text-blue-400 mb-6 border border-blue-500/20">
              Full Stack Engineer
            </span>
            <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tight leading-tight">
              Building <span className="text-gradient">Scalable</span> Systems
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              I specialize in architecting high-performance MERN and Next.js applications, 
              focusing on database optimization, microservices, and seamless user experiences.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex gap-4">
                <a href="https://github.com/satyamjha09" target="_blank" className="p-3 glass rounded-full hover:bg-white/10 transition-all">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/satyam-jha-07a37b230/" target="_blank" className="p-3 glass rounded-full hover:bg-white/10 transition-all">
                  <Linkedin size={24} />
                </a>
              </div>
              <div className="h-12 w-[1px] bg-white/10 hidden md:block" />
              <div className="flex items-center gap-6 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-blue-500" />
                  <span>satyamjhaok588@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-blue-500" />
                  <span>+91 8178444398</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader title="Engineering Philosophy" />
              <div className="space-y-6 text-gray-400 leading-relaxed">
                <p>
                  I am a Full Stack Developer with a deep-seated passion for solving complex architectural problems. 
                  My approach to software engineering centers on **scalability, performance, and clean code**. 
                  Whether it's optimizing a database query or architecting a microservices-based system, 
                  I strive for excellence in every line of code.
                </p>
                <p>
                  With a solid foundation in the **MERN stack** and **Next.js**, I have successfully shipped 
                  production-ready features end-to-end. I thrive in fast-paced environments where I can 
                  collaborate with cross-functional teams to build products that make a real impact.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="glass p-4 rounded-2xl border border-white/5">
                    <h4 className="text-white font-bold mb-1">150+</h4>
                    <p className="text-xs">LeetCode Problems</p>
                  </div>
                  <div className="glass p-4 rounded-2xl border border-white/5">
                    <h4 className="text-white font-bold mb-1">24h</h4>
                    <p className="text-xs">Hackathon Winner</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square glass rounded-3xl border border-white/10 overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 group-hover:opacity-0 transition-opacity duration-500" />
                <img 
                  src="https://picsum.photos/seed/developer/800/800" 
                  alt="Satyam Jha" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600/20 blur-3xl rounded-full -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* System Architecture Section */}
      <section id="architecture" className="py-20 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Cloud Architecture & System Design" 
            subtitle="Architecting resilient, distributed systems using MERN/PERN stacks and AWS cloud infrastructure." 
          />
          
          <div className="glass p-8 md:p-16 rounded-[3rem] border border-white/5 overflow-x-auto">
            <div className="min-w-[1000px] flex flex-col items-center gap-16">
              
              {/* Layer 0: Edge & Entry */}
              <div className="flex items-center gap-12">
                <SystemNode icon={Globe} label="Route 53" sublabel="DNS Management" color="blue" />
                <ConnectionLine />
                <SystemNode icon={ShieldCheck} label="CloudFront" sublabel="CDN & WAF" color="purple" />
                <ConnectionLine />
                <div className="flex flex-col gap-4">
                  <SystemNode icon={Layers} label="S3 Bucket" sublabel="Static Assets" color="orange" />
                </div>
              </div>

              <ConnectionLine horizontal={false} className="h-16" />

              {/* Layer 1: Load Balancing & Gateway */}
              <div className="flex items-center gap-12">
                <SystemNode icon={Activity} label="AWS ALB" sublabel="Load Balancer" color="green" />
                <ConnectionLine />
                <SystemNode icon={Cpu} label="API Gateway" sublabel="Microservices Entry" color="purple" />
              </div>

              <ConnectionLine horizontal={false} className="h-16" />

              {/* Layer 2: Microservices Cluster (MERN / PERN) */}
              <div className="relative p-10 border border-white/10 rounded-[2rem] bg-white/[0.01]">
                <div className="absolute -top-3 left-6 px-3 bg-blue-600 rounded text-[10px] font-bold uppercase tracking-widest">AWS ECS / EKS Cluster</div>
                
                <div className="flex items-start justify-center gap-16">
                  {/* Auth Service */}
                  <div className="flex flex-col items-center gap-4">
                    <SystemNode icon={ShieldCheck} label="Auth Service" sublabel="JWT / Clerk" color="purple" />
                    <ConnectionLine horizontal={false} className="h-8" />
                    <SystemNode icon={Database} label="PostgreSQL" sublabel="User Data (PERN)" color="green" />
                  </div>

                  {/* Product Service */}
                  <div className="flex flex-col items-center gap-4">
                    <SystemNode icon={Briefcase} label="Product Service" sublabel="Node.js" color="blue" />
                    <ConnectionLine horizontal={false} className="h-8" />
                    <SystemNode icon={Database} label="MongoDB" sublabel="Catalog (MERN)" color="green" />
                  </div>

                  {/* Search Service */}
                  <div className="flex flex-col items-center gap-4">
                    <SystemNode icon={Terminal} label="Search Service" sublabel="Elasticsearch" color="orange" />
                    <ConnectionLine horizontal={false} className="h-8" />
                    <SystemNode icon={Cpu} label="Redis" sublabel="Distributed Cache" color="blue" />
                  </div>

                  {/* Payment Service */}
                  <div className="flex flex-col items-center gap-4">
                    <SystemNode icon={Zap} label="Payment Service" sublabel="Stripe / Razorpay" color="yellow" />
                    <ConnectionLine horizontal={false} className="h-8" />
                    <SystemNode icon={Cloud} label="AWS Lambda" sublabel="Serverless Tasks" color="orange" />
                  </div>
                </div>
              </div>

              {/* Layer 3: Event Bus & Monitoring */}
              <div className="w-full flex justify-center gap-12">
                <div className="px-6 py-4 glass rounded-2xl border border-white/10 flex items-center gap-4">
                  <Server size={20} className="text-blue-500" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white uppercase tracking-widest">Event Bus (SQS / SNS)</span>
                    <span className="text-[10px] text-gray-500">Asynchronous Communication</span>
                  </div>
                </div>
                <div className="px-6 py-4 glass rounded-2xl border border-white/10 flex items-center gap-4">
                  <Activity size={20} className="text-green-500" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white uppercase tracking-widest">CloudWatch</span>
                    <span className="text-[10px] text-gray-500">Monitoring & Logging</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <SectionHeader title="Experience" subtitle="My professional journey as a full-stack developer." />
          
          <div className="space-y-12">
            {experience.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-white/10"
              >
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
                <div className="flex flex-wrap justify-between items-start mb-4 gap-4">
                  <div>
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <p className="text-blue-500 font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-300">{exp.period}</p>
                    <p className="text-xs text-gray-500">{exp.location}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {exp.points.map((p, i) => (
                    <li key={i} className="text-gray-400 text-sm flex gap-3">
                      <ChevronRight size={16} className="text-blue-500 shrink-0 mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <SectionHeader title="Featured Projects" subtitle="A selection of my recent work in full-stack development." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((p, idx) => (
              <ProjectCard key={idx} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <SectionHeader title="Technical Arsenal" subtitle="The tools and technologies I use to bring ideas to life." />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Terminal size={14} /> Core Stack
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <SkillBadge name="JavaScript" icon={Code2} />
                <SkillBadge name="TypeScript" icon={Code2} />
                <SkillBadge name="ReactJS" icon={Layers} />
                <SkillBadge name="Next.js" icon={Layers} />
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Database size={14} /> Backend & DB
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <SkillBadge name="Node.js" icon={Terminal} />
                <SkillBadge name="Express" icon={Terminal} />
                <SkillBadge name="MongoDB" icon={Database} />
                <SkillBadge name="PostgreSQL" icon={Database} />
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Cpu size={14} /> Advanced
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <SkillBadge name="Redis" icon={Cpu} />
                <SkillBadge name="Elasticsearch" icon={Cpu} />
                <SkillBadge name="Microservices" icon={Layers} />
                <SkillBadge name="REST APIs" icon={Terminal} />
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Briefcase size={14} /> Tools
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <SkillBadge name="Docker" icon={Briefcase} />
                <SkillBadge name="Stripe" icon={Briefcase} />
                <SkillBadge name="Razorpay" icon={Briefcase} />
                <SkillBadge name="Vercel" icon={ExternalLink} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Achievements */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <SectionHeader title="Education" />
            <div className="glass p-8 rounded-3xl border border-white/5">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-600/10 rounded-2xl text-blue-500">
                  <GraduationCap size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">B.Tech in Computer Science</h3>
                  <p className="text-gray-400 text-sm mb-2">Guru Gobind Singh Indraprastha University (GGSIPU)</p>
                  <div className="flex items-center gap-4 text-xs font-bold text-gray-500">
                    <span>2020 — 2024</span>
                    <span className="px-2 py-1 bg-white/5 rounded">GPA: 7.9</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SectionHeader title="Achievements" />
            <div className="space-y-4">
              <div className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-yellow-500/10 rounded-xl text-yellow-500">
                  <Trophy size={24} />
                </div>
                <div>
                  <h4 className="font-bold">1st Place, College Hackathon</h4>
                  <p className="text-sm text-gray-400">Led team of 4 to develop a MERN app in 24 hours.</p>
                </div>
              </div>
              <div className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-green-500/10 rounded-xl text-green-500">
                  <Code2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold">LeetCode Solver</h4>
                  <p className="text-sm text-gray-400">Solved 150+ problems focusing on DP and System Design.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-wrap justify-between items-center gap-8">
          <div>
            <p className="text-sm text-gray-500">© 2026 Satyam Jha. Built with React & Framer Motion.</p>
          </div>
          <div className="flex gap-6">
            <a href="https://github.com" className="text-gray-500 hover:text-white transition-colors"><Github size={20} /></a>
            <a href="https://linkedin.com" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="mailto:satyamjhaok588@gmail.com" className="text-gray-500 hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
