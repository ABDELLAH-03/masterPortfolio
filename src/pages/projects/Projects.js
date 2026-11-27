import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import { Fade } from "react-reveal";
import { greeting } from "../../portfolio.js";
import "./Projects.css";
import card from "../../assets/images/card.jpeg";
import film from "../../assets/images/movie.jpeg";
import meteo from "../../assets/images/meteo.jpeg";
import cms from "../../assets/images/cms.webp";
import store from "../../assets/images/store.jpeg";

/* ── Projects data ─────────────────────────────────────────────────── */
const projectsData = [
  {
    id: 1,
    name: "Gestion de films",
    category: "Applications web",
    icon: "</>",
    iconGradient: "linear-gradient(135deg, #29b6f6, #0288d1)",
    liveUrl: "https://moviehub-ac.vercel.app/",
    githubUrl: "https://github.com/ABDELLAH-03/movies-app-",
    description:
      "Bibliothèque de films collaborative avec suivi en temps réel, développée avec React (Vite) et Tailwind CSS.",
    features: [
      "Suivi des films en temps réel",
      "Gestion collaborative de la bibliothèque",
      "Interface moderne et responsive avec Tailwind",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    screenshot: film,
  },
  {
    id: 2,
    name: "Application météo",
    category: "Applications web",
    icon: "☁",
    iconGradient: "linear-gradient(135deg, #4dd0e1, #00838f)",
    liveUrl: "",
    githubUrl: "https://github.com/ABDELLAH-03/meteo-app",
    description:
      "Application météo affichant les données en temps réel et les prévisions pour toute ville grâce à l’API OpenWeatherMap.",
    features: [
      "Données météo en temps réel via une API",
      "Recherche et prévisions pour plusieurs villes",
      "Icônes météo dynamiques",
    ],
    tags: ["React", "Node.js", "OpenWeatherMap API", "CSS3"],
    screenshot: meteo,
  },
  {
    id: 3,
    name: "Jeu de cartes multijoueur",
    category: "Applications web",
    icon: "🃏",
    iconGradient: "linear-gradient(135deg, #ab47bc, #6a1b9a)",
    liveUrl: "",
    githubUrl: "https://github.com/ABDELLAH-03/game",
    description:
      "Plateforme de jeu de cartes multijoueur en temps réel avec Node.js, Socket.io et React.",
    features: [
      "Parties entre joueurs en temps réel avec Socket.io",
      "Synchronisation de l’état du jeu",
      "Sessions des joueurs stockées dans MongoDB",
    ],
    tags: ["Node.js", "Socket.io", "React", "MongoDB"],
    screenshot: card,
  },
  {
    id: 4,
    name: "Mini CMS",
    category: "Applications web",
    icon: "≡",
    iconGradient: "linear-gradient(135deg, #ffb74d, #e65100)",
    liveUrl: "",
    githubUrl: "https://github.com/ABDELLAH-03/mini-cmsH",
    description:
      "Système de gestion de contenu avec éditeur de texte enrichi CKEditor, développé avec Laravel et SQLite.",
    features: [
      "Édition de texte enrichi avec CKEditor",
      "Tableau de bord d’administration et gestion du contenu",
      "Backend Laravel avec SQLite",
    ],
    tags: ["Laravel", "SQLite", "Tailwind CSS", "CKEditor"],
    screenshot: cms,
  },
  {
    id: 5,
    name: "Boutique e-commerce",
    category: "Applications web",
    icon: "🛒",
    iconGradient: "linear-gradient(135deg, #81c784, #2e7d32)",
    liveUrl: "",
    githubUrl: "https://github.com/ABDELLAH-03/marketplace",
    description:
      "Plateforme e-commerce complète : catalogue de produits, panier et authentification sécurisée par JWT.",
    features: [
      "Authentification sécurisée par JWT",
      "Catalogue de produits et gestion du panier",
      "Backend API REST avec Django",
    ],
    tags: ["Django", "React", "JWT", "REST API", "SQLite"],
    screenshot: store,
  },
];

/* ── ExternalLinkIcon ──────────────────────────────────────────────── */
function ExternalLinkIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

/* ── ScreenshotPlaceholder ─────────────────────────────────────────── */
function ScreenshotPlaceholder({ project }) {
  return (
    <div
      className="fp-screenshot"
      onClick={() => project.liveUrl && window.open(project.liveUrl, "_blank")}
    >
      <img
        src={project.screenshot}
        alt={project.name}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    </div>
  );
}

/* ── ProjectCard ───────────────────────────────────────────────────── */
function ProjectCard({ project, theme }) {
  const isDark =
    theme.body && (theme.body === "#1C1C1C" || theme.body.startsWith("#1"));

  return (
    <div
      className="fp-card"
      style={{
        backgroundColor: theme.highlight1,
        border: `1px solid ${
          isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"
        }`,
      }}
    >
      <ScreenshotPlaceholder project={project} />

      <div className="fp-card-body">
        <div className="fp-title-row">
          <div
            className="fp-icon-wrap"
            style={{ background: project.iconGradient }}
          >
            <span className="fp-icon-glyph">{project.icon}</span>
          </div>
          <div className="fp-title-text">
            <h3 className="fp-proj-name" style={{ color: theme.text }}>
              {project.name}
            </h3>
            <span
              className="fp-proj-cat"
              style={{ color: theme.accentColor || "#29b6f6" }}
            >
              {project.category}
            </span>
          </div>
          <div className="fp-ext-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-ext-btn"
                style={{ color: theme.secondaryText }}
                title="Démo en ligne"
              >
                <ExternalLinkIcon />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fp-ext-btn"
                style={{ color: theme.secondaryText }}
                title="GitHub"
              >
                <ExternalLinkIcon />
              </a>
            )}
          </div>
        </div>

        <p className="fp-description" style={{ color: theme.secondaryText }}>
          {project.description}
        </p>

        <div className="fp-features-label" style={{ color: theme.text }}>
          <span className="fp-features-icon">⊞</span> Fonctionnalités clés
        </div>
        <ul className="fp-features-list">
          {project.features.map((f, i) => (
            <li key={i} style={{ color: theme.secondaryText }}>
              <span
                className="fp-bullet"
                style={{ color: theme.accentColor || "#29b6f6" }}
              >
                ▸
              </span>
              {f}
            </li>
          ))}
        </ul>

        <div className="fp-tags-row">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="fp-tag"
              style={{
                color: theme.secondaryText,
                borderColor: isDark
                  ? "rgba(255,255,255,0.2)"
                  : "rgba(0,0,0,0.18)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main Projects page ────────────────────────────────────────────── */
class Projects extends Component {
  constructor(props) {
    super(props);
    this.state = { activeFilter: "All" };
  }

  render() {
    const theme = this.props.theme;
    const { activeFilter } = this.state;

    const filtered =
      activeFilter === "All"
        ? projectsData
        : projectsData.filter((p) => p.category === activeFilter);

    return (
      <div className="projects-main">
        <Header theme={theme} />

        {/* ── Page heading ── */}
        <div className="fp-heading-section">
          <Fade bottom duration={2000} distance="40px">
            <h1
              className="fp-main-title"
              style={{ color: theme.accentColor || "#29b6f6" }}
            >
              Projets phares
            </h1>
            <p
              className="fp-main-subtitle"
              style={{ color: theme.secondaryText }}
            >
              Une sélection de mes réalisations les plus marquantes
            </p>
          </Fade>
        </div>

        {/* ── Cards grid ── */}
        <div className="fp-grid">
          {filtered.map((project, i) => (
            <Fade
              key={project.id}
              bottom
              duration={1800}
              distance="40px"
              delay={i * 80}
            >
              <ProjectCard project={project} theme={theme} />
            </Fade>
          ))}
        </div>

        {/* ── More projects button ── */}
        <div className="fp-more-btn-wrap">
          <a
            className="fp-more-btn"
            href={greeting.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: theme.accentColor || "#29b6f6",
              color: "#fff",
            }}
          >
            Plus de projets
          </a>
        </div>

        <Footer theme={this.props.theme} onToggle={this.props.onToggle} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Projects;
