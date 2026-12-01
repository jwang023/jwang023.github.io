export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  type: "article" | "inproceedings" | "preprint" | "misc";
  status?: string;
  keywords: string[];
  bibtexKey: string;
  arxivId?: string;
  url?: string;
  doi?: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type Highlight = {
  value: string;
  label: string;
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
};

export type Profile = {
  name: string;
  title: string;
  affiliation: string;
  supervisor: string;
  supervisorUrl: string;
  location: string;
  email: string;
  websiteUrl: string;
  cvUrl: string;
  portraitUrl: string;
  portraitAlt: string;
  summary: string;
  nav: NavItem[];
  highlights: Highlight[];
  education: Education[];
  publications: Publication[];
};

export const profile: Profile = {
  name: "Jinxin Wang",
  title: "PhD Student in Mathematics",
  affiliation: "University of Ottawa",
  supervisor: "Prof. Raluca Balan",
  supervisorUrl: "https://uniweb.uottawa.ca/sites/Raluca-Balan",
  location: "Ottawa, Canada",
  email: "jwang023@uottawa.ca",
  websiteUrl: "https://your-domain.example",
  cvUrl: "/cv-placeholder.pdf",
  portraitUrl: "/profile.jpg",
  portraitAlt: "Profile photo for Jinxin Wang",
  summary:
    "I am a PhD student in mathematics interested in probability theory, especially stochastic analysis and stochastic partial differential equations. My PhD supervisor is Prof. Raluca Balan, and my work focuses on SPDE models such as the Hyperbolic Anderson Model, Parabolic Anderson Model, and KPZ equation driven by different types of noise.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Brief CV", href: "/brief-cv" },
    { label: "Publications", href: "/research" },
    { label: "Plog", href: "/plog" },
    { label: "Contact", href: "/contact" },
  ],
  highlights: [
    { value: "6", label: "Preprints" },
    { value: "SPDEs", label: "Current focus" },
    { value: "2025 Fall", label: "PhD started" },
  ],
  education: [
    {
      degree: "Doctor of Philosophy in Mathematics and Statistics",
      institution: "University of Ottawa",
      period: "2025 - Present",
    },
    {
      degree: "Master of Science in Mathematics and Applied Mathematics",
      institution: "University of Science and Technology of China",
      period: "2023 - 2025",
    },
    {
      degree: "Bachelor of Science in Mathematics and Applied Mathematics",
      institution: "University of Science and Technology of China",
      period: "2019 - 2023",
    },
  ],
  publications: [
    {
      title: "Exact exponential growth for one-dimensional wave equations with time-dependent potentials",
      authors: ["Raluca M. Balan", "Le Chen", "Jinxin Wang"],
      venue: "arXiv preprint",
      year: "2026",
      type: "preprint",
      status: "Preprint",
      keywords: [
        "Wave equation",
        "Time-dependent potential",
        "Exponential growth",
        "Variational formula",
      ],
      bibtexKey: "BCW26c",
      arxivId: "2611.38873",
      url: "https://arxiv.org/abs/2611.38873",
      doi: "10.48550/arXiv.2611.38873",
    },
    {
      title: "Exact super-exponential moment growth for the one-dimensional hyperbolic Anderson model: Skorohod regime",
      authors: ["Raluca M. Balan", "Le Chen", "Jinxin Wang"],
      venue: "arXiv preprint",
      year: "2026",
      type: "preprint",
      status: "Preprint",
      keywords: [
        "Hyperbolic Anderson model",
        "Skorohod solution",
        "Exact moment asymptotics",
        "Space-time colored noise",
      ],
      bibtexKey: "BCW26b",
      arxivId: "2611.37647",
      url: "https://arxiv.org/abs/2611.37647",
      doi: "10.48550/arXiv.2611.37647",
    },
    {
      title: "A functional central limit theorem for the KPZ equation with narrow wedge initial data",
      authors: ["Raluca M. Balan", "Le Chen", "Jinxin Wang"],
      venue: "arXiv preprint",
      year: "2026",
      type: "preprint",
      status: "Preprint",
      keywords: [
        "KPZ equation",
        "Narrow wedge initial data",
        "Functional central limit theorem",
        "Malliavin calculus",
      ],
      bibtexKey: "BCW26",
      arxivId: "2610.27219",
      url: "https://arxiv.org/abs/2610.27219",
      doi: "10.48550/arXiv.2610.27219",
    },
    {
      title: "Central Limit Theorem for Stochastic Nonlinear Heat Equation with Pure-Jump Lévy White Noise",
      authors: ["Matis Le Gall", "Jinxin Wang"],
      venue: "arXiv preprint",
      year: "2026",
      type: "preprint",
      status: "Preprint",
      keywords: [
        "Stochastic heat equation",
        "Pure-jump Lévy white noise",
        "Quantitative central limit theorem",
        "Functional central limit theorem",
      ],
      bibtexKey: "LW26",
      arxivId: "2609.29023",
      url: "https://arxiv.org/abs/2609.29023",
      doi: "10.48550/arXiv.2609.29023",
    },
    {
      title: "Gaussian fluctuations for the parabolic Anderson model with Lévy white noise",
      authors: ["Raluca M. Balan", "Matis Le Gall", "Jinxin Wang"],
      venue: "arXiv preprint",
      year: "2026",
      type: "preprint",
      status: "Preprint",
      keywords: [
        "Parabolic Anderson model",
        "Lévy white noise",
        "Gaussian fluctuations",
        "Functional limit theorem",
      ],
      bibtexKey: "BLW26",
      arxivId: "2607.02742",
      url: "https://arxiv.org/abs/2607.02742",
      doi: "10.48550/arXiv.2607.02742",
    },
    {
      title: "SPDEs with time-independent Lévy colored noise",
      authors: ["Raluca M. Balan", "Jinxin Wang"],
      venue: "arXiv preprint",
      year: "2026",
      type: "preprint",
      status: "Preprint",
      keywords: ["SPDEs", "Lévy colored noise", "Malliavin calculus"],
      bibtexKey: "BW26",
      arxivId: "2604.24914",
      url: "https://arxiv.org/abs/2604.24914",
      doi: "10.48550/arXiv.2604.24914",
    },
  ],
};
