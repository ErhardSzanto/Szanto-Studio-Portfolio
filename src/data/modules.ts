import { StudyModule } from "@/types/module";

/**
 * Study modules displayed on /studies and /studies/[slug].
 * Edit summaries, notes, and resources below — the UI reads everything from here.
 */
export const modules: StudyModule[] = [
  // ── 1 ────────────────────────────────────────────────────────────────
  {
    order: 1,
    code: "COM00141M",
    title: "Algorithms & Data Structures",
    slug: "algorithms-and-data-structures",
    status: "Completed",
    summary:
      "Fundamental algorithms and data structures — sorting, searching, graphs, trees, and complexity analysis.",
    whatILearned:
      "This module strengthened how I think about problem-solving before coding. I learned how to compare different solutions, estimate performance using time and space complexity, and choose data structures that fit the problem instead of defaulting to the first working approach.",
    keyConcepts: [
      "Time and space complexity trade-offs",
      "Choosing the right data structure for the problem",
      "Recursive vs iterative approaches",
    ],
    keyTopics: [
      "Big-O notation",
      "Sorting algorithms",
      "Searching algorithms",
      "Graph traversal",
      "Trees and heaps",
      "Dynamic programming",
    ],
    practicalTakeaways: [
      "Ability to analyse algorithm efficiency before implementation",
      "Confidence solving medium-level coding problems with structured reasoning",
      "Better understanding of when to use arrays, hash maps, stacks, queues, trees, and graphs",
    ],
    toolsAndTechnologies: ["Python", "Java", "LeetCode / coding practice platforms"],
    referencesAndResources: [
      "University of York module materials (COM00141M)",
      "Core algorithms and data structures lecture notes",
      "Practice problem sets and coding exercises",
    ],
    notes:
      "A key milestone module for improving technical interview readiness and writing more efficient code in later programming modules and projects.",
  },

  {
    order: 2,
    code: "COM00146M",
    title: "Research Methods",
    slug: "research-methods",
    status: "Completed",
    summary:
      "Research design, academic writing, literature review methods, and methodology planning for computing research projects.",
    whatILearned:
      "I learned how to move from a broad topic idea to a clear and researchable question, how to review academic literature critically, and how to justify a methodology based on the type of problem being investigated.",
    keyConcepts: [
      "Framing a research problem and defining scope",
      "Selecting appropriate research methods",
      "Validity, reliability, and limitations",
    ],
    keyTopics: [
      "Research questions and objectives",
      "Literature review strategy",
      "Qualitative vs quantitative methods",
      "Experimental design",
      "Ethics in computing research",
      "Academic writing and referencing",
    ],
    practicalTakeaways: [
      "Improved ability to read papers critically rather than only summarising them",
      "Confidence structuring literature review and methodology sections",
      "Stronger justification of research choices for dissertation work",
    ],
    toolsAndTechnologies: [
      "Google Scholar",
      "IEEE Xplore",
      "ACM Digital Library",
      "Zotero / Mendeley",
      "Word / LaTeX",
    ],
    referencesAndResources: [
      "University of York module materials (COM00146M)",
      "University library research databases",
      "Research methods guidance for computing projects",
    ],
    notes:
      "This module laid the foundation for my proposal and capstone project, especially in literature review, methodology design, and academic writing discipline.",
  },

  {
    order: 3,
    code: "COM00149M",
    title: "Cyber Security Threats",
    slug: "cyber-security-threats",
    status: "Completed",
    summary:
      "Overview of modern cyber threats, attack methods, vulnerabilities, and risk-focused approaches to security analysis.",
    whatILearned:
      "I developed a clearer understanding of how common cyber attacks work in practice, how vulnerabilities are exploited, and how organisations think about risks, attack surfaces, and incident response.",
    keyConcepts: [
      "Threats, vulnerabilities, and risk",
      "Attack surface and attack lifecycle",
      "Prevention, detection, and response thinking",
    ],
    keyTopics: [
      "Malware and ransomware",
      "Phishing and social engineering",
      "Web and network attacks",
      "Vulnerability assessment",
      "Threat modelling basics",
      "Incident response fundamentals",
    ],
    practicalTakeaways: [
      "Better ability to recognise common attack patterns and weak points",
      "Stronger understanding of the human and technical sides of security breaches",
      "Improved security mindset for both analysis and software design",
    ],
    toolsAndTechnologies: [
      "Wireshark",
      "Nmap",
      "Basic vulnerability scanning tools",
      "Log analysis tools",
    ],
    referencesAndResources: [
      "University of York module materials (COM00149M)",
      "OWASP security resources",
      "NIST cybersecurity guidance",
      "Selected industry threat reports",
    ],
    notes:
      "This module helped me connect technical security topics with real-world organisational risk, which is especially useful for cybersecurity-focused projects.",
  },

  {
    order: 4,
    code: "COM00142M",
    title: "Advanced Programming",
    slug: "advanced-programming",
    status: "Completed",
    summary:
      "In-depth programming practices for building maintainable, testable, and better-structured software beyond beginner-level coding.",
    whatILearned:
      "I improved my ability to write cleaner and more maintainable code by focusing on structure, modular design, debugging, and testing. The module pushed me to think beyond 'working code' and towards code quality and readability.",
    keyConcepts: [
      "Modular design and abstraction",
      "Maintainability and readability",
      "Testing and debugging as part of development",
    ],
    keyTopics: [
      "Object-oriented programming principles",
      "Exception handling and error management",
      "Working with data structures in code",
      "File I/O and program structure",
      "Unit testing",
      "Refactoring and code quality",
    ],
    practicalTakeaways: [
      "Greater confidence building larger programming tasks",
      "Better habits for structuring code before implementation",
      "Improved debugging workflow and troubleshooting discipline",
    ],
    toolsAndTechnologies: [
      "Python",
      "Java",
      "VS Code / IntelliJ",
      "Git and GitHub",
      "Unit testing frameworks",
    ],
    referencesAndResources: [
      "University of York module materials (COM00142M)",
      "Official language documentation (Python / Java)",
      "Code style and testing best-practice resources",
    ],
    notes:
      "A very practical module for improving software craftsmanship. It directly supports my portfolio projects because it improved how I organise and maintain code.",
  },

  {
    order: 5,
    code: "COM00143M",
    title: "Artificial Intelligence & Machine Learning",
    slug: "artificial-intelligence-and-machine-learning",
    status: "Completed",
    summary:
      "Core AI and machine learning concepts, model training, evaluation, and understanding how systems learn from data.",
    whatILearned:
      "I learned the core ML workflow: preparing data, selecting features, training models, and evaluating performance. I also developed a better understanding of overfitting, model generalisation, and why evaluation metrics matter.",
    keyConcepts: [
      "Learning from data (features, labels, training/testing)",
      "Model generalisation vs overfitting",
      "Model evaluation and comparison",
    ],
    keyTopics: [
      "Supervised learning",
      "Unsupervised learning",
      "Classification and regression",
      "Training / validation / testing",
      "Performance metrics",
      "Bias, fairness, and ethics in AI",
    ],
    practicalTakeaways: [
      "Confidence building and evaluating basic machine learning pipelines",
      "Better understanding of how to select methods for different problem types",
      "Strong foundation for AI-related research and experimentation",
    ],
    toolsAndTechnologies: [
      "Python",
      "Jupyter Notebook",
      "NumPy",
      "Pandas",
      "scikit-learn",
      "Data visualisation tools",
    ],
    referencesAndResources: [
      "University of York module materials (COM00143M)",
      "scikit-learn documentation",
      "Introductory AI/ML lecture notes and reading materials",
    ],
    notes:
      "This module is directly relevant to my later research interests, especially applying ML methods in security and audio-related problem domains.",
  },

  {
    order: 6,
    code: "COM00144M",
    title: "Software Engineering",
    slug: "software-engineering",
    status: "Completed",
    summary:
      "Software development as an engineering process — requirements, design, teamwork, testing, iteration, and maintainable delivery.",
    whatILearned:
      "I learned to think about software development as a full lifecycle, not just coding. The module helped me understand requirements, design decisions, teamwork practices, and how testing and documentation support long-term quality.",
    keyConcepts: [
      "Software lifecycle and iterative development",
      "Requirements-driven design",
      "Collaboration, testing, and maintainability",
    ],
    keyTopics: [
      "Requirements engineering",
      "System design and architecture",
      "Agile / iterative development",
      "Version control and collaboration",
      "Testing strategies",
      "Documentation and maintainability",
    ],
    practicalTakeaways: [
      "Stronger ability to break software projects into manageable stages",
      "Improved habits in version control, testing, and documentation",
      "Better understanding of how real software teams coordinate development work",
    ],
    toolsAndTechnologies: [
      "Git and GitHub",
      "UML / design diagrams",
      "Issue tracking / Kanban boards",
      "Testing tools",
    ],
    referencesAndResources: [
      "University of York module materials (COM00144M)",
      "Software engineering process and design guidance",
      "Git / GitHub documentation",
    ],
    notes:
      "This module was important for building a professional mindset around planning, collaboration, and maintainable delivery — useful both academically and in industry roles.",
  },

  {
    order: 7,
    code: "COM00155M",
    title: "Security Engineering",
    slug: "security-engineering",
    status: "Completed",
    summary:
      "Designing and building secure systems using secure-by-design principles, controls, and security-focused engineering decisions.",
    whatILearned:
      "I learned how to integrate security into system design from the start, rather than treating it as an afterthought. The module improved how I think about authentication, access control, secure design choices, and risk reduction in software systems.",
    keyConcepts: [
      "Secure-by-design principles",
      "Defence in depth",
      "Balancing security, usability, and system constraints",
    ],
    keyTopics: [
      "Authentication and authorisation",
      "Applied cryptography concepts",
      "Secure system / software design",
      "Threat modelling and risk controls",
      "Secure development practices",
      "Security assurance and testing basics",
    ],
    practicalTakeaways: [
      "Stronger ability to spot insecure design choices early",
      "Better understanding of how security controls work together",
      "More confidence building safer software and system designs",
    ],
    toolsAndTechnologies: [
      "Threat modelling tools / diagrams",
      "Basic security testing tools",
      "Linux security concepts",
      "OWASP secure coding guidance",
    ],
    referencesAndResources: [
      "University of York module materials (COM00155M)",
      "OWASP resources",
      "NIST and standards-based security guidance",
      "Secure coding best-practice materials",
    ],
    notes:
      "This module complemented Cyber Security Threats by shifting focus from attacker behaviour to how systems should be engineered securely from the start.",
  },

  {
    order: 8,
    code: "COM00145M",
    title: "Computer Architecture & Operating Systems",
    slug: "computer-architecture-and-operating-systems",
    status: "Completed",
    summary:
      "Low-level computing fundamentals covering processor execution, memory systems, and how operating systems manage processes and resources.",
    whatILearned:
      "I gained a stronger understanding of what happens under the hood when software runs — including CPU execution, memory behaviour, and how operating systems manage processes, threads, and files.",
    keyConcepts: [
      "Hardware and software interaction",
      "CPU, memory, and performance fundamentals",
      "Operating system resource management",
    ],
    keyTopics: [
      "CPU architecture basics",
      "Instruction execution and pipelining",
      "Memory hierarchy (cache, RAM, storage)",
      "Processes and threads",
      "Scheduling",
      "Virtual memory and file systems",
    ],
    practicalTakeaways: [
      "Better ability to reason about performance and system-level behaviour",
      "Stronger foundation for systems, networking, and security topics",
      "Improved understanding of why low-level concepts matter for software design",
    ],
    toolsAndTechnologies: [
      "Linux command line",
      "System monitoring / diagnostic tools",
      "Architecture and OS diagrams / simulators",
      "Basic scripting for experiments",
    ],
    referencesAndResources: [
      "University of York module materials (COM00145M)",
      "Core computer architecture and operating systems texts",
      "Linux documentation and command references",
    ],
    notes:
      "This module made lower-level computing concepts more practical and helped me connect software behaviour to hardware and OS-level constraints.",
  },

  {
    order: 9,
    code: "COM00147M",
    title: "Computer & Mobile Networks",
    slug: "computer-and-mobile-networks",
    status: "Completed",
    summary:
      "Networking fundamentals for internet and mobile systems, including protocols, routing, wireless communication, and network troubleshooting.",
    whatILearned:
      "I learned how data moves across networks, how protocols fit together across layers, and how mobile and wireless networking introduces additional design and performance considerations.",
    keyConcepts: [
      "Layered networking (TCP/IP approach)",
      "Reliable vs unreliable transport",
      "Network design, performance, and diagnostics",
    ],
    keyTopics: [
      "Network layers and protocol roles",
      "IP addressing and routing",
      "TCP and UDP",
      "Wireless networking fundamentals",
      "Mobile networking concepts",
      "Network performance and troubleshooting",
    ],
    practicalTakeaways: [
      "Ability to explain end-to-end network communication more clearly",
      "Better troubleshooting mindset for protocol and connectivity issues",
      "Stronger foundation for packet analysis and cybersecurity work",
    ],
    toolsAndTechnologies: [
      "Wireshark",
      "Packet Tracer / network simulation tools",
      "Linux networking commands",
      "Ping / traceroute / related diagnostics",
    ],
    referencesAndResources: [
      "University of York module materials (COM00147M)",
      "Networking lecture notes and lab materials",
      "Protocol documentation and core networking references",
    ],
    notes:
      "This module has been especially useful for security-focused learning because it supports packet-level thinking and a clearer understanding of how attacks and defences work on networks.",
  },

  {
    order: 10,
    code: "COM00150M",
    title: "Research Proposal (Computer Science)",
    slug: "research-proposal-computer-science",
    status: "Completed",
    summary:
      "Planning and justifying a research project, including aims, literature positioning, methodology, ethics, and a realistic project plan.",
    whatILearned:
      "I learned how to shape a project idea into a clear, feasible research proposal with defined aims, a justified methodology, and a realistic timeline. This module helped me bridge taught modules and independent research work.",
    keyConcepts: [
      "Scoping a project for feasibility",
      "Methodology justification and alignment",
      "Project planning, milestones, and risks",
    ],
    keyTopics: [
      "Problem statement and research aims",
      "Literature review positioning",
      "Proposed methodology",
      "Ethics and risk considerations",
      "Timeline and milestones",
      "Proposal writing and presentation",
    ],
    practicalTakeaways: [
      "Clearer planning before starting implementation",
      "Improved ability to justify methods and scope",
      "Stronger preparation for dissertation/capstone execution",
    ],
    toolsAndTechnologies: [
      "Google Scholar / IEEE / ACM databases",
      "Reference management tools",
      "Planning tools (timeline / Gantt-style)",
      "Word / LaTeX",
    ],
    referencesAndResources: [
      "University of York module materials (COM00150M)",
      "Department dissertation/proposal guidance",
      "Research Methods module notes (COM00146M)",
    ],
    notes:
      "This module was the formal preparation stage for my capstone project and helped me define a stronger academic and technical direction for independent work.",
  },

  {
    order: 11,
    code: "COM00151M",
    title: "Independent Research Project (Capstone Project)",
    slug: "independent-research-project-capstone",
    status: "In Progress",
    summary:
      "A supervised independent project that applies research and technical skills to a substantial computing problem from planning through evaluation and final write-up.",
    whatILearned:
      "This module brings together everything from the programme: research planning, literature review, implementation, evaluation, and academic reporting. It has strengthened my ability to manage a substantial project end-to-end and communicate results clearly.",
    keyConcepts: [
      "Independent project ownership",
      "Evidence-based evaluation",
      "Combining technical implementation with academic reporting",
    ],
    keyTopics: [
      "Project planning and milestone tracking",
      "Literature-informed design decisions",
      "Implementation and experimentation",
      "Evaluation and analysis",
      "Dissertation writing",
      "Limitations and future work",
    ],
    practicalTakeaways: [
      "End-to-end project delivery skills (plan, build, evaluate, report)",
      "Stronger technical and academic communication",
      "Portfolio-quality evidence of applied research and problem-solving",
    ],
    toolsAndTechnologies: [
      "Git and GitHub",
      "Project-specific programming stack (e.g. Python / JS / ML tooling)",
      "Experimentation and analysis tools",
      "Documentation and reporting tools",
    ],
    referencesAndResources: [
      "University of York module materials (COM00151M)",
      "Supervisor guidance and feedback",
      "Academic papers and project-specific technical documentation",
    ],
    notes:
      "My capstone project focuses on an independent computing research problem and serves as the main integration point for skills developed across algorithms, software engineering, cybersecurity, AI/ML, and research methods.",
  },
];
