import React from 'react';
import './App.css';
import { ChevronRight, Mail, Code, BarChart, Settings, Database } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const projects = [
  {
    title: "FinAI HoldCo Platform",
    description: "Plataforma SaaS financiera multi-tenant para consolidación de datos. Incluye visualización avanzada tipo Sankey y un sistema in-box de validación en tiempo real.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "React"],
    icon: <Database className="w-8 h-8" style={{ color: 'var(--accent-primary)' }} />
  },
  {
    title: "Quantum Trading Engine",
    description: "Infraestructura de trading automatizado que conecta NinjaTrader 8 con motores de IA (Claude) para enviar señales en tiempo real e inferir la densidad volumétrica.",
    tech: ["C#", "React", "DataCollectors", "AI APIs"],
    icon: <BarChart className="w-8 h-8" style={{ color: 'var(--accent-secondary)' }} />
  },
  {
    title: "Con Amor y Café Agency",
    description: "SaaS de agencia con arquitectura multi-marca enfocado a la edición de videos masiva y automatización utilizando agentes de Inteligencia Artificial.",
    tech: ["FastAPI", "React", "AI Agents", "Python"],
    icon: <Settings className="w-8 h-8" style={{ color: '#ec4899' }} />
  },
  {
    title: "ApplyForce System",
    description: "Sistema masivo automatizado para el despliegue dinámico de currículums y gestión de oportunidades laborales a gran escala.",
    tech: ["HTML5", "CSS3", "JavaScript", "Automation"],
    icon: <Code className="w-8 h-8" style={{ color: '#10b981' }} />
  }
];

function App() {
  return (
    <>
      <div className="hero-glow"></div>
      
      {/* Navbar Minimalista */}
      <nav className="container flex justify-between items-center" style={{ padding: '2rem' }}>
        <div style={{ fontWeight: '700', fontSize: '1.5rem', letterSpacing: '-0.03em' }}>
          Torre<span style={{ color: 'var(--accent-primary)' }}>.dev</span>
        </div>
        <div className="flex gap-6 items-center" style={{ fontSize: '0.95rem', fontWeight: '600' }}>
           <a href="#projects" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Projects</a>
           <a href="#contact" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container">
        <div className="flex flex-col items-center justify-center" style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto', padding: '5rem 0' }}>
          <div className="tech-tag animate-fade-in" style={{ marginBottom: '2.5rem' }}>
            Transformando ideas en sistemas escalables
          </div>
          <h1 className="animate-fade-in delay-1">
            Hola, soy Fernando Torres. <br/> AI Solutions Architect & Operations Executive
          </h1>
          <p className="animate-fade-in delay-2" style={{ fontSize: '1.25rem', marginBottom: '3.5rem', maxWidth: '800px' }}>
            Más de 13 años de experiencia como dueño de negocio cruzando la brecha entre operaciones comerciales de alto impacto y automatización técnica a través de Inteligencia Artificial (RAG Pipelines, Whisper) y arquitectura Full-Stack.
          </p>
          <div className="flex gap-6 items-center justify-center animate-fade-in delay-3">
            <a href="#projects" className="btn btn-primary">
              Ver Proyectos <ChevronRight size={20} />
            </a>
            <a href="#about" className="btn btn-outline" style={{ display: 'inline-flex', padding: '0.875rem 2rem', borderRadius: '50px' }}>
              Sobre Mi
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container" style={{ padding: '4rem 2rem' }}>
        <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-secondary)' }}>
          <h2 style={{ textAlign: 'left', marginBottom: '1.5rem', fontSize: '2.5rem' }}>Mi Perfil</h2>
          <p style={{ color: 'var(--text-main)', fontSize: '1.15rem', marginBottom: '1rem' }}>
            Como fundador de <strong>TorreUno Capital</strong> y con <strong>13 años de experiencia ininterrumpida como dueño de negocio</strong> gestionando P&L, operaciones y cadenas de suministro, poseo una perspectiva integral: diagnostico de primera mano las fricciones empresariales y diseño ecosistemas digitales para eliminarlas masivamente.
          </p>
          <p style={{ color: 'var(--text-main)', fontSize: '1.15rem' }}>
            Mi Stack Tecnológico combina Automatización y Modelos Fundacionales (Claude, OpenAI, RAG) con desarrollos de software nativos (C# NinjaTrader, Python, Next.js, Supabase) para construir desde motores predictivos hasta plataformas SaaS financieras multi-tenant.
          </p>
        </div>
      </section>

      {/* Projects Gallery */}
      <section id="projects" className="container">
        <h2>Servicios y Proyectos Destacados</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
          {projects.map((project, idx) => (
            <div key={idx} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}>
              <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)' }}>
                {project.icon}
              </div>
              <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>{project.title}</h3>
              <p style={{ flex: 1 }}>{project.description}</p>
              <div className="flex gap-4" style={{ flexWrap: 'wrap', marginTop: '2rem' }}>
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.3)', color: '#d1d5db' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container" style={{ paddingBottom: '8rem' }}>
        <div className="glass-panel" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', background: 'linear-gradient(145deg, rgba(59, 130, 246, 0.05) 0%, rgba(0,0,0,0.2) 100%)' }}>
          <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Construyamos el futuro</h2>
          <p style={{ marginBottom: '3rem', fontSize: '1.15rem' }}>
            Siempre estoy abierto a nuevos retos. Si buscas a un desarrollador capaz de orquestar sistemas complejos, o quieres hablar sobre arquitectura y algoritmos de trading, conversemos.
          </p>
          <div className="flex justify-center gap-6">
            <a href="https://github.com/Torre" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.85rem' }}>
              <FaGithub size={24} />
            </a>
            <a href="https://linkedin.com/in/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.85rem' }}>
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:contact@torre.dev" className="btn btn-primary" style={{ padding: '0.85rem 2.5rem' }}>
              <Mail size={20} /> Contáctame
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
