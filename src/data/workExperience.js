const workExperience = [
  {
    id: 'eatly',
    company: 'Eatly.io',
    role: 'Full Stack Software Architect',
    period: 'April 2026 – Present',
    location: 'Lagos, Nigeria',
    highlights: [
      '90% Infrastructure Cost Reduction: Optimized core infrastructure from $150/month to $15/month in the first month',
      'Built real-time order dispatch system connecting thousands of riders to customers with sub-second latency using SignalR + Redis backplane',
      'Designed secure multi-step delivery verification protocol (PIN exchange) that eliminated delivery fraud',
      'Engineered group ordering system allowing multiple people to share a cart and pay individually — first in the Nigerian market',
      'Built predictive ETA models using MapTiler routing and historical vendor preparation data',
    ],
    stack: ['.NET 8', 'SignalR', 'PostgreSQL', 'Redis', 'Docker', 'MapTiler'],
  },
  {
    id: 'monarq',
    company: 'Monarq Escrow (Schediolabs Ltd)',
    role: 'Founding Engineer',
    period: '2025 – Present',
    location: 'Remote',
    highlights: [
      'Founding engineer for a licensed escrow startup — architected and built the entire backend infrastructure from scratch',
      'Developed smart contracts for escrow transactions enabling trustless, milestone-based fund release between parties',
      'Designed and implemented the complete database architecture for multi-party escrow transactions and user management',
      'Currently in beta with V2 platform in development',
    ],
    stack: ['Node.js', 'Solidity', 'Smart Contracts', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'miraton',
    company: 'Miraton Matador Group',
    subCompany: 'Shanonobank',
    role: 'Senior Backend & Infrastructure Engineer',
    period: 'January 2022 – January 2026',
    location: 'Remote',
    highlights: [
      'Led, guided, and mentored a team of 4 frontend & backend developers — managed workload distribution, reviewed all code before delivery',
      '98% Infrastructure Cost Reduction: Re-architected deployment pipelines, cut monthly cloud costs from $2,500 to $60/month',
      'Scaled banking infrastructure to serve 1,000+ active users processing millions of requests/month with custom Redis caching strategies',
      'Hardened security with OpenVPN and SSH key-based access tied to server IPs, backed by robust firewall layers',
      'Built tandtdeals — a custom multi-vendor digital marketplace platform',
    ],
    stack: ['C# (.NET)', 'Laravel (PHP)', 'TypeScript', 'Redis', 'PostgreSQL', 'MongoDB', 'Nginx', 'OpenVPN'],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Full-Stack Engineer',
    period: '2019 – 2021',
    location: 'Global',
    highlights: [
      'Delivered high-performance web applications, APIs, and frontends for diverse global clients across multiple regions',
      'Helped small businesses and startups migrate legacy applications to optimized cloud servers, prioritizing security',
      'Built solutions ranging from high-security business platforms to viral meme and Web3 community projects',
      'Implemented Caddy/Nginx reverse proxies, Docker containerization, and CI/CD pipelines for clients',
    ],
    stack: ['React', 'Node.js', 'PHP', 'Python', 'Docker', 'AWS', 'Linux Admin'],
  },
];

export default workExperience;
