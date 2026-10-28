// Update verified profile and project content here. Never invent metrics or experience.
export const profile = {
  name: 'Giridhar Reddy Challa',
  shortName: 'Giridhar Reddy',
  role: 'Student developer',
  education: 'B.Tech · Computer Science & Engineering',
  university: 'JNTU Anantapur',
  email: 'giridharreddychalla@gmail.com',
  github: 'https://github.com/giridharreddy-dev',
  linkedin: 'https://www.linkedin.com/in/giridhar-reddy-challa-b39556404/',
  leetcode: 'https://leetcode.com/u/ObscuraX86/',
  origin: 'https://giridhar-reddy-portfolio.blondhawk257.chatgpt.site',
};

export const projects = [
  {
    slug: 'cpms',
    category: 'Full stack',
    index: '01',
    name: 'Campus Placement Management System',
    shortName: 'Campus Placement System',
    tagline: 'One workspace. Three perspectives.',
    summary:
      'A placement portal connecting student applications, recruiter decisions, and campus administration.',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    source: `${profile.github}/campus-placement-management-system/tree/main/CPMS-React`,
    image: '/projects/cpms.jpg',
    imageAlt:
      'Real CPMS browser-only sample workspace, with student navigation, opportunities, and application summaries.',
    imageCaption: 'Actual sample workspace · fictional accounts and opportunities',
    overview:
      'Campus placements involve more than listing jobs. Students need to track applications, recruiters need to manage candidates, and placement officers need a wider view. CPMS brings those workflows into a role-based application.',
    implementation:
      'The React implementation uses an Express API and MySQL for authenticated workflows. A separate /demo route runs with sample localStorage data, making the interface explorable without setting up the database.',
    features: [
      'Student opportunity discovery, application tracking, and interview schedules',
      'Recruiter candidate review, selection stages, and interview management',
      'Administrator company and placement activity views',
      'Notifications, CSV exports, and calendar downloads',
    ],
    architecture: [
      { title: 'Interface', value: 'React', detail: 'Role-specific views and reusable components' },
      {
        title: 'Application',
        value: 'Node.js / Express',
        detail: 'APIs, session handling, and role checks',
      },
      { title: 'Persistence', value: 'MySQL', detail: 'Authenticated portal records' },
    ],
    decisions: [
      {
        title: 'Separate the sample workspace from the portal',
        text: 'The browser demo uses localStorage. The authenticated portal uses the API and MySQL. Keeping that boundary explicit makes demonstrations easier without implying that browser data is persisted on the server.',
      },
      {
        title: 'Enforce permissions in the API',
        text: 'The documented API checks roles, student ownership, and recruiter company scope. Hiding an interface control is not the same as authorizing the corresponding operation.',
      },
      {
        title: 'Keep framework implementations independent',
        text: 'The repository also includes an Angular implementation. This case study describes React; the two versions have separate runtime configuration and databases.',
      },
    ],
    limitations:
      'Academic demonstration, not a production placement service. The sample workspace sends no real applications. Automatic academic eligibility enforcement is not implemented.',
    setup: [
      'Open the React folder in the repository.',
      'Install dependencies and start Vite as described in its README.',
      'Open /demo for the browser-only sample workspace. Set up the API and MySQL separately for authenticated workflows.',
    ],
    concepts: ['Role-based access', 'REST APIs', 'Relational data', 'Client/server boundaries'],
  },
  {
    slug: 'smartgov',
    category: 'Python',
    index: '02',
    name: 'SmartGovAI',
    shortName: 'SmartGovAI',
    role: 'Primary developer',
    developmentApproach: 'AI-assisted implementation',
    contribution:
      'I implemented the application using AI coding tools throughout development. My work covered the Telugu/English interface, Flask backend, offline/PWA support, Gemini integration, and the testing workflow.',
    tagline: 'Information that starts with accessibility.',
    summary:
      'A Telugu-first welfare-scheme discovery prototype with offline browsing and optional online AI assistance.',
    stack: ['Python', 'Flask', 'JavaScript', 'SQLite', 'PWA'],
    source: `${profile.github}/SmartGovAI-2026`,
    demo: 'https://smartgovai-2026.onrender.com/',
    image: '/projects/smartgov.jpg',
    imageAlt:
      'Actual hosted SmartGovAI Telugu interface with language controls, scheme search, and health-scheme cards.',
    imageCaption: 'Actual Telugu interface · hosted SmartGovAI application (SmartGov Health)',
    overview:
      'Scheme information can be difficult to navigate when language, connectivity, and digital familiarity become barriers. SmartGovAI explores a Telugu-first interface with an offline catalogue and optional assistance for online questions.',
    implementation:
      'The client uses HTML, CSS, JavaScript, a service worker, and localStorage. Python and Flask provide backend functionality, with SQLite for feedback and prototype analytics. Gemini-dependent features require an internet connection.',
    features: [
      'Telugu-first interface with an English toggle',
      'Offline scheme catalogue, checklists, and pre-cached audio',
      'Local facility lookup with distance calculations',
      'Optional online question answering and PDF simplification',
    ],
    architecture: [
      {
        title: 'Client',
        value: 'PWA / JavaScript',
        detail: 'Catalogue, checklists, and cached assets',
      },
      { title: 'Backend', value: 'Python / Flask', detail: 'Routes and optional AI integration' },
      {
        title: 'Data',
        value: 'JSON / SQLite',
        detail: 'Local catalogue, feedback, and prototype analytics',
      },
    ],
    decisions: [
      {
        title: 'Keep the catalogue useful without AI',
        text: 'Offline browsing and basic checklists use local data. If optional online assistance is unavailable, the catalogue remains the core information source.',
      },
      {
        title: 'Make connectivity boundaries visible',
        text: 'Cached content can work offline. New AI answers, PDF simplification, and live map tiles need connectivity; those capabilities should not be presented as offline features.',
      },
      {
        title: 'Treat AI output as assistance',
        text: 'The documented integration grounds answers in the catalogue, but that does not establish perfect accuracy. Final eligibility still needs verification with official sources.',
      },
    ],
    limitations:
      'Independent academic prototype, not an official government service. Field adoption and AI accuracy have not been validated. The local catalogue and facility data need maintenance.',
    setup: [
      'Follow the repository README to set up Python dependencies.',
      'Configure local environment values without committing secrets.',
      'Run Flask; optional Gemini features need a configured API key and connectivity.',
    ],
    concepts: [
      'Offline-first design',
      'Progressive web apps',
      'Fallback behavior',
      'AI integration boundaries',
    ],
  },
  {
    slug: 'remotefs',
    category: 'Java',
    index: '03',
    name: 'RemoteFS',
    shortName: 'RemoteFS',
    tagline: 'A remote interface to local files.',
    summary:
      'A Java RMI file-system project exploring client/server communication and file operations across a local network.',
    stack: ['Java', 'RMI', 'Networking', 'File I/O'],
    source: `${profile.github}/remoteFS`,
    image: '/projects/remotefs.svg',
    imageAlt:
      'Java client communicating through an RMI registry and remote interface to a file server and storage.',
    imageCaption: 'Architecture illustration · based on the published Java CLI project',
    overview:
      'RemoteFS exposes file and folder operations through Java Remote Method Invocation. A command-line client sends operations to a file service hosted by another machine on the same local network.',
    implementation:
      'A shared remote interface defines the client/server contract. The server starts the RMI registry, exports the service, and uses java.nio.file for storage operations. A WatchService viewer reports server-side changes.',
    features: [
      'Remote create, read, write, append, list, tree, and delete commands',
      'RMI registry and a fixed exported service port',
      'Server-side file change observation using WatchService',
      'Interactive command-line client with reconnection support',
    ],
    architecture: [
      { title: 'Client', value: 'Java CLI', detail: 'Commands and service lookup' },
      { title: 'Contract', value: 'Java RMI', detail: 'Shared remote interface and registry' },
      { title: 'Server', value: 'File service', detail: 'java.nio.file operations and storage' },
    ],
    decisions: [
      {
        title: 'Use a shared remote interface',
        text: 'The interface makes the remote operations explicit and gives the Java client and server a common contract.',
      },
      {
        title: 'Use predictable network ports',
        text: 'The documented registry and exported service use fixed ports. That makes a LAN demonstration easier to configure and troubleshoot.',
      },
      {
        title: 'Observe storage changes on the server',
        text: 'The WatchService viewer exposes file-change activity while the client performs operations, connecting a remote request to its server-side effect.',
      },
    ],
    limitations:
      'LAN-oriented academic demonstration. Two-machine operation needs network and firewall configuration. The published README describes a CLI project; this portfolio does not claim an authenticated production storage service.',
    setup: [
      'Compile the common, server, and client Java folders using the README commands.',
      'Start the server with its LAN address and storage directory.',
      'Start the client with the server address. Loopback testing is also possible on one computer.',
    ],
    concepts: [
      'Remote interfaces',
      'Client/server networking',
      'File operations',
      'Failure and reconnection',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'layout',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3'],
    proof: 'React interfaces in CPMS',
    href: '/projects/cpms/',
  },
  {
    title: 'Backend & databases',
    icon: 'database',
    items: ['Node.js', 'Express', 'MySQL', 'Python / Flask', 'SQLite'],
    proof: 'APIs and persistence across projects',
    href: '/projects/cpms/',
  },
  {
    title: 'Languages & foundations',
    icon: 'code',
    items: ['Python', 'Java', 'Data structures', 'Algorithms', 'Git', 'Java RMI'],
    proof: 'Java networking in RemoteFS',
    href: '/projects/remotefs/',
  },
];
export function projectPath(project) {
  return `/projects/${project.slug}/`;
}
export function resolveProject(path) {
  return projects.find((project) => path.replace(/\/$/, '') === `/projects/${project.slug}`);
}
