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
  /** Optional extra line, e.g. the thesis. */
  note?: string;
};

/** Text with optional inline links: plain strings and { text, href } pieces. */
export type RichText = Array<string | { text: string; href: string }>;

/** One dated line on the Activities & Awards or Brief CV page. */
export type Entry = {
  kind?: string;
  title: string;
  titleHref?: string;
  detail?: RichText;
  date: string;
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
  /** Research areas shown as tags on the home page. */
  interests: string[];
  /** Newest first. */
  activities: Entry[];
  /** Newest first. */
  awards: Entry[];
  /** Newest first. */
  teaching: Entry[];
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
    { label: "Activities & Awards", href: "/activities" },
    { label: "Plog", href: "/plog" },
    { label: "Contact", href: "/contact" },
  ],
  // The preprint count on the home page is computed from `publications`.
  highlights: [
    { value: "SPDEs", label: "Current focus" },
    { value: "Fall 2025", label: "PhD started" },
  ],
  interests: [
    "Stochastic analysis",
    "SPDEs",
    "Malliavin calculus",
    "Anderson models",
    "KPZ equation",
    "Lévy noise",
  ],
  education: [
    {
      degree: "Doctor of Philosophy in Mathematics and Statistics",
      institution: "University of Ottawa",
      period: "2025 - Present",
    },
    {
      degree: "Master of Science in Probability Theory and Mathematical Statistics",
      institution: "University of Science and Technology of China",
      period: "2023 - 2025",
      note: "Thesis: Comparison theorems for stochastic differential equations (advisor: Tusheng Zhang)",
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
  activities: [
    {
      kind: "Organization",
      title: "Member of the Local Organizing Committee",
      detail: [
        { text: "Probability and AI 2027", href: "https://jwang023.github.io/probai2027/" },
        " workshop, University of Ottawa",
      ],
      date: "June 28–30, 2027",
    },
    {
      kind: "Talk",
      title: "Montreal Probability Student Research Day",
      detail: ["Université du Québec à Montréal (UQAM), Montréal"],
      date: "February 19, 2027",
    },
    {
      kind: "Poster",
      title: "A functional central limit theorem for the KPZ equation with narrow wedge initial data",
      titleHref: "https://arxiv.org/abs/2610.27219",
      detail: [
        "AARMS-CMS Student Poster Session, ",
        { text: "2026 CMS Winter Meeting", href: "https://winter26.cms.math.ca/" },
        ", Montréal",
      ],
      date: "December 11–14, 2026",
    },
    {
      kind: "Talk",
      title: "Young Researchers in Probability",
      detail: ["University of Ottawa, Ottawa"],
      date: "September 23, 2026",
    },
    {
      kind: "Mentoring",
      title: "Mentoring of undergraduate student Matis Le Gall",
      detail: [
        { text: "École Normale Supérieure Paris-Saclay", href: "https://ens-paris-saclay.fr/en" },
      ],
      date: "2026",
    },
  ],
  awards: [
    {
      kind: "Research award",
      title: "Mitacs Globalink Research Award",
      titleHref: "https://www.mitacs.ca/our-programs/globalink-research-award/",
      detail: [
        "Research visit to Auburn University, working with ",
        { text: "Professor Le Chen", href: "https://webhome.auburn.edu/~lzc0090/" },
        ", on a functional central limit theorem for the Kardar–Parisi–Zhang (KPZ) equation",
      ],
      date: "October 6 – December 9, 2026",
    },
    {
      kind: "Scholarship",
      title: "Doctoral Admission Scholarship",
      detail: ["University of Ottawa"],
      date: "2025 – 2029",
    },
    {
      kind: "Scholarship",
      title: "International Doctoral Scholarship",
      detail: ["University of Ottawa"],
      date: "2025 – 2029",
    },
    {
      kind: "Scholarship",
      title: "Graduate Academic Scholarship",
      detail: ["University of Science and Technology of China"],
      date: "2023 – 2025",
    },
  ],
  teaching: [
    {
      title: "Teaching Assistant, Math Help Centre",
      detail: ["University of Ottawa"],
      date: "Winter 2026",
    },
    {
      title: "Teaching Assistant, MAT 1320 Calculus I",
      detail: ["University of Ottawa"],
      date: "Fall 2025",
    },
    {
      title: "Teaching Assistant, Mathematical Analysis",
      detail: ["University of Science and Technology of China"],
      date: "Spring 2022 – Spring 2023",
    },
  ],
};
