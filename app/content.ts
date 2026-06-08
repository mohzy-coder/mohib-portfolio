// =====================================================================
// Mohib Ahmed — site content
// Real details pulled from Mohib_Ahmed_Resume.docx (IT-focused).
// Edit this file to update the site; components read from here.
// =====================================================================

export const profile = {
  name: "Mohib Ahmed",
  role: "IT Technical Support Specialist",
  location: "Greater Toronto Area, ON",
  tagline: "Making technology work for you",
  email: "mohibahmed109@gmail.com",
  phone: "416-779-4142",
  cvHref: "/Mohib_Ahmed_Resume.pdf",
  linkedin: {
    label: "linkedin.com/in/mohib-ahmedit",
    url: "https://www.linkedin.com/in/mohib-ahmedit",
  },
  github: {
    label: "github.com/mohzy-coder",
    url: "https://github.com/mohzy-coder",
  },
  instagram: "https://www.instagram.com/photo_graphy.mz?utm_source=qr&igsh=MTN2Z2J2ZjZ2bXI0OA==",
  youtube: "https://www.youtube.com/@_visor_",
};

export const summary = {
  heading: "Identity, access, and the people behind the tickets.",
  paragraphs: [
    "IT professional with hands-on experience in Active Directory, Microsoft Entra ID, Microsoft 365, and identity lifecycle management. Proven track record supporting Tier 1 and 2 identity issues and managing high-volume user provisioning and offboarding with full accuracy across enterprise environments.",
    "Known for clear communication, sharp troubleshooting, and working cross-functionally to streamline processes and improve the end-user experience.",
  ],
  facts: [
    { n: "3", l: "Microsoft certifications" },
    { n: "Tier 1 & 2", l: "Identity & access support" },
    { n: "100%", l: "Provisioning accuracy" },
  ],
};

export type SkillGroup = { kx: string; cat: string; badges: string[] };

export const skills: SkillGroup[] = [
  {
    kx: "01",
    cat: "Identity & Access Management",
    badges: [
      "Entra ID",
      "Active Directory",
      "MFA/SSO",
      "Conditional Access",
      "RBAC",
      "Lifecycle Management (Provisioning/Deprovisioning)",
      "LDAP",
      "Group Policy",
    ],
  },
  {
    kx: "02",
    cat: "Cloud & Systems Infrastructure",
    badges: [
      "Microsoft Azure",
      "Windows Server (2016–2022)",
      "Hybrid Cloud Integration",
      "M365 (Exchange, Teams, SharePoint, OneDrive)",
    ],
  },
  {
    kx: "03",
    cat: "Virtualization & VDI",
    badges: [
      "VMware vSphere",
      "VMware ESXi",
      "vCenter Server",
      "Citrix Virtual Apps and Desktops",
      "Citrix Studio",
      "Citrix Director",
      "Citrix Hypervisor",
    ],
  },
  {
    kx: "04",
    cat: "IT Operations & Support",
    badges: [
      "Tier 2 Troubleshooting",
      "ServiceNow",
      "Technical Documentation",
      "Remote Support (RDP/AnyDesk)",
      "Cross-Functional Collaboration",
    ],
  },
];

export type Role = {
  title: string;
  company: string;
  location: string;
  dates: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Role[] = [
  {
    title: "IT Technical Support Specialist",
    company: "Reliance Home Comfort",
    location: "Remote, Canada",
    dates: "May 2025 — Feb 2026",
    current: true,
    bullets: [
      "Provided front-line technical support, resolving login issues, password resets, account unlocks, MFA problems, and general user access requests through Active Directory.",
      "Assisted in the upgrade of Microsoft Active Directory from Windows Server 2019 to 2022 by supporting pre-migration checks, validating post-upgrade functionality, and coordinating with senior infrastructure teams.",
      "Conducted proactive system health checks using enterprise tools such as Dcdiag, Repadmin, Event Viewer, and performance monitors to identify underlying directory, network, or authentication issues before escalation to senior infrastructure teams.",
      "Supported end-user device setup and onboarding by preparing laptops, installing required software, applying standard configurations, and ensuring users could securely access corporate systems on day one.",
      "Troubleshot common desktop issues, including Wi-Fi/VPN connectivity, DNS conflicts, printer errors, Outlook/Teams issues, and Windows/macOS performance problems.",
      "Reduced ticket resolution time by implementing more efficient diagnostic steps, improving documentation quality within ServiceNow, and enhancing communication with end users to boost overall support satisfaction.",
      "Coordinated with senior IT teams to resolve escalated issues, updated internal documentation, improved troubleshooting procedures, and contributed to the development of knowledge base articles to streamline support operations.",
    ],
  },
  {
    title: "Helpdesk Agent",
    company: "Reliant Technologies Solutions Group",
    location: "Edmonton, AB",
    dates: "May 2024 — Sep 2024",
    bullets: [
      "Provided high-volume Tier 1 technical support by resolving password resets, account unlocks, MFA authentication issues, access problems, and general day-to-day user support requests, while maintaining strong adherence to security protocols.",
      "Performed core identity management tasks in Microsoft 365/Azure AD, including creating new users, assigning licenses, and adding users to appropriate security groups as part of the onboarding process.",
      "Delivered consistent technical support for Windows and macOS devices, using RDP and AnyDesk to remotely diagnose and fix issues related to applications, connectivity, and system performance.",
      "Supported onboarding and offboarding workflows by preparing user accounts, setting up initial workstation configurations, updating profiles, and ensuring terminated users were promptly removed from systems and applications.",
      "Addressed common network-related issues such as VPN failures, DNS errors, and Wi-Fi connectivity problems, escalating advanced issues while ensuring that proper troubleshooting steps were completed.",
      "Managed daily ticket queues within ServiceNow by documenting issues thoroughly, prioritizing critical requests, maintaining SLA compliance, and collaborating with upper-tier support teams to ensure smooth handoffs for complex issues.",
    ],
  },
  {
    title: "Supply Chain & Operations Support Associate",
    company: "Cotton House",
    location: "Toronto, Canada",
    dates: "May 2021 — Sep 2022",
    bullets: [
      "Demonstrated strong analytical skills by utilizing POWER BI and Excel for addressing product shortages, resupplies, and the timing of outgoing orders, resulting in higher customer satisfaction.",
      "Exhibited exceptional collaboration skills by working closely with sales, planning, and marketing teams to efficiently manage forecasting and order processing, ensuring customers received the desired product quantity and quality in the most efficient way.",
      "Upheld leadership by initiating and executing process enhancements, cooperating with cross-functional teams such as sales, finance, distribution, and IS to optimize order management, resulting in a 3-hour weekly efficiency gain.",
      "Collaborated with senior management to interview prospective interns, transformed onboarding processes, and leveraged expertise in training to ensure the consistent, successful orientation for all new hires.",
      "Executed daily supply chain transactions, including Purchase Order (PO) processing and inventory transfers directly within the SAP ERP system, ensuring accurate material tracking across all stages.",
      "Managed critical user accounts and access for the Operations department by creating and configuring new Active Directory accounts, ensuring immediate network and system logon capabilities for all new hires.",
      "Resolved core operational disruptions, including password resets, account unlock issues, and basic user authentication errors within Active Directory, minimizing login downtime for warehouse and planning staff.",
    ],
  },
];

export type Education = {
  yr?: string;
  degree: string;
  inst: string;
  note?: string;
};

export const education: Education[] = [
  {
    yr: "2025",
    degree: "Diploma — Infrastructure Analyst",
    inst: "NetSoft College of Technology · Mississauga, ON",
    note: "Hands-on labs in VMware vSphere/ESXi and Citrix, multi-tier Azure networking (VNets, NSGs, load balancers), and hybrid cloud — integrating on-prem Active Directory with Entra ID using RBAC and Conditional Access.",
  },
  {
    degree: "Bachelor of Commerce — Finance",
    inst: "University of Alberta · Edmonton, AB",
  },
];

export type Cert = { title: string; iss: string; code: string; img: string };

export const certifications: Cert[] = [
  { title: "Microsoft 365 Administrator", iss: "Microsoft", code: "MS-102", img: "certificates/MS-102.png" },
  { title: "Azure Administrator Associate", iss: "Microsoft", code: "AZ-104", img: "certificates/AZ-104.jpg" },
  { title: "Azure Database Administrator Associate", iss: "Microsoft", code: "DP-300", img: "certificates/DP-300.jpg" },
  { title: "Endpoint Administrator Associate", iss: "Microsoft", code: "MD-102", img: "certificates/MD-102.jpg" },
];

// ---- Photography ----

// Cinematic reel intro: one hero frame per destination (alphabetical).
export const reelShots = [
  { src: "blackpool-uk/DSCF0424.JPG", cap: "Blackpool, UK" },
  { src: "istanbul-turkey/20250426_112902.jpg", cap: "Istanbul, Turkey" },
  { src: "seoul-south-korea/20250901_112750.jpg", cap: "Seoul, South Korea" },
  { src: "tokyo-japan/20241230_201957.jpg", cap: "Tokyo, Japan" },
  { src: "Street/DSCF0063.jpg", cap: "Street" },
];

// Travel gallery, organized by destination (alphabetical, Street last).
export type Gallery = { location: string; folder: string; blurb: string; photos: string[] };

export const galleries: Gallery[] = [
  {
    location: "Blackpool, UK",
    folder: "blackpool-uk",
    blurb: "Seaside light along the Lancashire coast.",
    photos: ["DSCF0424.JPG", "DSCF0442.JPG", "DSCF0446.JPG", "DSCF0453.JPG", "DSCF0457.JPG", "DSCF0491.JPG"],
  },
  {
    location: "Istanbul, Turkey",
    folder: "istanbul-turkey",
    blurb: "Where two continents meet.",
    photos: ["20250426_112902.jpg", "20250427_175511.jpg", "20250427_180506.jpg", "20250427_184748.jpg", "20250427_185508.jpg"],
  },
  {
    location: "Seoul, South Korea",
    folder: "seoul-south-korea",
    blurb: "Neon nights and quiet mornings.",
    photos: ["20250901_112750.jpg", "20250901_185003.jpg", "20250902_142404.jpg", "20250902_191549.jpg", "20250902_193206.jpg"],
  },
  {
    location: "Tokyo, Japan",
    folder: "tokyo-japan",
    blurb: "Year's end in the capital.",
    photos: ["20241230_201957.jpg", "20241231_135940.jpg", "20241231_140807.jpg", "20241231_143152.jpg"],
  },
  {
    location: "Street",
    folder: "Street",
    blurb: "In-between moments, wherever I am.",
    photos: ["20260122_135448.jpg", "20260404_094630.jpg", "20260509_195648.jpg", "DSCF0063.jpg"],
  },
];

export type Video = { id: string; title: string; thumb: string };

// Real videos from @_visor_ — titles + thumbnails pulled from YouTube.
export const videos: Video[] = [
  { id: "wwfo1RZrI2I", title: "SUPERSTORE", thumb: "youtube/wwfo1RZrI2I.jpg" },
  { id: "tJxWQyrTaK0", title: "Song on the beach", thumb: "youtube/tJxWQyrTaK0.jpg" },
  { id: "AJbH0C1Fhic", title: "Banff - 4K", thumb: "youtube/AJbH0C1Fhic.jpg" },
  { id: "yi63JcqZVro", title: "Snowfall Edit - Private Beach", thumb: "youtube/yi63JcqZVro.jpg" },
];
