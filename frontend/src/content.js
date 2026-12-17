const L = (fr, en) => ({ fr, en });

export const contact = {
  email: "takamlandry1998@gmail.com",
  phone: "438 453-6440",
  phoneHref: "tel:+14384536440",
  linkedin: "https://www.linkedin.com/in/chris-landry-takam",
  linkedinLabel: "linkedin.com/in/chris-landry-takam",
  github: "https://github.com/Chrislandry98",
  githubLabel: "github.com/Chrislandry98",
  city: "Montréal, Québec",
};

export const ui = {
  nav: {
    profile: L("Profil", "Profile"),
    certs: L("Certifications", "Certifications"),
    projects: L("Projets", "Projects"),
    labs: L("Labs cyber", "Cyber labs"),
    experience: L("Parcours", "Experience"),
    contact: L("Contact", "Contact"),
  },
  status: L("Ouvert aux opportunités · Montréal", "Open to opportunities · Montréal"),
  role1: L("Analyste cybersécurité", "Cybersecurity analyst"),
  role2: L("Analyste technico-fonctionnel", "Technical-functional analyst"),
  heroIntro: L(
    "Je fais le lien entre les besoins des utilisateurs, les objectifs d'affaires et les équipes techniques — avec la sécurité comme fil conducteur.",
    "I bridge user needs, business goals and technical teams — with security as the common thread."
  ),
  ctaProjects: L("Voir mes projets", "See my projects"),
  ctaContact: L("Me contacter", "Contact me"),
  bilingual: L("Bilingue FR / EN", "Bilingual FR / EN"),
  scroll: L("Défiler", "Scroll"),
};

export const marquee = [
  "Confidentialité", "Intégrité", "Disponibilité", "Zero Trust", "Defense in depth",
  "ISO 27001", "NIST", "Loi 25", "BPMN", "UML", "BRD / FRD", "Analyse des besoins",
];

export const profile = {
  eyebrow: L("01 — Double profil", "01 — Dual profile"),
  title: L("Deux expertises, une même rigueur.", "Two areas of expertise, one standard of rigor."),
  pillars: [
    {
      id: "cyber",
      label: L("Cybersécurité", "Cybersecurity"),
      summary: L(
        "Analyste en cybersécurité, titulaire d'un certificat en analyse et cybersécurité opérationnelle de Polytechnique Montréal. Pratique avancée en analyse de trafic, détection et réponse aux incidents, analyse de journaux, durcissement de systèmes Linux et Windows, gestion des accès, modélisation des menaces et tests d'intrusion.",
        "Cybersecurity analyst holding a certificate in operational cybersecurity analysis from Polytechnique Montréal. Hands-on experience in network traffic analysis, incident detection and response, log analysis, Linux and Windows hardening, access management, threat modeling and penetration testing."
      ),
      points: [
        L("Principes : triade CIA, Zero Trust, Defense in depth", "Principles: CIA triad, Zero Trust, Defense in depth"),
        L("Normes : ISO 27001, NIST, Loi 25", "Standards: ISO 27001, NIST, Quebec Law 25"),
        L("SIEM & journaux : Splunk (SPL), Sysmon", "SIEM & logs: Splunk (SPL), Sysmon"),
        L("Réseau : Wireshark, tcpdump, pfSense, iptables, Syslog", "Network: Wireshark, tcpdump, pfSense, iptables, Syslog"),
        L("Offensif : Nmap, Nessus, Metasploit, Hashcat, John", "Offensive: Nmap, Nessus, Metasploit, Hashcat, John"),
        L("IAM : Active Directory, GPO, gestion Linux", "IAM: Active Directory, GPO, Linux user management"),
        L("Risques : Threat Modeling Tool, PESTEL, OWASP Top 10", "Risk: Threat Modeling Tool, PESTEL, OWASP Top 10"),
        L("Sensibilisation et vulgarisation", "Awareness and plain-language communication"),
      ],
    },
    {
      id: "functional",
      label: L("Analyse technico-fonctionnelle", "Technical-functional analysis"),
      summary: L(
        "Mon parcours combine administration TI, accompagnement client, analyse de besoins, documentation, modélisation de processus et participation à la conception de plateformes numériques — jusqu'à une architecture de microservices.",
        "My background combines IT administration, client support, requirements analysis, documentation, process modeling and contributing to the design of digital platforms — up to a microservices architecture."
      ),
      points: [
        L("Recueil, clarification et analyse des besoins", "Gathering, clarifying and analysing requirements"),
        L("BRD & FRD : besoins d'affaires et exigences fonctionnelles", "BRD & FRD: business and functional requirements"),
        L("Modélisation de processus BPMN et système UML", "BPMN process and UML system modeling"),
        L("Wireframes, sitemaps et parcours utilisateurs", "Wireframes, sitemaps and user journeys"),
        L("Coordination avec les équipes de développement", "Coordination with development teams"),
        L("Analyse de faisabilité et contraintes techniques", "Feasibility and technical constraint analysis"),
        L("Suivi avec Jira, Asana, Slack", "Tracking with Jira, Asana, Slack"),
        L("Accompagnement et soutien des utilisateurs", "User guidance and support"),
      ],
    },
  ],
  methodTitle: L("Ma démarche", "My approach"),
  method: [
    { t: L("Comprendre", "Understand"), d: L("Échanger avec les parties prenantes, clarifier le contexte, les irritants, les objectifs et les contraintes.", "Engage stakeholders, clarify context, pain points, goals and constraints.") },
    { t: L("Structurer", "Structure"), d: L("Organiser les besoins, distinguer attentes d'affaires et comportements du système, documenter les décisions.", "Organise needs, separate business expectations from system behaviour, document decisions.") },
    { t: L("Modéliser", "Model"), d: L("Représenter les processus et les interactions avec BPMN et UML lorsque c'est pertinent.", "Represent processes and interactions with BPMN and UML when relevant.") },
    { t: L("Collaborer", "Collaborate"), d: L("Faire le lien entre utilisateurs, clients et équipes techniques ; communiquer clairement les besoins.", "Connect users, clients and technical teams; communicate needs clearly.") },
    { t: L("Vérifier", "Verify"), d: L("Valider la cohérence entre le besoin exprimé, la solution conçue et le résultat attendu.", "Validate consistency between the stated need, the designed solution and the expected result.") },
  ],
};

export const certs = {
  eyebrow: L("02 — Certifications & formation", "02 — Certifications & education"),
  title: L("Des acquis certifiés.", "Certified credentials."),
  items: [
    { id: "comptia", code: "SEC+", name: "CompTIA Security+", issuer: "CompTIA", year: "2026", kind: L("Certification", "Certification"), tone: "emerald" },
    { id: "nacd", code: "NACD", name: "Cyber Risk Oversight in the Age of AI", issuer: "NACD", year: "2026", kind: L("Certification", "Certification"), tone: "cyan" },
    { id: "polytechnique", code: "POLY", name: L("Certificat en analyse et cybersécurité opérationnelle", "Certificate in Operational Cybersecurity Analysis"), issuer: "Polytechnique Montréal", year: L("Fin prévue déc. 2026", "Expected Dec. 2026"), kind: L("Moyenne 3,86 / 4,00 · 21 crédits", "GPA 3.86 / 4.00 · 21 credits"), tone: "amber" },
    { id: "supptic", code: "M2", name: L("Maîtrise en administration des réseaux et TI", "Master's in Network & IT Administration"), issuer: "SUP'PTIC, Yaoundé", year: "2015 – 2020", kind: L("Diplôme", "Degree"), tone: "zinc" },
  ],
};

export const projects = {
  eyebrow: L("03 — Projets", "03 — Projects"),
  title: L("Du besoin à la solution.", "From need to solution."),
  hint: L("Cliquez sur un projet pour le détail", "Click a project for details"),
  labels: {
    problem: L("Contexte", "Context"),
    contribution: L("Ma contribution", "My contribution"),
    solution: L("Solution & technique", "Solution & tech"),
    tools: L("Outils", "Tools"),
    status: L("Statut", "Status"),
  },
  items: [
    {
      id: "agrimind", year: "2026", name: "AgriMind AI",
      tagline: L("Intelligence agricole et résilience climatique — IA appliquée", "Agricultural intelligence and climate resilience — applied AI"),
      context: L("Projet AgriTech pour des producteurs en zones rurales à connectivité limitée : incertitude climatique, diagnostic des cultures, suivi de maturité et pertes après récolte.", "AgriTech project for producers in rural areas with limited connectivity: climate uncertainty, crop diagnosis, ripeness tracking and post-harvest losses."),
      contribution: [
        L("Collecte et compréhension des besoins des agriculteurs", "Gathering and understanding farmers' needs"),
        L("Conception de la solution d'IA selon les contraintes du terrain", "Designing the AI solution around field constraints"),
        L("Participation au développement de la solution et des modèles d'IA", "Contributing to the development of the solution and AI models"),
        L("Modélisation des processus avec BPMN", "Process modeling with BPMN"),
      ],
      solution: [
        L("Approche offline-first, traitement local sur mobile", "Offline-first approach, on-device processing"),
        L("Analyse d'images : diagnostic des cultures et maturité", "Image analysis: crop diagnosis and ripeness"),
        L("Modèles prédictifs pour l'estimation des rendements", "Predictive models for yield estimation"),
        L("Capteurs IoT et suivi des conditions de stockage", "IoT sensors and storage-condition monitoring"),
      ],
      tools: ["Python", "TensorFlow", "PyTorch", "OpenCV", "scikit-learn", "BPMN"],
      status: L("En cours — conception et développement de la solution IA", "In progress — AI solution design and development"),
    },
    {
      id: "tutorplatform", year: "2025", name: "TutorPlatform",
      tagline: L("Plateforme de mise en relation tuteurs-étudiants en microservices", "Tutor-student matching platform built on microservices"),
      context: L("Mettre en relation étudiants et tuteurs ; gérer comptes, disponibilités, réservations, séances, paiements et évaluations, avec un client impliqué dans les décisions.", "Connect students and tutors; manage accounts, availability, bookings, sessions, payments and reviews, with a client involved in design decisions."),
      contribution: [
        L("Échanges avec le client et analyse des besoins", "Client workshops and requirements analysis"),
        L("Définition du périmètre et des parcours utilisateurs", "Scope definition and user journeys"),
        L("Diagrammes UML, cas d'utilisation, sitemap et BPMN", "UML diagrams, use cases, sitemap and BPMN"),
        L("Conception d'une architecture à 11 microservices", "Designing an 11-microservice architecture"),
      ],
      solution: [
        L("Frontend Angular 18 · backend Spring Boot 3.3 / Java 21", "Angular 18 frontend · Spring Boot 3.3 / Java 21 backend"),
        L("PostgreSQL par service, Kafka, Redis", "PostgreSQL per service, Kafka, Redis"),
        L("Docker Compose — environnement local conteneurisé", "Docker Compose — containerised local environment"),
        L("Intégrations prévues : Stripe, Zoom, WebSockets", "Planned integrations: Stripe, Zoom, WebSockets"),
      ],
      tools: ["Angular", "Spring Boot", "Java", "Kafka", "Docker", "Jira", "Git"],
      status: L("En cours — conception terminée, frontend réalisé, microservices fonctionnels en local ; déploiement à venir", "In progress — design complete, frontend built, microservices running locally; deployment pending"),
    },
    {
      id: "trustfactory", year: "2022", name: "Trustfactory",
      tagline: L("Accompagnement de projets Web — briefs SEO, structuration, BRD / FRD", "Web project support — SEO briefs, site structure, BRD / FRD"),
      context: L("Demandes de refonte ou d'amélioration de sites Web : comprendre les attentes des clients et préparer des briefs pour l'équipe contenu et SEO.", "Website redesign and improvement requests: understand client expectations and prepare briefs for the content and SEO team."),
      contribution: [
        L("Échanges clients sur les objectifs de refonte", "Client discussions on redesign goals"),
        L("Analyse de la structure existante et des besoins de contenu", "Analysis of existing structure and content needs"),
        L("Rédaction de briefs SEO et de la documentation", "Writing SEO briefs and documentation"),
        L("Pages à créer, modifier ou réorganiser", "Identifying pages to create, edit or reorganise"),
      ],
      solution: [
        L("En amont : contact client, analyse des besoins", "Upstream: client contact, needs analysis"),
        L("Formulation et documentation des exigences", "Requirements formulation and documentation"),
        L("Suivi avec l'équipe contenu / SEO", "Follow-up with the content / SEO team"),
      ],
      tools: ["Ahrefs", "Surfer SEO", "Asana", "SharePoint", "Slack", "Excel"],
      status: L("Mandats clients", "Client engagements"),
    },
    {
      id: "shoppy", year: "2020", name: "Shoppy Marketspace",
      tagline: L("Startup Novobyte — administration fonctionnelle d'une plateforme en production", "Novobyte startup — functional administration of a live platform"),
      context: L("Plateforme de commerce en ligne en production permettant aux clients de gérer leur présence commerciale et leurs vitrines Web.", "Live e-commerce platform letting clients manage their online business presence and storefronts."),
      contribution: [
        L("Recueil des besoins clients et transmission aux développeurs", "Gathering client needs and relaying them to developers"),
        L("Wireframes, sitemaps et analyses marketing", "Wireframes, sitemaps and marketing analyses"),
        L("Mise à jour des produits et contenus des vitrines", "Updating storefront products and content"),
        L("Études de faisabilité et modélisation BPMN", "Feasibility studies and BPMN modeling"),
      ],
      solution: [
        L("Accompagnement et soutien des clients", "Client onboarding and support"),
        L("Amélioration de la présentation des vitrines", "Improving storefront presentation"),
        L("Coordination avec l'équipe de développement", "Coordination with the development team"),
      ],
      tools: ["Figma", "WordPress", "StarUML", "Jira", "Slack", "Excel"],
      status: L("Expérience professionnelle — plateforme en production", "Professional experience — live platform"),
    },
    {
      id: "lidms", year: "2018", name: "LiDMS",
      tagline: L("Licence Document Management System — digitalisation des demandes de licences télécom", "Licence Document Management System — digitising telecom licence requests"),
      context: L("Le traitement papier des demandes de licences (opérateurs, ART, MINPOSTEL au Cameroun) entraînait délais, déplacements et manque de traçabilité.", "Paper-based licence processing (operators, ART, MINPOSTEL in Cameroon) caused delays, repeated trips and poor traceability."),
      contribution: [
        L("Étude marketing, analyse du contexte et des besoins", "Market study, context and needs analysis"),
        L("Architecture de la solution et faisabilité technique", "Solution architecture and technical feasibility"),
        L("Élaboration du business plan", "Business plan development"),
        L("Modélisation des processus BPMN", "BPMN process modeling"),
      ],
      solution: [
        L("Portail Web sécurisé de dépôt et suivi des demandes", "Secure web portal to submit and track requests"),
        L("Application agents : examen, annotation, validation", "Agent app: review, annotation, validation"),
        L("Codes QR sécurisés pour le suivi mobile", "Secure QR codes for mobile tracking"),
      ],
      tools: ["BPMN", "UML", L("Étude de faisabilité", "Feasibility study"), "Business plan"],
      status: L("Projet académique de fin d'études en équipe — resté au stade de proposition de conception", "Team capstone project — remained at the design-proposal stage"),
    },
  ],
};

export const labs = {
  eyebrow: L("04 — Labs cybersécurité", "04 — Cybersecurity labs"),
  title: L("Polytechnique Montréal, en pratique.", "Polytechnique Montréal, hands-on."),
  sub: L("Projets académiques — Certificat en analyse et cybersécurité opérationnelle", "Academic projects — Certificate in Operational Cybersecurity Analysis"),
  items: [
    { id: "pentest-windows", cat: L("Offensif", "Offensive"), title: L("Test d'intrusion — environnement Windows", "Penetration test — Windows environment"), desc: L("Chaîne d'attaque complète : reconnaissance Nmap, élévation de privilèges par DLL hijacking, capture d'identifiants (Responder), extraction LSASS, craquage hors ligne, mouvement latéral.", "Full attack chain: Nmap recon, DLL-hijacking privilege escalation, credential capture (Responder), LSASS extraction, offline cracking, lateral movement."), tools: ["Nmap", "Responder", "Hashcat", "John", "PsExec", "Metasploit"] },
    { id: "osint-nessus", cat: L("Reconnaissance", "Recon"), title: L("OSINT et analyse de vulnérabilités", "OSINT and vulnerability analysis"), desc: L("Cartographie d'empreinte numérique d'un domaine et balayage de vulnérabilités, priorisation par score CVSS.", "Digital-footprint mapping of a domain and vulnerability scanning, prioritised by CVSS score."), tools: ["SpiderFoot", "Maltego", "Nessus"] },
    { id: "eternalblue", cat: L("Offensif", "Offensive"), title: L("Simulation d'attaque — TryHackMe", "Attack simulation — TryHackMe"), desc: L("Compromission de deux machines via EternalBlue (MS17-010), énumération post-exploitation et élévation de privilèges.", "Compromise of two machines via EternalBlue (MS17-010), post-exploitation enumeration and privilege escalation."), tools: ["Metasploit", "SMB", "MS17-010"] },
    { id: "hardening", cat: L("Défensif", "Defensive"), title: L("Durcissement Linux & Windows Server", "Linux & Windows Server hardening"), desc: L("Audits et remédiations de type CIS Benchmark sur Rocky Linux 9 et Windows Server 2019 : mises à jour, services, pare-feu, SSH, routage IP.", "CIS Benchmark-style audits and remediation on Rocky Linux 9 and Windows Server 2019: updates, services, firewall, SSH, IP routing."), tools: ["CIS", "firewalld", "sshd_config", "GPO"] },
    { id: "traffic", cat: L("Forensique", "Forensics"), title: L("Trafic réseau & canaux cachés", "Network traffic & covert channels"), desc: L("Analyse de trames NAT, TCP/DNS/HTTP/TLS ; détection de tunnels ICMP et DNS/FTP utilisés comme C2, extraction de preuves numériques.", "Frame analysis (NAT, TCP/DNS/HTTP/TLS); detection of ICMP and DNS/FTP tunnels used as C2, digital evidence extraction."), tools: ["Wireshark", "tcpdump"] },
    { id: "siem", cat: L("Défensif", "Defensive"), title: L("Analyse de journaux & détection (SIEM)", "Log analysis & detection (SIEM)"), desc: L("Requêtes SPL pour identifier des attaques par force brute et des IP sources anormalement actives dans un grand volume de journaux.", "SPL queries to identify brute-force attacks and abnormally active source IPs across large log volumes."), tools: ["Splunk", "SPL", "Sysmon"] },
    { id: "threat-model", cat: L("Gouvernance", "Governance"), title: L("Modélisation des menaces — vote électronique", "Threat modeling — e-voting system"), desc: L("Diagrammes de flux de données, limites de confiance, identification et priorisation des menaces.", "Data-flow diagrams, trust boundaries, threat identification and prioritisation."), tools: ["MS Threat Modeling Tool", "DFD"] },
    { id: "appsec-db", cat: L("AppSec", "AppSec"), title: L("Sécurité applicative & bases de données", "Application & database security"), desc: L("Analyse de sécurité d'une base SQL Server : arbres d'attaque, OWASP Top 10, classification et masquage de données.", "Security analysis of a SQL Server database: attack trees, OWASP Top 10, data classification and masking."), tools: ["SQL Server", "OWASP Top 10"] },
    { id: "risk", cat: L("Gouvernance", "Governance"), title: L("Évaluation des risques de l'information", "Information security risk assessment"), desc: L("Analyse PESTEL, classification des actifs informationnels et plan de traitement des risques pour une plateforme fictive.", "PESTEL analysis, information asset classification and risk treatment plan for a fictional platform."), tools: ["PESTEL", "ISO 27001", "NIST"] },
  ],
};

export const experience = {
  eyebrow: L("05 — Parcours", "05 — Experience"),
  title: L("Expérience terrain.", "Field experience."),
  items: [
    { id: "racc", period: L("Depuis oct. 2026", "Since Oct. 2026"), role: L("Bénévole — Réseau d'Assistance Cybercitoyen (RACc)", "Volunteer — Cyber-Citizen Assistance Network (RACc)"), org: "IMC2 — Institut multidisciplinaire en cybersécurité et cyberrésilience", bullets: [L("Accompagnement des OBNL et organismes communautaires", "Supporting non-profits and community organisations"), L("Audit et gestion des risques ; sensibilisation et amélioration de la posture de cybersécurité", "Risk audit and management; awareness and cybersecurity posture improvement")] },
    { id: "sofot", period: L("Déc. 2022 – avr. 2025", "Dec. 2022 – Apr. 2025"), role: L("Technicien systèmes et réseaux", "Systems & network technician"), org: "Sofot BTP Sarl, Cameroun", bullets: [L("Soutien informatique sur place : diagnostic matériel, logiciel et réseau (TCP/IP, VPN, Wi-Fi)", "On-site IT support: hardware, software and network diagnosis (TCP/IP, VPN, Wi-Fi)"), L("Déploiement des postes via MECM et Microsoft Intune ; comptes et GPO sous Active Directory", "Workstation deployment via MECM and Microsoft Intune; AD accounts and GPOs"), L("Accueil TI des nouveaux employés et suivi des incidents dans ServiceNow", "IT onboarding of new employees and incident tracking in ServiceNow")] },
    { id: "shoppy-exp", period: L("Avr. 2020 – mai 2022", "Apr. 2020 – May 2022"), role: L("Technicien de support et infrastructure", "Support & infrastructure technician"), org: "Shoppy Marketspace, Cameroun", bullets: [L("Soutien technique de niveaux 1 et 2", "Tier 1 and 2 technical support"), L("Configuration et entretien des postes et des accès Microsoft 365", "Workstation and Microsoft 365 access configuration and maintenance"), L("Administration fonctionnelle de la plateforme et relation client", "Functional platform administration and client relations")] },
  ],
  skillsTitle: L("Technologies & outils", "Technologies & tools"),
  skills: [
    { g: L("Développement", "Development"), v: "Java · Spring Boot · Angular · Python · APIs" },
    { g: L("Données & intégration", "Data & integration"), v: "SQL · PostgreSQL · MySQL · Kafka · Redis" },
    { g: L("Environnements", "Environments"), v: "Docker Compose · Git/GitHub · Linux · Windows Server" },
    { g: L("Réseaux & sécurité", "Networks & security"), v: "Active Directory · GPO · BGP/OSPF · Wazuh · Splunk · pfSense" },
    { g: L("Intelligence artificielle", "Artificial intelligence"), v: "TensorFlow · PyTorch · OpenCV · scikit-learn" },
    { g: L("Collaboration", "Collaboration"), v: "Jira · Asana · Slack · ServiceNow · Microsoft 365" },
  ],
};

export const contactCopy = {
  eyebrow: L("06 — Contact", "06 — Contact"),
  title: L("Travaillons ensemble.", "Let's work together."),
  sub: L(
    "Je souhaite mettre à profit mon double profil dans une équipe où il faut comprendre les besoins, sécuriser les systèmes et faire évoluer les solutions numériques.",
    "I'm looking to bring my dual profile to a team that needs to understand requirements, secure systems and evolve digital solutions."
  ),
  phone: L("Téléphone", "Phone"),
  email: L("Courriel", "Email"),
  location: L("Localisation", "Location"),
  hobbies: L("Hors écran : basketball et arts créatifs", "Off screen: basketball and creative arts"),
  rights: L("Tous droits réservés", "All rights reserved"),
};
