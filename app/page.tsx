"use client";

import { useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowDown,
  faArrowRight,
  faBars,
  faBrain,
  faChartLine,
  faCheck,
  faChevronRight,
  faCode,
  faDatabase,
  faEye,
  faFingerprint,
  faGlobe,
  faGraduationCap,
  faLock,
  faMoon,
  faNetworkWired,
  faPlus,
  faSatelliteDish,
  faShieldHalved,
  faSun,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

type ProjectCategory = "Cyber" | "Data" | "IA" | "À venir";

type Project = {
  number: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  status: string;
  statusType: "done" | "progress" | "future";
  tags: string[];
  accent: "mint" | "violet" | "blue" | "amber";
  icon: typeof faShieldHalved;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Supervision d’une infrastructure SI",
    summary:
      "Mise sous surveillance de serveurs Windows, ESXi et NAS avec tableaux de bord, alertes et contrôles de disponibilité.",
    category: "Cyber",
    status: "Mission réalisée",
    statusType: "done",
    tags: ["Nagios XI", "SNMP", "NCPA", "Monitoring"],
    accent: "mint",
    icon: faSatelliteDish,
  },
  {
    number: "02",
    title: "Laboratoire réseau sécurisé",
    summary:
      "Architecture virtualisée avec FortiGate, routage Windows Server et politiques de filtrage pour expérimenter la défense en profondeur.",
    category: "Cyber",
    status: "Lab technique",
    statusType: "done",
    tags: ["FortiGate", "VMware", "Windows Server", "SD-WAN"],
    accent: "violet",
    icon: faNetworkWired,
  },
  {
    number: "03",
    title: "Prévision financière pour l’agriculture",
    summary:
      "Concept de modèle croisant inflation, climat et facteurs de production pour aider à anticiper les risques de rendement.",
    category: "IA",
    status: "Concept en développement",
    statusType: "progress",
    tags: ["Python", "Séries temporelles", "Data", "IA"],
    accent: "blue",
    icon: faBrain,
  },
  {
    number: "04",
    title: "Détection d’anomalies financières",
    summary:
      "Future étude de cas consacrée à l’identification de transactions atypiques et à la visualisation des signaux de fraude.",
    category: "À venir",
    status: "Prochaine réalisation",
    statusType: "future",
    tags: ["SQL", "Python", "Power BI", "Fraud analytics"],
    accent: "amber",
    icon: faFingerprint,
  },
  {
    number: "05",
    title: "Agent IA de veille d’opportunités",
    summary:
      "Espace réservé à un agent capable de rechercher, qualifier et centraliser les opportunités pertinentes dans un tableau de suivi.",
    category: "À venir",
    status: "Projet planifié",
    statusType: "future",
    tags: ["Agents IA", "API", "Automatisation", "Excel"],
    accent: "mint",
    icon: faGlobe,
  },
];

const expertise = [
  {
    index: "01",
    icon: faShieldHalved,
    title: "Cybersécurité",
    intro: "Sécuriser, surveiller et traduire le risque technique en actions concrètes.",
    skills: ["GRC & analyse de risques", "Monitoring & réponse à incident", "FortiGate, Wireshark, SIEM", "Sécurité réseau & systèmes"],
    color: "mint",
  },
  {
    index: "02",
    icon: faChartLine,
    title: "Analyse de données",
    intro: "Structurer les données et construire des analyses utiles à la décision.",
    skills: ["Python, R & SQL", "Power BI, Tableau & Excel", "Statistiques & visualisation", "APIs & préparation de données"],
    color: "violet",
  },
  {
    index: "03",
    icon: faBrain,
    title: "Intelligence artificielle",
    intro: "Explorer des solutions responsables pour la fraude, le risque et la prévision.",
    skills: ["Fondamentaux du machine learning", "Automatisation & agents IA", "Détection d’anomalies", "Gouvernance des modèles"],
    color: "blue",
  },
];

const filters = ["Tous", "Cyber", "Data", "IA", "À venir"] as const;

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tous");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("peace-portfolio-theme", theme);
  }, [theme]);

  const visibleProjects = useMemo(() => {
    if (filter === "Tous") return projects;
    if (filter === "Data") return projects.filter((project) => project.category === "Data" || project.tags.includes("Data"));
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3600);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="Retour à l’accueil" onClick={closeMenu}>
          <span className="brand-mark">PF</span>
          <span className="brand-name">Peace Folly</span>
        </a>

        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navigation principale">
          <a href="#accueil" onClick={closeMenu}>Accueil</a>
          <a href="#expertise" onClick={closeMenu}>Expertise</a>
          <a href="#projets" onClick={closeMenu}>Projets</a>
          <button className="nav-contact" onClick={() => { closeMenu(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}>
            Contact <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} />
          </button>
          <button className="menu-button" aria-label="Ouvrir le menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
        </div>
      </header>

      <section className="hero section" id="accueil">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="status-dot" /> Disponible pour de nouvelles opportunités</div>
          <p className="hero-kicker">Cybersécurité <span>/</span> Data <span>/</span> Intelligence artificielle</p>
          <h1>Transformer le risque<br />en <em>confiance</em> numérique.</h1>
          <p className="hero-intro">
            Je suis <strong>Peace Folly</strong>, un profil hybride basé au Bénin. J’allie sécurité des systèmes, analyse de données et IA pour concevoir des solutions fiables, utiles et responsables.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#projets">Découvrir mes projets <FontAwesomeIcon icon={faArrowDown} /></a>
            <button className="text-button" onClick={() => showNotice("Ajoutez ici votre CV final pour activer le téléchargement.")}>Mon CV <FontAwesomeIcon icon={faArrowRight} /></button>
          </div>
          <div className="trust-row" aria-label="Certifications et formations">
            <span><FontAwesomeIcon icon={faCheck} /> ISC2 CC</span>
            <span><FontAwesomeIcon icon={faCheck} /> Fortinet FCA</span>
            <span><FontAwesomeIcon icon={faGraduationCap} /> Her CyberTracks</span>
          </div>
        </div>

        <div className="hero-visual reveal delay-1" aria-label="Les trois domaines d’expertise de Peace Folly">
          <div className="signal-card">
            <div className="signal-topline">
              <span>PROFIL HYBRIDE</span>
              <span className="signal-live"><i /> LIVE</span>
            </div>
            <div className="orbit">
              <div className="orbit-ring ring-one" />
              <div className="orbit-ring ring-two" />
              <div className="orbit-ring ring-three" />
              <div className="core"><span>PF</span><small>TRUST<br />ENGINE</small></div>
              <div className="orbit-node node-cyber"><FontAwesomeIcon icon={faLock} /><span>CYBER</span></div>
              <div className="orbit-node node-data"><FontAwesomeIcon icon={faDatabase} /><span>DATA</span></div>
              <div className="orbit-node node-ai"><FontAwesomeIcon icon={faBrain} /><span>IA</span></div>
            </div>
            <div className="signal-footer">
              <div><span className="mini-label">FOCUS</span><strong>Risk · Fraud · Trust</strong></div>
              <div className="signal-bars"><i /><i /><i /><i /><i /></div>
            </div>
          </div>
          <span className="floating-tag tag-one">01° CYBER</span>
          <span className="floating-tag tag-two">02° DATA</span>
          <span className="floating-tag tag-three">03° AI</span>
        </div>

        <a className="scroll-cue" href="#expertise" aria-label="Faire défiler vers l’expertise"><span>SCROLL</span><FontAwesomeIcon icon={faArrowDown} /></a>
      </section>

      <section className="expertise section" id="expertise">
        <div className="section-heading reveal">
          <div>
            <span className="section-number">01 / EXPERTISE</span>
            <h2>Trois disciplines.<br /><em>Une même vision.</em></h2>
          </div>
          <p>Construire la confiance numérique en reliant la technique, les données et les enjeux métier.</p>
        </div>

        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <article className={`expertise-card ${item.color} reveal delay-${index + 1}`} key={item.title}>
              <div className="card-top">
                <span className="card-index">{item.index}</span>
                <span className="expertise-icon"><FontAwesomeIcon icon={item.icon} /></span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.intro}</p>
              <ul>
                {item.skills.map((skill) => <li key={skill}><FontAwesomeIcon icon={faChevronRight} />{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="tools-strip reveal">
          <span>OUTILS & TECHNOLOGIES</span>
          <div>
            {["Python", "SQL", "Power BI", "FortiGate", "Nagios XI", "Linux", "Wireshark", "Tableau", "VMware"].map((tool) => <b key={tool}>{tool}</b>)}
          </div>
        </div>
      </section>

      <section className="projects section" id="projets">
        <div className="section-heading reveal">
          <div>
            <span className="section-number">02 / PROJETS</span>
            <h2>Expériences concrètes.<br /><em>Idées en mouvement.</em></h2>
          </div>
          <p>Des réalisations techniques, des concepts à impact et des espaces déjà prêts pour les prochains cas d’étude.</p>
        </div>

        <div className="filter-row reveal" role="group" aria-label="Filtrer les projets">
          {filters.map((item) => (
            <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>
              {item}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className={`project-card ${project.accent} ${project.statusType === "future" ? "is-future" : ""}`} key={project.number}>
              <div className="project-header">
                <span className="project-number">{project.number}</span>
                <span className={`project-status ${project.statusType}`}><i />{project.status}</span>
              </div>
              <div className="project-icon"><FontAwesomeIcon icon={project.icon} /></div>
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <button className="project-link" onClick={() => showNotice(project.statusType === "future" ? "Cet emplacement accueillera bientôt le cas d’étude complet." : "Ajoutez ici les captures, résultats et liens du cas d’étude.")}>
                {project.statusType === "future" ? "Emplacement réservé" : "Voir le cas d’étude"}
                <FontAwesomeIcon icon={project.statusType === "future" ? faPlus : faArrowRight} />
              </button>
            </article>
          ))}
        </div>

        <div className="contact-card reveal" id="contact">
          <div className="contact-copy">
            <span className="section-number">03 / CONTACT</span>
            <h2>Construisons des solutions<br /><em>qui inspirent confiance.</em></h2>
            <p>Cybersécurité, data, IA, GRC ou lutte contre la fraude : je suis ouverte aux stages, missions et collaborations à impact.</p>
          </div>
          <div className="contact-actions">
            <button className="primary-button" onClick={() => showNotice("Ajoutez votre adresse e-mail professionnelle pour activer ce bouton.")}>Me contacter <FontAwesomeIcon icon={faArrowRight} /></button>
            <div className="social-row">
              <button aria-label="Profil LinkedIn" onClick={() => showNotice("https://www.linkedin.com/in/peace-nativite-folly-675ab220b/")}><a href="https://www.linkedin.com/in/peace-nativite-folly-675ab220b/"><FontAwesomeIcon icon={faLinkedinIn} /></a></button>
              <button aria-label="Profil GitHub" onClick={() => showNotice("https://github.com/Nati-99")}><a href="https://github.com/Nati-99"><FontAwesomeIcon icon={faGithub} /></a></button>
              <button aria-label="Ajouter le portfolio technique" onClick={() => showNotice("Cet espace peut accueillir un lien professionnel supplémentaire.")}><FontAwesomeIcon icon={faCode} /></button>
            </div>
          </div>
          <span className="contact-watermark">PF</span>
        </div>
      </section>

      <footer>
        <div className="brand"><span className="brand-mark">PF</span><span className="brand-name">Peace Folly</span></div>
        <p>Cybersécurité · Data · Intelligence artificielle</p>
        <a href="#accueil">Retour en haut <FontAwesomeIcon icon={faArrowDown} /></a>
      </footer>

      <div className={notice ? "toast is-visible" : "toast"} role="status" aria-live="polite">
        <FontAwesomeIcon icon={faEye} />
        <span>{notice}</span>
      </div>
    </main>
  );
}
