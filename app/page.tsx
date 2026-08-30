"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Menu,
  Rocket,
  ShoppingBag,
  Sparkles,
  X,
  Zap
} from "lucide-react";

const projects = [
  {
    name: "African Ancestry",
    url: "https://africanancestry.com",
    category: "Shopify Commerce",
    accent: "violet",
    description:
      "A premium Shopify commerce experience focused on storytelling, product discovery and a polished conversion journey.",
    tags: ["Shopify", "Liquid", "Custom Theme", "UX"],
    number: "01"
  },
  {
    name: "Saunt Eyewear",
    url: "https://saunteyewear.com",
    category: "DTC / Fashion",
    accent: "orange",
    description:
      "A modern eyewear storefront with a product-first experience designed for fast browsing and strong visual merchandising.",
    tags: ["Shopify", "Liquid", "Responsive UI", "Performance"],
    number: "02"
  },
  {
    name: "All Real Nutrition",
    url: "https://allrealnutrition.com",
    category: "Health & Nutrition",
    accent: "green",
    description:
      "A conversion-focused Shopify storefront for a nutrition brand, balancing content, product education and commerce.",
    tags: ["Shopify", "Theme Dev", "Product UX", "Optimization"],
    number: "03"
  },
  {
    name: "Eat Lume",
    url: "https://www.eatlume.co",
    category: "Food & Beverage",
    accent: "blue",
    description:
      "A clean DTC experience built around product presentation, brand communication and a streamlined shopping flow.",
    tags: ["Shopify", "Liquid", "Custom Sections", "Mobile UX"],
    number: "04"
  },
  {
    name: "Peak State Hub",
    url: "https://peak-state-hub.myshopify.com",
    category: "Shopify Store",
    accent: "pink",
    description:
      "A Shopify storefront customized around the brand's merchandising and customer journey requirements.",
    tags: ["Shopify", "Liquid", "Theme Customization", "QA"],
    number: "05",
    password: "runtew"
  },
  {
    name: "Binaaya",
    url: "https://binaaya.com/",
    category: "DTC / E-commerce",
    accent: "gold",
    description:
      "A polished e-commerce storefront focused on product discovery, responsive shopping and a smooth customer journey.",
    tags: ["Shopify", "Liquid", "Responsive UI", "UX"],
    number: "06"
  }
];

const skills = [
  ["Shopify", "Liquid, Themes, Shopify Plus, CLI"],
  ["APIs", "Admin API, Storefront API, REST, GraphQL"],
  ["Frontend", "JavaScript, TypeScript, React, Next.js"],
  ["Backend", "Node.js, Express, Laravel, Remix"],
  ["Commerce", "Cart, variants, metafields, metaobjects"],
  ["Integrations", "ERP, third-party APIs, webhooks, automation"],
  ["Performance", "Core Web Vitals, PageSpeed, optimization"],
  ["Workflow", "Git, GitHub, Vercel, DigitalOcean, Cloudways"]
];

const services = [
  {
    icon: ShoppingBag,
    title: "Shopify Development",
    text: "Custom Shopify themes, sections, templates, product experiences and storefront functionality."
  },
  {
    icon: Code2,
    title: "Custom Shopify Apps",
    text: "Private/custom apps, Admin API, Storefront API, GraphQL, webhooks and business workflows."
  },
  {
    icon: Zap,
    title: "Performance",
    text: "PageSpeed improvements, asset optimization, Liquid cleanup and Core Web Vitals-focused fixes."
  },
  {
    icon: Rocket,
    title: "Integrations",
    text: "Connect Shopify with ERP, third-party services and internal systems through reliable APIs."
  }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState<string | null>(null);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <nav className="nav">
        <div className="container nav-inner">
          <button className="brand" onClick={() => go("home")} aria-label="Home">
            <span className="brand-mark">KJ</span>
            <span>Kalpesh Jain</span>
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {[
              ["work", "Work"],
              ["expertise", "Expertise"],
              ["about", "About"],
              ["contact", "Contact"]
            ].map(([id, label]) => (
              <button key={id} onClick={() => go(id)}>{label}</button>
            ))}
            <a
              className="nav-cta"
              href="mailto:your.email@example.com?subject=Shopify%20Project%20Inquiry"
            >
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>

          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-grid" />

        <div className="container hero-layout">

          {/* LEFT CONTENT */}
          <div className="hero-content">
            <div className="eyebrow">
              <span className="pulse" />
              AVAILABLE FOR NEW PROJECTS
            </div>

            <h1>
              I build Shopify
              <span className="gradient-text"> experiences</span>
              <br />
              that <em>perform.</em>
            </h1>

            <p className="hero-copy">
              Senior Shopify Developer specializing in custom storefronts,
              Shopify apps, integrations and high-performance e-commerce
              experiences.
            </p>

            <div className="hero-actions">
              <button className="primary-btn" onClick={() => go("work")}>
                View selected work <ArrowUpRight size={18} />
              </button>

              <button className="secondary-btn" onClick={() => go("contact")}>
                Get in touch
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <strong>20+</strong>
                <span>Client projects</span>
              </div>

              <div>
                <strong>6</strong>
                <span>Years web development</span>
              </div>

              <div>
                <strong>4+</strong>
                <span>Years Shopify</span>
              </div>
            </div>
          </div>

          {/* RIGHT PROFILE IMAGE */}
          <div className="hero-profile">
            <div className="profile-frame">
              <img
                src="/profile.png"
                alt="Kalpesh Jain - Senior Shopify Developer"
              />

              <div className="profile-badge">
                <span>SHOPIFY</span>
                <strong>DEVELOPER</strong>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section id="work" className="section work-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">SELECTED WORK</span>
              <h2>Projects that made it<br /><span className="muted">out of the browser.</span></h2>
            </div>
            <p>
              A selection from 20+ client projects across DTC, fashion,
              nutrition and commerce.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.accent}`} key={project.name}>
                <div className="project-visual">
                  <div className="visual-noise" />
                  <span className="project-number">{project.number}</span>
                  <div className="browser-window">
                    <div className="browser-top"><i /><i /><i /></div>
                    <div className="browser-body">
                      <div className="fake-line wide" />
                      <div className="fake-line" />
                      <div className="fake-product-row">
                        <div /><div /><div />
                      </div>
                    </div>
                  </div>
                  <span className="visual-label">SHOPIFY</span>
                </div>
                <div className="project-body">
                  <div className="project-meta"><span>{project.category}</span><span>{project.number}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-actions">
                    <a href={project.url} target="_blank" rel="noreferrer">
                      Visit live site <ExternalLink size={15} />
                    </a>
                    {project.password && (
                      <button onClick={() => setOpenProject(project.name)}>
                        Access details <ChevronDown size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="disclaimer">
            Client websites are shown for portfolio purposes. Ownership and branding remain with their respective clients.
          </p>
        </div>
      </section>

      <section id="expertise" className="section dark-section">
        <div className="container">
          <div className="section-head light">
            <div>
              <span className="section-kicker">WHAT I DO</span>
              <h2>From idea to<br /><span className="dim">production.</span></h2>
            </div>
            <p>I combine commerce thinking with hands-on development to turn requirements into maintainable Shopify solutions.</p>
          </div>
          <div className="services-grid">
            {services.map(({ icon: Icon, title, text }, i) => (
              <div className="service-card" key={title}>
                <div className="service-icon"><Icon size={22} /></div>
                <span className="service-index">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div className="skills-block">
            <div className="skill-title">
              <Sparkles size={18} />
              <span>CORE STACK</span>
            </div>
            <div className="skills-grid">
              {skills.map(([title, text]) => (
                <div className="skill" key={title}>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container about-grid">
          <div>
            <span className="section-kicker">ABOUT ME</span>
            <h2>Commerce problems<br /><span className="muted">meet clean code.</span></h2>
          </div>
          <div className="about-copy">
            <p className="lead">
              I&apos;m Kalpesh, a Shopify-focused full-stack developer who enjoys turning
              business requirements into scalable, high-performing digital commerce experiences.
            </p>
            <p>
              My work spans custom Shopify themes, Liquid, JavaScript, Shopify APIs,
              GraphQL, webhooks, custom applications, third-party integrations and
              performance optimization. I also work across React, Next.js, Node.js and Laravel
              when a project needs a deeper custom solution.
            </p>
            <div className="principles">
              <div><Check size={16} /><span>Business-first implementation</span></div>
              <div><Check size={16} /><span>Clean, maintainable code</span></div>
              <div><Check size={16} /><span>Responsive & performance-focused</span></div>
              <div><Check size={16} /><span>API-driven integrations</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container contact-inner">
          <div className="contact-kicker">HAVE A SHOPIFY PROJECT?</div>
          <h2>Let&apos;s build something<br /><span>worth clicking.</span></h2>
          <p>Tell me what you&apos;re building, what&apos;s not working, or what you want to improve.</p>
          <a className="primary-btn large" href="mailto:your.email@example.com?subject=Shopify%20Project%20Inquiry">
            <Mail size={18} /> Start a conversation <ArrowUpRight size={18} />
          </a>
          <div className="socials">
            <a href="https://www.linkedin.com/in/kalpesh-jain1508/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href="https://github.com/jainkalpesh1508" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          </div>
        </div>
      </section>

      <a
        className="whatsapp-float"
        href="https://wa.me/919898108366?text=Hi%20Kalpesh%2C%20I%20would%20like%20to%20discuss%20a%20Shopify%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Kalpesh on WhatsApp"
      >
        <span className="whatsapp-icon"> 
          <img src='./WhatsApp.avif' alt="WhatsApp Icon"></img>
        </span>
        <span className="whatsapp-tooltip">Chat on WhatsApp</span>
      </a>

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Kalpesh Jain</span>
          <span>Senior Shopify Developer</span>
        </div>
      </footer>

      {openProject && (
        <div className="modal-backdrop" onClick={() => setOpenProject(null)}>
          <div className="access-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpenProject(null)}><X size={18} /></button>
            <span className="section-kicker">PRIVATE PREVIEW</span>
            <h3>{openProject}</h3>
            <p>This storefront requires the client preview password.</p>
            <div className="password-box"><span>Password</span><code>runtew</code></div>
            <a className="primary-btn" href="https://peak-state-hub.myshopify.com" target="_blank" rel="noreferrer">
              Open storefront <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}
    </main>
  );
}
