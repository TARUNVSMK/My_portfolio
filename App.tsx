
import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Database, 
  Layout, 
  Terminal,
  ChevronRight,
  Download,
  MapPin,
  Menu,
  X,
  GraduationCap,
  Award,
  Send,
  Phone,
  Twitter,
  Globe,
  CheckCircle2,
  FileText,
  MousePointer2,
  Layers,
  Monitor
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO, SKILLS, PROJECTS, ACHIEVEMENTS, EDUCATION, LANGUAGES, SOFT_SKILLS } from './constants';

// --- Types ---
interface NavLink {
  name: string;
  href: string;
}

// --- Helpers ---

const getIconSlug = (name: string) => {
  const map: Record<string, string> = {
    'HTML5': 'html5',
    'CSS3': 'css3',
    'JavaScript': 'javascript',
    'React.js': 'react',
    'Bootstrap': 'bootstrap',
    'Tailwind': 'tailwindcss',
    'Node.js': 'nodejs',
    'Express.js': 'express',
    'Python': 'python',
    'C++': 'cplusplus',
    'MongoDB': 'mongodb',
    'MySQL': 'mysql',
    'SQLite': 'sqlite',
    'Git': 'git',
    'GitHub': 'github',
    'VS Code': 'vscode',
    'Postman': 'postman',
    'Figma': 'figma',
    'Canva': 'canva',
    'Photoshop': 'photoshop',
    'Responsive Web Design': 'chrome'
  };
  return map[name] || 'chrome';
};

const handleDownloadResume = () => {
  // In a real app, you would point this to your PDF file in the public folder
  // For this example, we simulate a download of a text file as a placeholder
  const link = document.createElement('a');
  link.href = "/images/resume-2025 (4).pdf";
  link.download = `Vegi_Tarun_Resume.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// --- Sub-Components ---

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-16">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-black text-white mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-400 text-lg max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-20 h-1.5 bg-blue-600 rounded-full mt-6" />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavLink[] = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'bg-slate-950/90 backdrop-blur-xl py-4 shadow-2xl border-b border-slate-800' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-white transform group-hover:rotate-12 transition-transform shadow-lg shadow-blue-600/20">VT</div>
          <span className="text-xl font-black text-white mono hidden sm:block">&lt;Tarun /&gt;</span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-bold text-slate-400 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
            </a>
          ))}
          <button 
            onClick={handleDownloadResume}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-black transition-all hover:-translate-y-0.5 shadow-xl shadow-blue-600/30"
          >
            <Download size={16} /> Resume
          </button>
        </div>

        <button className="lg:hidden text-slate-300 p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="lg:hidden fixed inset-0 top-[72px] bg-slate-950 z-50 flex flex-col p-10 gap-8"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-4xl font-black text-slate-400 hover:text-white transition-colors" 
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => { handleDownloadResume(); setIsOpen(false); }}
              className="mt-4 flex items-center justify-center gap-3 py-5 rounded-2xl bg-blue-600 text-white font-black text-xl"
            >
              <Download /> Download Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    {/* Animated Background Gradients */}
    <div className="absolute top-0 left-0 w-full h-full -z-20 overflow-hidden pointer-events-none">
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
    </div>

    <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-20 items-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-3 py-2 px-5 rounded-full bg-slate-900 border border-slate-800 text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-10 shadow-2xl">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
          Ready for New Opportunities
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.05] mb-8 tracking-tighter">
          Vegi <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">Tarun</span>.
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 font-medium mb-12 max-w-xl leading-relaxed">
          Full Stack Developer crafting <span className="text-white">high-performance</span> web experiences with a focus on DSA and modern architectures.
        </p>
        
        <div className="flex flex-wrap gap-6">
          <a 
            href="#projects" 
            className="group flex items-center gap-3 px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black transition-all hover:scale-105 shadow-2xl shadow-blue-600/40"
          >
            View My Work <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <button 
            onClick={handleDownloadResume}
            className="flex items-center gap-3 px-10 py-5 bg-slate-900 hover:bg-slate-800 backdrop-blur-sm text-white rounded-2xl font-bold transition-all border border-slate-800 shadow-xl"
          >
            <Download className="text-blue-500" /> Download Resume
          </button>
        </div>

        <div className="mt-20 flex items-center gap-12">
          <div className="flex -space-x-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-14 h-14 rounded-full border-4 border-slate-950 bg-slate-900 flex items-center justify-center p-3 shadow-2xl">
                <img 
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${i === 1 ? 'react' : i === 2 ? 'nodejs' : 'javascript'}/${i === 1 ? 'react' : i === 2 ? 'nodejs' : 'javascript'}-original.svg`} 
                  className="w-full h-full grayscale hover:grayscale-0 transition-all" 
                  alt="stack icon" 
                />
              </div>
            ))}
          </div>
          <div>
            <p className="text-white font-black text-lg">100+ Problems</p>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Solved on LeetCode</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative perspective-1000 hidden lg:block"
      >
        <div className="w-full aspect-square bg-slate-900 rounded-[4rem] p-3 border border-slate-800 shadow-[0_0_80px_rgba(37,99,235,0.15)] overflow-hidden group">
          <img 
            src="images/myimage.jpg" 
            alt="Development Scene" 
            className="w-full h-full object-cover rounded-[3.5rem] opacity-60 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/80 to-transparent" />
          
          {/* Decorative icons */}
          {/* <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <div className="w-32 h-32 bg-blue-600 rounded-full blur-[100px] animate-pulse" />
            <Terminal size={120} className="absolute text-blue-500/20 group-hover:text-blue-500 transition-colors" />
          </div> */}
        </div>

        {/* Floating cards */}
        <motion.div 
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute -top-10 -right-10 p-6 bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-[2rem] shadow-3xl"
        >
          <Code2 size={40} className="text-blue-500" />
        </motion.div>
        <motion.div 
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -bottom-5 -left-10 p-8 bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-[2rem] shadow-3xl"
        >
          <div className="text-2xl font-black text-white">Full Stack</div>
          <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Specialist</div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// --- About Component Fix ---
const About = () => (
  <section id="about" className="py-32 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionTitle subtitle="A glimpse into my journey and professional philosophy.">
        About <span className="text-blue-500">Me</span>
      </SectionTitle>

      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="relative">
            <p className="text-xl text-slate-300 leading-relaxed font-medium">
              {PERSONAL_INFO.about}
            </p>
            <div className="absolute -left-8 top-0 bottom-0 w-1 bg-blue-600/30 rounded-full" />
          </div>
          
          <div className="grid grid-cols-2 gap-6 pt-10">
            {ACHIEVEMENTS.map((achievement, idx) => (
              <div key={idx} className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-blue-500/30 transition-all group/card">
                <div className="text-4xl font-black text-blue-500 mb-2 group-hover/card:scale-110 transition-transform origin-left">{achievement.count}</div>
                <div className="text-sm font-bold text-white uppercase tracking-widest mb-1">{achievement.title}</div>
                <div className="text-xs text-slate-500 font-medium">{achievement.description}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 p-4 bg-slate-900 rounded-[3rem] border border-slate-800 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800" 
              alt="Programming" 
              className="w-full rounded-[2.5rem] grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] -z-10" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px] -z-10" />
        </motion.div>
      </div>
    </div>
  </section>
);

const Skills = () => {
  const categories = [
    { name: 'Programming & DSA', icon: <Cpu />, items: SKILLS[0].items },
    { name: 'Frontend', icon: <Layout />, items: SKILLS[1].items },
    { name: 'Backend', icon: <Terminal />, items: SKILLS[2].items },
    { name: 'Databases', icon: <Database />, items: SKILLS[3].items },
    { name: 'Tools & Design', icon: <Layers />, items: SKILLS[4].items },
  ];

  return (
    <section id="skills" className="py-32 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle subtitle="Equipped with a modern technical arsenal focused on performance and scalability.">
          Technical <span className="text-blue-500">Skills</span>
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 bg-slate-900/50 border border-slate-800 rounded-[2.5rem] hover:bg-slate-900 hover:border-blue-500/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="p-4 rounded-2xl bg-blue-600/10 text-blue-500 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-lg group-hover:shadow-blue-600/20">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-black text-white tracking-tight">{cat.name}</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {cat.items.map((item, i) => {
                  const slug = getIconSlug(item);
                  return (
                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-950/50 rounded-xl border border-slate-800/50 group/item hover:border-blue-500/20 hover:bg-slate-900 transition-all">
                      <img 
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-original.svg`}
                        onError={(e) => { (e.target as any).src = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg' }}
                        className="w-5 h-5 grayscale group-hover/item:grayscale-0 group-hover/item:scale-110 transition-all"
                        alt={item}
                      />
                      <span className="text-xs font-bold text-slate-500 group-hover/item:text-slate-200 transition-colors whitespace-nowrap overflow-hidden text-ellipsis">{item}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => (
  <section id="projects" className="py-32">
    <div className="max-w-7xl mx-auto px-6">
      <SectionTitle subtitle="Explore a curated selection of my most significant development projects.">
        Latest <span className="text-blue-500">Builds</span>
      </SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PROJECTS.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative flex flex-col bg-slate-900 rounded-[3rem] border border-slate-800 overflow-hidden hover:border-blue-500/50 transition-all shadow-2xl"
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img 
                src={`https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800&random=${idx}`} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-600/90 backdrop-blur-md rounded-lg text-[10px] font-black uppercase tracking-widest text-white shadow-xl">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="p-10 flex-1 flex flex-col">
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight group-hover:text-blue-400 transition-colors">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-10 flex-1">{project.description}</p>
              
              <div className="flex items-center justify-between pt-8 border-t border-slate-800 mt-auto">
                <a href={project.github} target="_blank" className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest hover:text-blue-400 transition-colors">
                  GitHub <Github size={16} />
                </a>
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <ExternalLink size={18} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ResumeSection = () => (
  <section id="resume" className="py-32 bg-slate-950/80">
    <div className="max-w-5xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
        <SectionTitle subtitle="A detailed digital overview of my professional path and academic foundation.">
          Curriculum <span className="text-blue-500">Vitae</span>
        </SectionTitle>
        <button 
          onClick={handleDownloadResume}
          className="flex items-center gap-3 px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black shadow-2xl shadow-blue-600/30 transition-all transform hover:-translate-y-1 active:scale-95"
        >
          <Download size={22} /> Download PDF
        </button>
      </div>

      {/* Digital Paper Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-[3rem] p-8 md:p-16 shadow-3xl overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
          <FileText size={400} />
        </div>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 pb-16 border-b border-slate-800/60 mb-16">
          <div>
            <h3 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter uppercase">{PERSONAL_INFO.fullName}</h3>
            <p className="text-blue-500 font-bold uppercase tracking-[0.3em] text-sm mb-8">{PERSONAL_INFO.title}</p>
            <div className="flex flex-wrap gap-8 text-slate-400 text-sm font-bold">
              <div className="flex items-center gap-2"><MapPin size={18} className="text-blue-600" /> {PERSONAL_INFO.location}</div>
              <div className="flex items-center gap-2"><Phone size={18} className="text-blue-600" /> {PERSONAL_INFO.phone}</div>
              <div className="flex items-center gap-2 underline underline-offset-4 decoration-blue-600/50"><Mail size={18} className="text-blue-600" /> {PERSONAL_INFO.email}</div>
            </div>
          </div>
          <div className="flex gap-4">
             <a href={PERSONAL_INFO.github} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500 transition-all shadow-xl"><Github size={24} /></a>
             <a href={PERSONAL_INFO.linkedin} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500 transition-all shadow-xl"><Linkedin size={24} /></a>
          </div>
        </div>

        {/* Resume Content Blocks */}
        <div className="grid lg:grid-cols-[1fr_auto_1.2fr] gap-x-12 gap-y-20">
          {/* Left Column: Education & Summary */}
          <div>
            <h4 className="flex items-center gap-3 text-lg font-black text-white uppercase tracking-widest mb-10 border-l-4 border-blue-600 pl-4">Professional Summary</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-20 italic">
              "{PERSONAL_INFO.about}"
            </p>

            <h4 className="flex items-center gap-3 text-lg font-black text-white uppercase tracking-widest mb-10 border-l-4 border-blue-600 pl-4">Education</h4>
            <div className="space-y-12">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative group">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <h5 className="text-lg font-black text-white">{edu.institution}</h5>
                      <span className="text-blue-500 font-black text-xs px-3 py-1 bg-blue-600/10 rounded-full">{edu.duration}</span>
                    </div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">{edu.location}</p>
                    <p className="text-slate-200 font-bold text-sm mb-1">{edu.degree}</p>
                    <p className="text-blue-400 font-black text-xs uppercase tracking-widest">CGPA: {edu.cgpa}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block w-px bg-slate-800/60" />

          {/* Right Column: Achievements & Languages */}
          <div className="space-y-20">
            <div>
              <h4 className="flex items-center gap-3 text-lg font-black text-white uppercase tracking-widest mb-10 border-l-4 border-blue-600 pl-4">Achievements & Initiatives</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-slate-400 text-sm font-medium">Solved <span className="text-white font-bold">100+ DSA problems</span> on LeetCode & HackerRank</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-slate-400 text-sm font-medium">Created and maintained <span className="text-white font-bold">10+ personal web projects</span> on GitHub</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-slate-400 text-sm font-medium">Participated in hackathons and university coding challenges</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-slate-400 text-sm font-medium">Self-learned full stack development through open-source resources</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-3 text-lg font-black text-white uppercase tracking-widest mb-10 border-l-4 border-blue-600 pl-4">Languages</h4>
              <div className="grid grid-cols-1 gap-4">
                {LANGUAGES.map((lang, idx) => (
                  <div key={idx} className="flex justify-between items-center p-5 bg-slate-950/40 rounded-2xl border border-slate-800/50">
                    <span className="text-white font-bold tracking-tight">{lang.name}</span>
                    <span className="px-4 py-1.5 bg-blue-600/10 text-blue-400 rounded-lg text-[10px] font-black uppercase tracking-widest">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-3 text-lg font-black text-white uppercase tracking-widest mb-10 border-l-4 border-blue-600 pl-4">Soft Skills</h4>
              <div className="flex flex-wrap gap-3">
                {SOFT_SKILLS.map((skill, idx) => (
                  <span key={idx} className="px-5 py-2.5 bg-slate-950/60 rounded-xl border border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-32 bg-slate-950 overflow-hidden relative">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-600/5 blur-[150px] -z-10" />
    
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-start">
      <div>
        <SectionTitle subtitle="Currently seeking exciting opportunities and projects. Let's start a conversation.">
          Let's <span className="text-blue-500">Connect</span>
        </SectionTitle>

        <div className="space-y-6 mt-16">
          <a href={`mailto:${PERSONAL_INFO.email}`} className="group flex items-center gap-8 p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] hover:border-blue-500 transition-all duration-500">
            <div className="p-5 rounded-2xl bg-blue-600/10 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-xl"><Mail size={32} /></div>
            <div>
              <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Email Me</p>
              <p className="text-xl font-bold text-white break-all">{PERSONAL_INFO.email}</p>
            </div>
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" className="group flex items-center gap-8 p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] hover:border-blue-500 transition-all duration-500">
            <div className="p-5 rounded-2xl bg-blue-600/10 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-xl"><Linkedin size={32} /></div>
            <div>
              <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-2">LinkedIn</p>
              <p className="text-xl font-bold text-white">/in/vtarunvsmk</p>
            </div>
          </a>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="bg-slate-900 p-12 rounded-[3.5rem] border border-slate-800 shadow-3xl"
      >
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-2">Full Name</label>
              <input type="text" placeholder="John Doe" className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-8 py-5 text-white outline-none focus:border-blue-500 transition-all font-medium" />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-2">Email Address</label>
              <input type="email" placeholder="john@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-8 py-5 text-white outline-none focus:border-blue-500 transition-all font-medium" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-2">Your Inquiry</label>
            <textarea rows={5} placeholder="Hello, I'd like to talk about..." className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-8 py-5 text-white outline-none focus:border-blue-500 transition-all font-medium resize-none"></textarea>
          </div>
          <button className="group w-full py-6 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-4 shadow-2xl shadow-blue-600/40 active:scale-95">
            Send Message <Send size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-20 border-t border-slate-900 bg-[#020617] relative">
    <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
      <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center font-black text-white text-2xl mb-10 shadow-2xl shadow-blue-600/20">VT</div>
      
      <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-16">
        {['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-black text-slate-500 hover:text-white transition-colors uppercase tracking-[0.2em]">{item}</a>
        ))}
      </div>

      <div className="flex gap-8 mb-16">
        <a href={PERSONAL_INFO.github} className="p-4 bg-slate-900 rounded-2xl text-slate-500 hover:text-white hover:bg-blue-600 transition-all shadow-xl"><Github size={24} /></a>
        <a href={PERSONAL_INFO.linkedin} className="p-4 bg-slate-900 rounded-2xl text-slate-500 hover:text-white hover:bg-blue-600 transition-all shadow-xl"><Linkedin size={24} /></a>
        <a href={PERSONAL_INFO.twitter} className="p-4 bg-slate-900 rounded-2xl text-slate-500 hover:text-white hover:bg-blue-600 transition-all shadow-xl"><Twitter size={24} /></a>
      </div>

      <p className="text-slate-600 text-sm font-bold tracking-tight text-center">
        © {new Date().getFullYear()} {PERSONAL_INFO.fullName}. <br className="md:hidden" /> Developed with Passion & Code.
      </p>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="bg-[#020617] text-slate-200 selection:bg-blue-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
