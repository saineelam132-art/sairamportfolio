export const profile = {
  name: "SaiRam Ganesh Neelam",
  tagline: "Mechanical Engineer | Researcher | Author",
  location: "Andhra Pradesh, India (Greater Visakhapatnam Area)",
  email: "saigram23@gmail.com",
  phone: "8688338390",
  linkedin: "https://www.linkedin.com/in/sairam-ganesh-neelam-81aa00282/",
  resume: "/resume/SaiRam-Ganesh-Neelam-Resume.docx",
  summary:
    "Final-year B.Tech Mechanical Engineering (Honours) student at Gayatri Vidya Parishad College of Engineering (Autonomous), Visakhapatnam — Academic Topper, CGPA 9.32. One year of industry experience at UltraTech Cement Ltd. (Aditya Birla Group). Proven track record delivering measurable improvements in plant operations, leading teams, and publishing research. President of ISHRAE Student Chapter. Published author. Hosts a Bhagavad Gita podcast exploring Upanishadic philosophy.",
};

export const aboutStats = [
  { value: "9.32", label: "CGPA / 10", accent: "blueprint" as const },
  { value: "1 Yr", label: "Industry Experience", accent: "brass" as const },
  { value: "6", label: "Research Works", accent: "blueprint" as const },
  { value: "1", label: "Patent Filed", accent: "brass" as const },
];

export const skills = {
  "CAD / CAE": ["AutoCAD (2D)", "CATIA V5", "Solid Edge", "Mastercam", "ANSYS (Structural)", "Mech Analyser"],
  Software: ["SAP S/4 HANA", "MS Office (Certified)", "MATLAB (basics)"],
  Engineering: ["Thermodynamics", "Root Cause Analysis", "Preventive & Corrective Maintenance", "Plant Operations", "Lean / 5S"],
};

export const experience = [
  {
    role: "Diploma Engineer Trainee",
    org: "UltraTech Cement Ltd. (Aditya Birla Group)",
    period: "Aug 2023 – Aug 2024",
    location: "Jaggayyapeta, Andhra Pradesh",
    bullets: [
      "Managed the APPM 1822 Limestone Crusher (1425 kW) and AFR systems; proposed material staging near the hopper — reduced idle running by 14 min/day, saving ₹1,663/day (₹6.07 Lakhs/year)",
      "Fabrication modification to minimize oversized limestone escape — improved crushing efficiency by 9–15%; applied lean/5S principles to optimize material flow",
      "Took full operational responsibility of the crusher section in the engineer's absence; performed root cause analysis on breakdowns and coordinated maintenance teams",
      "Planned and executed preventive and corrective maintenance schedules aligned with plant project management timelines",
    ],
  },
];

export const trainings = [
  {
    org: "RINL – Visakhapatnam Steel Plant (Navratna PSU)",
    role: "Summer Internship",
    detail: "Thermal power plant operations exposure: industrial boilers, steam turbines, integrated steel plant layout",
  },
  {
    org: "ANSYS Structural Analysis",
    role: "AICTE Approved Online Internship",
    detail: "Static structural FEA, stress distribution and deformation analysis using ANSYS Workbench",
  },
  {
    org: "Yamaha Authorized Service Center (Lakshmi Motors), Tanuku",
    role: "6-Month Industrial Training",
    detail: "Mechanical diagnostics: engine checks, oil servicing, brake inspection, electrical diagnostics",
  },
  {
    org: "AMTZ Visakhapatnam & Centurion University",
    role: "Industrial Visits",
    detail: "Medical device manufacturing; industrial testing instruments and drone technology fundamentals",
  },
];

export const projects = [
  {
    title: "InduSolve",
    status: "Live / Deployed, 2026",
    description:
      "Full-stack Next.js/Firebase/Gemini AI platform letting field engineers across Cement, Steel, Power, and Oil & Gas post plant problems, share solutions, and earn real money for verified knowledge. Serves field engineers, junior engineers, researchers, and B.Tech students; includes machine-specific search and a credit reward system (1 pt = ₹1).",
    tags: ["Next.js", "Firebase", "Gemini AI"],
    url: "https://indusolve--studio-7384096917-d1286.us-east4.hosted.app/",
  },
  {
    title: "Temple Automatic Pradakshina Counter",
    status: "Patent Application — Indian Patent No. 202641063049",
    description:
      "Fixed-infrastructure UHF passive RFID system with a Raspberry Pi 4 edge computing unit to automatically count devotee circumambulations; theoretical read accuracy >99.9%, supports 500+ simultaneous devotees.",
    tags: ["RFID", "Raspberry Pi 4", "Edge Computing"],
  },
  {
    title: "Rectangular Cross End-Face Connector in Muff Couplings",
    status: "Under Review — Scopus Q2 Journal",
    description:
      "Designed a cross-shaped connector at the shaft-end interface of a muff coupling for a dual torque path; validated via ANSYS FEA, achieved 37% reduction in key shear stress.",
    tags: ["ANSYS FEA", "Coupling Design"],
  },
  {
    title: "Moisture Reduction in Refuse-Derived Fuel (RDF)",
    status: "Under Submission",
    description:
      "Achieved 30% moisture reduction in PP/LDPE plastic waste via a two-stage process (UTM compression + microwave irradiation); identified optimum temperature-time combination at 3.7 minutes exposure.",
    tags: ["RDF", "Sustainability"],
  },
  {
    title: "Multi-Layer Tamper-Proof Number Plate",
    status: "Published — IJSRP",
    description:
      "Multi-layer optical security architecture with retro-reflective substrate and flash-activated latent identification layer; 97% visibility under adverse conditions, 60%+ contrast enhancement vs. standard HSRP plates via ANSYS + ray-tracing simulation.",
    tags: ["ANSYS", "Ray Tracing", "Vehicle Security"],
  },
  {
    title: "Flywheel-Based Mechanical Energy Storage System",
    status: "Completed Research Paper",
    description:
      "Rotational inertia-based energy storage concept; authored a paper on efficiency optimization methodology.",
    tags: ["Energy Storage", "Rotational Dynamics"],
  },
];

export const research = [
  {
    title: "Temple Automatic Pradakshina Counter",
    type: "Patent Application",
    ref: "Indian Patent No. 202641063049",
    summary:
      "UHF passive RFID system with Raspberry Pi 4 edge computing for automated circumambulation counting; >99.9% theoretical read accuracy, 500+ simultaneous devotees supported.",
  },
  {
    title: "Rectangular Cross End-Face Connector in Muff Couplings",
    type: "Journal Paper — Under Review",
    ref: "Scopus Q2 Journal",
    summary: "Dual torque path connector design validated via ANSYS FEA — 37% reduction in key shear stress.",
  },
  {
    title: "Moisture Reduction in Refuse-Derived Fuel (RDF)",
    type: "Research Paper — Under Submission",
    ref: "PP/LDPE Plastic Waste Study",
    summary: "30% moisture reduction via UTM compression + microwave irradiation, optimum at 3.7 min exposure.",
  },
  {
    title: "Multi-Layer Tamper-Proof Number Plate for Enhanced Vehicle Identification",
    type: "Published Paper",
    ref: "IJSRP",
    summary: "97% visibility under adverse conditions, 60%+ contrast enhancement vs. standard HSRP via ANSYS + ray-tracing.",
  },
  {
    title: "Flywheel-Based Mechanical Energy Storage System",
    type: "Completed Research Paper",
    ref: "Efficiency Optimization Methodology",
    summary: "Rotational inertia-based energy storage concept and optimization methodology.",
  },
];

export const leadershipOrg = {
  name: "ISHRAE",
  chapter: "Student Chapter, GVP College of Engineering",
  tenure: "Full-time · 2 yrs 2 mos · Visakhapatnam, Andhra Pradesh, India",
};

export const leadership = [
  {
    role: "President",
    period: "Aug 2026 – Present · 1 mo",
    mode: "",
    skill: "Team Leadership",
    points: [
      "Leading technical initiatives and academic events for the chapter",
      'Organised "AutoCAD Essentials for HVAC Design" training (Oct 2025) and "Building Load Design and Modulation" workshop (Feb 2026)',
      "Facilitates communication between faculty coordinators and student teams",
    ],
  },
  {
    role: "CWC Member",
    period: "Jul 2025 – Jul 2026 · 1 yr 1 mo",
    mode: "On-site",
    skill: "Time Management",
    points: ["Served on the Core Working Committee, coordinating chapter operations and event scheduling"],
  },
  {
    role: "Volunteer",
    period: "Jul 2024 – Aug 2025 · 1 yr 2 mos",
    mode: "On-site",
    skill: "Teamwork, Collaborative Problem Solving +1 skill",
    points: ["Supported chapter events and technical sessions as a founding volunteer"],
  },
];

export const writing = {
  book: {
    title: "Conversations in the Courtyard",
    subtitle: "A Story of Eighteen Mantras",
    role: "Published Author",
    description:
      "A philosophical book in question-answer format exploring ancient wisdom through storytelling dialogue.",
    cover: "/images/book-cover.jpg",
    amazonUrl: "https://www.amazon.in/Conversations-courtyard-Story-Eighteen-Mantras-ebook/dp/B0GHSMYNP3",
  },
  podcast: {
    title: "Bhagavad Gita Podcast",
    channel: "GITA TATVAM CHANNEL",
    role: "Producer & Host",
    description:
      "A podcast series making Upanishadic philosophy accessible to modern audiences; led a 10-member content team (editors, screenplay writers, production workflow).",
    thumbnail: "/images/gita-podcast-thumbnail.jpg",
    youtubeUrl: "https://www.youtube.com/results?search_query=geetha+tatavam",
  },
};

export const certifications = [
  "MS Office Certified (Word, Excel, PowerPoint)",
  "NPTEL – Strategies for Sustainable Design (IIT Hyderabad)",
  "ANSYS Structural Analysis (AICTE Approved)",
  "Solid Edge Foundation Course (APSSDC Siemens Centre)",
  "Diploma in Information Technology",
  "Typing Speed 40 WPM Certified",
];

export const education = [
  {
    degree: "B.Tech Mechanical Engineering with Honours",
    school: "GVP College of Engineering, Visakhapatnam",
    period: "Aug 2024 – May 2027",
    detail: "CGPA 9.32",
  },
  {
    degree: "Diploma in Mechanical Engineering",
    school: "SMVM Polytechnic College, Tanuku",
    period: "Apr 2020 – Mar 2023",
    detail: "94.24%",
  },
  {
    degree: "Secondary School Certificate",
    school: "ZPHS High School, Eletipadu",
    period: "",
    detail: "CGPA 9.0 / 10",
  },
];
