import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BrainCircuit, Cloud, Database, FileSearch, MapPin, Network, Search, ShieldCheck, Sparkles } from 'lucide-react';

const caseStudies = {
  'library-assistant': {
    eyebrow: 'Personal project · End-to-end RAG application',
    title: 'Library Assistant',
    summary: 'A book discovery platform that combines semantic retrieval, grounded generation, recommendations, and real catalog ingestion.',
    icon: Database,
    facts: ['FastAPI', 'PostgreSQL + pgvector', 'OpenAI', 'Next.js 16', 'React 19', 'Docker Compose'],
    sections: [
      ['Problem', 'Keyword search makes it difficult to discover books by meaning. Description quality varies across catalogs, and an assistant that cannot show its sources is difficult to trust.'],
      ['Solution', 'Built a full RAG pipeline that composes title, author, genre, and description text, embeds each record with OpenAI text-embedding-3-small, retrieves by cosine distance in pgvector, and returns source book IDs with every answer.'],
      ['Architecture', 'Open Library Subjects API provides catalog records and Google Books enriches descriptions. An idempotent ingestion flow stores relational book data and vectors together in PostgreSQL. FastAPI exposes search, recommendation, and assistant workflows to a Next.js frontend.'],
      ['Search and recommendations', 'Semantic search uses the shared embedding space for book-to-book and borrowing-history recommendations. Same-genre fallback handles unindexed records, while keyword search provides graceful degradation when no API key is configured.'],
    ],
  },
  fusefy: {
    eyebrow: 'Professional production work · Emergere Computing Solutions',
    title: 'Fusefy (AI Armor)',
    summary: 'Enterprise AI governance and compliance platform delivered as an Atlassian Forge app inside Jira.',
    icon: ShieldCheck,
    facts: ['AWS Lambda', 'DynamoDB', 'Step Functions', 'Bedrock', 'React', 'TypeScript', 'Atlassian Forge'],
    sections: [
      ['Product context', 'Fusefy helps organizations work through AI governance and compliance workflows, including frameworks, controls, assessments, AI use-case inventory, CSPM results, model validation, and policy generation.'],
      ['My contribution', 'Built and maintained AWS serverless infrastructure, delivered 50+ reusable React/TypeScript UI components and full page modules, and integrated team-built Bedrock Knowledge Base retrieval and Step Function assessment workflows.'],
      ['AI and security workflows', 'Built LLM-backed document generation with OpenAI GPT-5-mini, parameterized by industry, regulatory framework, and organizational maturity. Sole-authored a containerized multi-cloud CSPM scanner auditing AWS, Azure, and GCP for AI/ML security misconfigurations.'],
      ['Production collaboration', 'Contributed to production support, code reviews, and performance optimization across a 25-engineer codebase under Agile/Scrum delivery.'],
    ],
  },
  'campus-ai': {
    eyebrow: 'Project contribution · Agentic platform',
    title: 'CampusAI',
    summary: 'An agentic business-matching platform that routes user queries into eight distinct intents.',
    icon: BrainCircuit,
    facts: ['Next.js', 'Python', 'Google Gemini', 'Google ADK', 'Vertex AI Vector Search', 'Firestore', 'PostgreSQL'],
    sections: [
      ['Product context', 'CampusAI supports search, comparison, document generation, and additional business-matching intents through an agentic platform built on the Google Agent Development Kit.'],
      ['My contribution', 'Contributed across the stack to Next.js frontend features and Python backend APIs powering RAG semantic search and LLM reasoning.'],
      ['Data pipeline', 'Worked with a resume-processing pipeline using PyMuPDF and python-docx to feed structured candidate and business data into vector search.'],
      ['AI stack', 'Gemini 2.5 Flash and Pro provide reasoning while Vertex AI Vector Search supports semantic retrieval across structured platform data.'],
    ],
  },
  'forecasting-agent': {
    eyebrow: 'Project contribution · Business analytics',
    title: 'Sales Forecasting & Pricing Agent',
    summary: 'A conversational RAG interface for B2B pricing intelligence built around forecasting and explainability.',
    icon: Sparkles,
    facts: ['Python', 'XGBoost', 'LightGBM', 'Prophet', 'SHAP', 'ChromaDB', 'Gemini', 'React', 'GCP'],
    sections: [
      ['Product context', 'The solution combines demand forecasts, pricing recommendations, and conversational access to business analytics.'],
      ['My contribution', 'Built a forecasting agent combining Python ML models with a conversational RAG interface over ChromaDB and Gemini 2.5 Flash.'],
      ['Explainability', 'React dashboards visualize demand forecasts, SHAP-based feature explanations, and optimal pricing recommendations so model output can be examined in context.'],
      ['Engineering shape', 'The platform brings together statistical and machine-learning forecasting, retrieval, conversational interaction, and a visual decision-support layer.'],
    ],
  },
  'realtty-ai': {
    eyebrow: 'Project contribution · Real estate platform',
    title: 'RealttyAI',
    summary: 'A real estate platform connecting property discovery, lead capture, backend services, maps, and asset storage.',
    icon: MapPin,
    facts: ['Next.js', 'Python', 'PostgreSQL', 'Docker', 'GCS', 'Google Maps API', 'Zoho CRM'],
    sections: [
      ['Product context', 'RealttyAI brings property search and real estate workflows together in a full-stack platform.'],
      ['My contribution', 'Built the Next.js frontend with Zoho CRM lead capture, Google Maps property search, and GCS asset storage against a Python/PostgreSQL backend.'],
      ['Integrations', 'The platform connects customer relationship workflows, location-aware search, backend data, and cloud asset management.'],
      ['Engineering shape', 'The project demonstrates full-stack delivery across product UI, service integration, relational data, mapping, and cloud storage.'],
    ],
  },
};

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const study = caseStudies[slug] || caseStudies['library-assistant'];
  const Icon = study.icon;

  return (
    <main className="case-page">
      <nav className="case-nav"><Link href="/" className="back-link"><ArrowLeft size={16} /> Back to portfolio</Link><Link href="/#contact" className="nav-cta">Start a conversation</Link></nav>
      <header className="case-hero"><div className="eyebrow">{study.eyebrow}</div><div className="case-icon"><Icon size={34} /></div><h1>{study.title}</h1><p>{study.summary}</p><div className="tags">{study.facts.map((fact) => <span key={fact}>{fact}</span>)}</div></header>
      <section className="case-body">{study.sections.map(([heading, text]) => <article className="case-section" key={heading}><div className="eyebrow">{heading}</div><p>{text}</p></article>)}</section>
      <footer className="case-footer"><Link href="/" className="back-link"><ArrowLeft size={16} /> Return home</Link><Link href="/#contact" className="project-link">Start a conversation <ArrowUpRight size={15} /></Link></footer>
    </main>
  );
}

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}
