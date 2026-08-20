'use client';

import { ArrowUpRight, BrainCircuit, Cloud, Database, Download, FileSearch, MapPin, Network, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { IconButton, Tooltip } from '@mui/material';
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';
import { useEffect, useState } from 'react';

const capabilities = [
  ['RAG & AI Knowledge Bases', 'Grounded retrieval pipelines that connect models to useful, traceable context.', Database],
  ['AI Document Intelligence', 'Document generation, resume processing, and structured information workflows.', FileSearch],
  ['AI Agents & Automation', 'Intent routing, agentic workflows, and business tools built around real APIs.', BrainCircuit],
  ['Semantic Search & Recommendations', 'Embeddings, vector search, filtered retrieval, and similarity-based discovery.', Search],
  ['AI Analytics & Forecasting', 'Forecasting agents and dashboards for pricing, demand, and business intelligence.', Sparkles],
  ['Custom AI Applications', 'Full-stack products spanning Python services, React interfaces, and cloud deployment.', Network],
];

const projects = [
  { index: '01', slug: 'fusefy', title: 'Fusefy (AI Armor)', text: 'Enterprise AI governance and compliance platform delivered inside Jira.', contribution: 'Built AWS serverless infrastructure, 50+ React/TypeScript modules, Bedrock retrieval integrations, model validation UI, CSPM scanning, and policy generation workflows.', tags: ['AWS', 'Bedrock', 'React', 'TypeScript', 'Atlassian Forge'], icon: ShieldCheck },
  { index: '02', slug: 'library-assistant', title: 'Library Assistant', text: 'A book discovery assistant that answers with grounded, source-linked recommendations.', contribution: 'Built the full RAG path from ingestion and embeddings to pgvector retrieval, FastAPI services, grounded generation, recommendations, and Next.js UI.', tags: ['FastAPI', 'pgvector', 'OpenAI', 'Next.js'], icon: Database },
  { index: '03', slug: 'campus-ai', title: 'CampusAI', text: 'An agentic business-matching platform that routes queries into focused intents.', contribution: 'Contributed across Next.js frontend features, Python APIs, Gemini reasoning, Vertex AI Vector Search, and resume processing.', tags: ['Gemini', 'Google ADK', 'Vertex AI'], icon: BrainCircuit },
  { index: '04', slug: 'forecasting-agent', title: 'Sales Forecasting & Pricing Agent', text: 'A conversational analytics tool for demand forecasts and pricing intelligence.', contribution: 'Built forecasting and RAG experiences combining Python ML models, ChromaDB, Gemini, SHAP explanations, and React dashboards.', tags: ['Python', 'ChromaDB', 'Gemini', 'React'], icon: Sparkles },
  { index: '05', slug: 'realtty-ai', title: 'RealttyAI', text: 'A real estate platform connecting property search, CRM, and asset workflows.', contribution: 'Built Next.js frontend features, Zoho CRM lead capture, Google Maps property search, GCS storage, and Python/PostgreSQL integration.', tags: ['Next.js', 'Python', 'PostgreSQL', 'Google Maps'], icon: MapPin },
];

const stack = {
  'AI / LLM': 'OpenAI API, GPT-4o, GPT-5-mini, Gemini 2.5 Flash/Pro, AWS Bedrock, Google ADK, Groq, Prompt Engineering',
  'Retrieval / Vector Search': 'RAG, pgvector, ChromaDB, Vertex AI Vector Search, Bedrock Knowledge Bases, embeddings, hybrid retrieval',
  Backend: 'Python, FastAPI, Node.js, REST APIs, PostgreSQL, SQLAlchemy, DynamoDB, Firestore',
  Frontend: 'React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3',
  Cloud: 'AWS Lambda, API Gateway, Step Functions, EventBridge, CloudWatch, IAM, S3, GCP Vertex AI, Cloud SQL, GCS',
  'DevOps / Tools': 'Docker, Docker Compose, AWS CDK/SST, Git, Pytest, Vitest, Postman, Atlassian Forge',
};

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const whatsappMessage = `Hello Navin, I am ${name}.\n\nEmail: ${email}\n\nProject brief:\n${message}`;
    window.open(`https://wa.me/917825974556?text=${encodeURIComponent(whatsappMessage)}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));

    const portrait = document.querySelector('.hero-portrait img');
    const handleScroll = () => {
      if (portrait && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        portrait.style.setProperty('--parallax-y', `${Math.min(window.scrollY * 0.04, 18)}px`);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main className="shell">
      <nav className="nav"><div className="nav-links"><a href="#build">What I build</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a></div><a className="nav-cta" href="#contact">Start a conversation</a></nav>

      <section className="hero" id="top"><div><div className="eyebrow">AI Engineer · Coimbatore, India</div><h1>AI Engineer <em>|</em><br />LLM, RAG &amp; AI Agents</h1><p className="hero-copy">I build production-ready AI applications, knowledge bases, document intelligence systems, and AI-powered business tools.</p><p className="hero-support">2.5 years building across retrieval, grounded generation, Python services, React and Next.js frontends, and AWS/GCP infrastructure.</p><div className="hero-actions"><a className="nav-cta" href="#projects">View Projects <ArrowUpRight size={16} /></a><a className="button-secondary" href="#contact">Hire Me</a><Tooltip title="Download AI Engineer resume" arrow><IconButton className="resume-icon" component="a" href="/resume/Sandhanaraj_Navin_AI_Engineer.pdf" download aria-label="Download AI Engineer resume"><DownloadForOfflineIcon /></IconButton></Tooltip></div><div className="hero-socials" aria-label="Contact links"><Tooltip title="Email Navin" arrow><IconButton component="a" href="mailto:navinsandhanaraj@gmail.com" aria-label="Email Navin"><EmailIcon /></IconButton></Tooltip><Tooltip title="LinkedIn profile" arrow><IconButton component="a" href="https://www.linkedin.com/in/sandhanaraj-navin-613822225/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><LinkedInIcon /></IconButton></Tooltip><Tooltip title="GitHub profile" arrow><IconButton component="a" href="https://github.com/SandhanarajNavin2703" target="_blank" rel="noreferrer" aria-label="GitHub profile"><GitHubIcon /></IconButton></Tooltip></div></div><div className="hero-portrait"><img src="/images/santa.jpg" alt="Sandhanaraj Navin C" /></div></section>

      <section className="section reveal" id="build"><div className="section-heading"><div><div className="eyebrow">What I build</div><h2>AI systems with a clear job to do.</h2></div><p>Practical applications that connect models, data, workflows, and people.</p></div><div className="capability-grid">{capabilities.map(([title, text, Icon]) => <article className="capability-card reveal" key={title}><span className="capability-icon"><Icon size={22} strokeWidth={1.8} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="section reveal" id="projects"><div className="section-heading"><div><div className="eyebrow">Selected projects</div><h2>Proof across the stack.</h2></div><p>Professional production work and personal systems, clearly separated.</p></div><div className="project-grid">{projects.map(({ icon: Icon, ...project }, index) => <article className="project-card reveal" style={{ '--reveal-delay': `${index * 70}ms` }} key={project.title}><div className="project-card-top"><span className="project-icon-wrap"><Icon size={23} strokeWidth={1.8} /></span></div><h3>{project.title}</h3><p className="project-summary">{project.text}</p><p className="project-contribution"><strong>My contribution:</strong> {project.contribution}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="project-link" href={`/projects/${project.slug}`}>View case study <ArrowUpRight size={15} /></a></article>)}</div></section>

      <section className="section feature-section" id="library-assistant"><div className="feature-intro"><div className="eyebrow">Featured personal project</div><h2>Library Assistant</h2><p>An end-to-end AI book discovery application built from backend to frontend and deployment.</p><a className="button-secondary" href="/projects/library-assistant">Read the case study <ArrowUpRight size={15} /></a></div><div className="case-study-grid"><article className="case-study-copy"><h3>The problem</h3><p>Keyword search makes it difficult to discover books by meaning, especially when descriptions are incomplete or differently worded.</p><h3>The solution</h3><p>Book records are enriched from Open Library Subjects and Google Books, embedded with OpenAI text-embedding-3-small, and retrieved by cosine distance in PostgreSQL with pgvector.</p><div className="case-points"><span>Semantic search</span><span>Grounded answers</span><span>Recommendations</span><span>Keyword fallback</span></div></article><div className="architecture"><div className="eyebrow">RAG architecture</div><div className="architecture-flow"><span>Open Library<br />+ Google Books</span><b>→</b><span>Embeddings<br />1536-dim</span><b>→</b><span>pgvector<br />cosine search</span><b>→</b><span>LLM<br />source IDs</span></div><p>Filtered semantic search stays in one relational datastore alongside books, authors, users, and borrowings.</p></div></div></section>

      <section className="section production-section"><div className="production-copy"><div className="eyebrow">Production experience</div><h2>Fusefy (AI Armor)</h2><p>Enterprise AI governance and compliance platform delivered as an Atlassian Forge app inside Jira.</p><a className="button-secondary" href="/projects/fusefy">Explore the production case study <ArrowUpRight size={15} /></a></div><div className="production-list"><span><ShieldCheck size={17} /> Governance, compliance &amp; CSPM</span><span><Cloud size={17} /> AWS serverless infrastructure</span><span><FileSearch size={17} /> Bedrock retrieval &amp; document generation</span><span><Network size={17} /> React/TypeScript risk dashboards</span><span><BrainCircuit size={17} /> Model validation workflows</span></div></section>

      <section className="section" id="engineering"><div className="section-heading"><div><div className="eyebrow">AI engineering</div><h2>From architecture to deployment.</h2></div><p>Engineering capabilities grounded in the systems already built.</p></div><article className="about-panel engineering-panel"><p>LLM applications, RAG, embeddings, vector search, hybrid retrieval, AI agents, prompt engineering, AI evaluation, and grounded generation.</p><p>Python/FastAPI services, full-stack React and Next.js interfaces, and cloud deployment across AWS and GCP.</p><div className="stack-heading eyebrow">Tech stack</div><div className="stack-list">{Object.entries(stack).map(([category, technologies]) => <div key={category}><strong>{category}</strong><p>{technologies}</p></div>)}</div></article></section>

      <section className="section" id="experience"><div className="section-heading"><div><div className="eyebrow">Experience</div><h2>Software Engineer</h2></div><p>Emergere Computing Solutions · Coimbatore, India</p></div><article className="experience-card"><div className="experience-header"><div><div className="company">Emergere Computing Solutions</div><h3>Building AI governance products in a 25-engineer Agile/Scrum codebase.</h3></div><div className="period">FEB 2024 — PRESENT</div></div><ul><li>Built and maintained AWS serverless infrastructure for Fusefy (AI Armor).</li><li>Delivered 50+ reusable React/TypeScript UI components and full page modules across governance workflows.</li><li>Integrated Bedrock Knowledge Base retrieval and Step Function assessment workflows into compliance interfaces and document pipelines.</li><li>Built forecasting solutions integrating Python, GCP, and the OpenAI API for business analytics.</li></ul></article></section>

      <section className="section about-section" id="about"><div className="section-heading"><div><div className="eyebrow">About</div><h2>Why work with me?</h2></div></div><article className="about-panel about-statement"><p><strong>End-to-end AI engineering.</strong> I can take an AI idea from embeddings and retrieval to APIs, user interfaces, infrastructure, and deployment.</p><p><strong>Production mindset.</strong> I focus on building reliable AI systems with traceable results, sensible fallbacks, and the engineering details needed to make AI useful in real applications.</p><p><strong>Full-stack capability.</strong> I work across Python and FastAPI, React and Next.js, PostgreSQL and vector databases, AWS and GCP—connecting the AI layer with the product experience around it.</p></article></section>

      <section className="contact" id="contact"><div className="contact-inner"><div><div className="eyebrow">Contact</div><h2>Have an AI project in mind? Let&apos;s build it.</h2><div className="contact-links"><a href="mailto:navinsandhanaraj@gmail.com"><EmailIcon fontSize="small" /> navinsandhanaraj@gmail.com</a><a href="tel:+917825974556"><PhoneIcon fontSize="small" /> +91 78259 74556</a><a href="https://wa.me/917825974556" target="_blank" rel="noreferrer"><PhoneIcon fontSize="small" /> WhatsApp <ArrowUpRight size={14} /></a><a href="https://www.linkedin.com/in/sandhanaraj-navin-613822225/" target="_blank" rel="noreferrer"><LinkedInIcon fontSize="small" /> LinkedIn <ArrowUpRight size={14} /></a><a href="https://github.com/SandhanarajNavin2703" target="_blank" rel="noreferrer"><GitHubIcon fontSize="small" /> GitHub <ArrowUpRight size={14} /></a></div></div><form className="contact-form" onSubmit={handleContactSubmit}><label htmlFor="name">Name</label><input id="name" name="name" required placeholder="Your name" /><label htmlFor="email">Email</label><input id="email" name="email" type="email" required placeholder="you@example.com" /><label htmlFor="message">Project brief</label><textarea id="message" name="message" required rows="4" placeholder="What are you building?" /><button className="form-submit" type="submit">{submitted ? 'Message ready in WhatsApp' : 'Send via WhatsApp'} <ArrowUpRight size={15} /></button><a className="email-fallback" href="mailto:navinsandhanaraj@gmail.com?subject=AI%20project%20inquiry">Prefer email? Send a message directly.</a></form></div></section>
      <footer className="footer"><span>© 2026 Sandhanaraj Navin C</span><span>AI Engineer · LLM · RAG · AI Agents</span></footer>
    </main>
  );
}
