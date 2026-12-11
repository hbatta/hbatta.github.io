export const profile = {
  name: 'Hari Narayana Batta',
  title: 'Software Engineer',
  tagline:
    'Building scalable systems and crafting elegant solutions at AWS. Passionate about distributed systems, AI, and clean code.',
  email: 'harinarayanabatta@gmail.com',
  github: 'https://github.com/hbatta/',
  linkedin: 'https://www.linkedin.com/in/harinarayanabatta/',
  spotify: 'https://open.spotify.com/user/31zxiiotptio27svdqqazqb2znqi',
  resumeSummary:
    'Software Development Engineer with 4+ years of experience at Amazon Web Services, specializing in distributed systems, serverless architectures, and AI-powered developer tools. Strong technical background in Java, Python, and AWS services with a track record of building scalable solutions and leading cross-team initiatives.',
};

export const skills = {
  languages: 'Java, Python, TypeScript, JavaScript',
  aws: 'Lambda, DynamoDB, S3, API Gateway, CloudFormation, Glue',
  technologies: 'Machine Learning, Distributed Systems, React, Django, Flask, Docker, CI/CD',
};

export const experiences = [
  {
    role: 'Software Development Engineer II',
    organization: 'Amazon Web Services (AWS)',
    url: 'https://aws.amazon.com/',
    shortDate: "Jul '21 – Present",
    fullDate: 'Jul 2021 – Present',
    location: 'Seattle WA',
    subRoles: [
      {
        team: 'AWS Glue',
        shortPeriod: "Aug '25 – Present",
        fullPeriod: 'Aug 2025 – Present',
        summary:
          'Building scalable distributed systems for serverless data integration, ETL workloads, and data catalog services.',
        bullets: [
          'Building scalable distributed systems for serverless data integration, ETL workloads, and data catalog services.',
        ],
      },
      {
        team: 'Amazon Q Developer (KIRO)',
        shortPeriod: "Aug '24 – Aug '25",
        fullPeriod: 'Aug 2024 – Aug 2025',
        summary:
          'Developed features for AI-powered coding assistant including code generation, inline suggestions, security scanning, and chat-based assistance. Improved AI models and infrastructure for developer productivity tools.',
        bullets: [
          'Developed features for AI-powered coding assistant including code generation, inline suggestions, security scanning, and chat-based assistance.',
          'Improved AI models and infrastructure for developer productivity tools.',
        ],
      },
      {
        team: 'AWS AppFabric',
        shortPeriod: "Jul '21 – Jul '24",
        fullPeriod: 'Jul 2021 – Jul 2024',
        summary:
          'Started as SDE I, promoted to SDE II. Designed and implemented APIs, data ingestion pipelines, and integration frameworks for SaaS application connectivity. Led initiatives to improve service reliability and customer experience.',
        bullets: [
          'Started as SDE I, promoted to SDE II.',
          'Designed and implemented APIs, data ingestion pipelines, and integration frameworks for SaaS application connectivity.',
          'Led initiatives to improve service reliability and customer experience.',
        ],
      },
    ],
    technologies:
      'Java, Python, TypeScript, AWS Services (Lambda, DynamoDB, S3, API Gateway), Machine Learning, Distributed Systems',
  },
  {
    role: 'Python Developer',
    organization: 'George Mason University',
    url: 'https://www2.gmu.edu/',
    shortDate: "Aug '20 – Dec '20",
    fullDate: 'Aug 2020 – Dec 2020',
    location: 'Fairfax VA',
    portfolioHighlight: {
      prefix: 'Contributed to the ',
      linkText: "Heliophysics Application Programmer's Interface (HAPI)",
      linkUrl: 'https://github.com/hapi-server',
      suffix:
        ' by building parallelization and caching pipelines which significantly reduced the download time.',
    },
    bullets: [
      "Contributed to the Heliophysics Application Programmer's Interface (HAPI) by building parallelization and caching pipelines which significantly reduced the download time.",
    ],
    technologies: 'Python 3, Joblib, pytest, Travis CI',
  },
  {
    role: 'Web Developer',
    organization: 'NeuroMorpho.Org',
    url: 'http://neuromorpho.org/',
    shortDate: "Oct '19 – Aug '20",
    fullDate: 'Oct 2019 – Aug 2020',
    location: 'Fairfax VA',
    bullets: [
      "Developed the next version of NeuroMorpho.org and significantly reduced query-and-fetch time from their neuron reconstruction database, the world's largest collection of neuron data.",
    ],
    technologies:
      'Django, Django REST framework, CI/CD, Docker, MySQL, ElasticSearch, React, Redux, Highcharts',
  },
  {
    role: 'Software Engineer Intern',
    organization: 'Machine Learning R&D Team, Kore.ai',
    url: 'https://kore.ai/',
    shortDate: "Nov '18 – May '19",
    fullDate: 'Nov 2018 – May 2019',
    location: 'Hyderabad India',
    bullets: [
      'Developed an end-to-end pipeline to generate dialogue flows from chat transcripts using SOTA models and clustering techniques for sparse high-dimensional data.',
      'Performed Named Entity Recognition, sentiment analysis, semantic analysis, and synthetic text generation using SOTA models including GloVe, fastText, Word2vec, ELMo, RNN, GRUs, LSTM, BiLSTM, and Transformers.',
    ],
    technologies:
      'Python, PyTorch, TensorFlow, NumPy, Stanford CoreNLP, MySQL, Flask, spaCy, NLTK, scikit-learn, matplotlib',
  },
  {
    role: 'Web Developer',
    organization: 'Anurag Group of Institutions',
    url: 'https://anurag.edu.in/',
    shortDate: "Jul '18 – Jul '19",
    fullDate: 'Jul 2018 – Jul 2019',
    location: 'Hyderabad India',
    bullets: [
      'Led development of end-to-end college examination and placement-cell websites scaled to handle data of thousands of students with no performance drops.',
    ],
    technologies: 'Django, Pandas, MySQL, HTML, JavaScript, CSS',
  },
];

export const education = [
  {
    degree: 'Master of Science in Engineering Management',
    school: 'Trine University',
    url: 'https://www.trine.edu/',
    date: '2024 – Present',
    location: 'Reston VA',
  },
  {
    degree: 'Master of Science in Computer Science',
    school: 'George Mason University',
    url: 'https://www2.gmu.edu/',
    date: '2019 – 2021',
    location: 'Fairfax VA',
  },
  {
    degree: 'Bachelor of Technology in Computer Science',
    school: 'Anurag University',
    url: 'https://anurag.edu.in/',
    date: '2015 – 2019',
    location: 'Hyderabad India',
  },
];
