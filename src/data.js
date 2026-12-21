export const profile = {
  name: "Rahul Tripathi",
  title: "Senior Technical Lead",
  tagline: "Backend platforms and applied AI, from first requirement to production support.",
  summary:
    "14+ years shipping production backends, from media systems with 1M+ users to serverless workflows that process 50K+ leads a day. I lead teams of up to 8, own systems end to end, and turn ambiguous business problems into working software. Lately I connect LLMs to real enterprise tools with MCP servers, Google ADK agents and Gemini.",
  location: "Kalpi, Uttar Pradesh, India",
  email: "rahulknit994@gmail.com",
  status: "Available immediately · remote, hybrid or on-site",
};

export const stats = [
  { value: "14+", label: "years in production" },
  { value: "1M+", label: "users on media platforms" },
  { value: "50K+", label: "leads processed per day" },
  { value: "8", label: "engineers mentored" },
];

export const skills = [
  ["Backend and APIs", "Node.js, NestJS, Express.js, TypeScript, Python, REST, Microservices, React.js"],
  ["Cloud and distributed systems", "AWS (Lambda, SQS, ECS, S3, RDS, API Gateway, Cognito), Apache Kafka, Redis Pub/Sub, Serverless, Event-driven architecture"],
  ["Applied AI and agents", "Model Context Protocol (MCP), Google ADK, Gemini Enterprise AI, multi-agent orchestration, tool calling, RAG"],
  ["Data", "PostgreSQL, MySQL, MongoDB, schema design, query optimization"],
  ["Security and identity", "OAuth 2.0, JWT, AWS Cognito, Keycloak, role-based access control"],
  ["Engineering practice", "Docker, GitHub Actions, Jest, CloudWatch, Kibana, production troubleshooting"],
  ["Leadership", "System design, mentoring, code review, Agile/Scrum, stakeholder communication"],
];

export const projects = [
  {
    name: "MedGamma AI Agent Platform",
    stack: "Python, Google ADK, MCP, Gemini Enterprise AI",
    text: "Multi-agent workflows with tool calling and MCP integration that connect LLM agents to enterprise applications and automate business processes.",
  },
  {
    name: "Lead Distribution System",
    stack: "Node.js, AWS Lambda, SQS",
    text: "Moved CRM lead processing to serverless. It now handles 50K+ leads per day and cut infrastructure cost by 25%.",
  },
  {
    name: "Travel Itinerary Management System",
    stack: "NestJS, AWS Lambda, PostgreSQL",
    text: "End-to-end booking and itinerary services with asynchronous, fault-tolerant processing and automated tests.",
  },
  {
    name: "Booster Platform",
    stack: "NestJS, Kafka, AWS Cognito, Keycloak",
    text: "Event-driven microservices with Cognito and Keycloak authentication and authorization, deployed through CI/CD.",
  },
  {
    name: "Applicant Tracking System and CRM",
    stack: "NestJS, PostgreSQL, React.js",
    text: "Recruitment and candidate modules with agency-based access control and role-based workflows, plus CRM lead management.",
  },
];

export const experience = [
  {
    role: "Independent Software Developer, Backend and AI Solutions",
    org: "Freelance / Consulting",
    when: "May 2025 – Present",
    points: [
      "Build enterprise applications for clients with NestJS, React.js and PostgreSQL, owning delivery from requirements to deployment.",
      "Implemented MCP server architecture that exposes business tools and data to AI agents securely.",
      "Developed Python agent systems on Google ADK with Gemini Enterprise AI to automate enterprise workflows.",
      "Designed a modular, independently deployable microservices architecture.",
    ],
  },
  {
    role: "Senior Technical Lead, Software Development",
    org: "Amyntas Media / Amyntas Pvt. Ltd.",
    when: "Mar 2026 – Oct 2026",
    points: [
      "Led software development and technical implementation for business applications and websites.",
      "Delivered backend work, working directly with business stakeholders.",
      "Managed production support, website operations and Google Workspace administration.",
    ],
  },
  {
    role: "Senior Software Developer",
    org: "HolidayTribe.com",
    when: "Aug 2024 – May 2025",
    points: [
      "Architected NestJS microservices on AWS Lambda and SQS for travel booking and itinerary workflows.",
      "Reached 85%+ Jest test coverage.",
      "Cut incident detection time by 30% with CloudWatch and Kibana monitoring and alerting.",
    ],
  },
  {
    role: "Project Lead",
    org: "Samin Tekmindz Pvt. Ltd.",
    when: "May 2022 – Jul 2024",
    points: [
      "Led backend architecture and delivery of event-driven systems on Node.js, NestJS and Kafka for 100K+ users.",
      "Mentored 8 engineers and set standards for code review and delivery cadence.",
      "Enforced 90%+ unit test coverage, contributing to a 35% drop in production issues.",
    ],
  },
  {
    role: "Senior Software Developer",
    org: "IBA Craft Pvt. Ltd., Noida",
    when: "Jun 2019 – May 2022",
    points: [
      "Migrated monoliths to serverless on AWS Lambda and SQS.",
      "Built Kafka event pipelines for order and inventory management.",
      "Improved API performance by 40% and cut infrastructure cost by 20%.",
    ],
  },
  {
    role: "Senior Software Developer",
    org: "Hungama Digital Media",
    when: "Sep 2014 – Jun 2019",
    points: [
      "Built Node.js APIs for media platforms serving 1M+ users.",
      "Integrated payment gateways for subscription models and built Kafka content workflows.",
      "Optimized MySQL for high-traffic consumer apps.",
    ],
  },
  {
    role: "Team Lead",
    org: "Abaan Outsourcing Pvt. Ltd., Lucknow",
    when: "May 2012 – Jun 2014",
    points: [
      "Led PHP and MySQL development and coordinated delivery with clients.",
      "Introduced modular architecture and coding standards.",
    ],
  },
];

export const education = [
  ["Master of Computer Applications (MCA)", "Kamla Nehru Institute of Technology (KNIT)", "2007 – 2010"],
  ["B.Sc. Computer Science", "CSJM University", "2002 – 2005"],
];
