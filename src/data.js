/* ──────────────────────────────────────────────────────────────
   SAMPLE CONTENT – replace with your real jobs / copy.
   Later you can load `jobs` from an API instead of this file.
   ────────────────────────────────────────────────────────────── */

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Find Jobs", to: "/find-jobs" },
  { label: "Employers", to: "/employers" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

/** `name` is the value used in the ?cat= filter. */
export const categories = [
  { icon: "code", label: "IT &\nTechnology", name: "IT & Technology" },
  { icon: "megaphone", label: "Sales &\nMarketing", name: "Sales & Marketing" },
  { icon: "home", label: "Work From\nHome", name: "Work From Home" },
  { icon: "coins", label: "Finance &\nAccounts", name: "Finance & Accounts" },
  { icon: "users", label: "HR &\nAdministration", name: "HR & Administration" },
  { icon: "gear", label: "Operations", name: "Operations" },
  { icon: "heart", label: "Healthcare", name: "Healthcare" },
  { icon: "wrench", label: "Engineering", name: "Engineering" },
  { icon: "dots", label: "More\nCategories", name: "" },
];

export const categoryOptions = categories
  .filter((c) => c.name)
  .map((c) => ({ label: c.name, icon: c.icon }));

export const industries = [
  { icon: "laptop", label: "IT / ITES" },
  { icon: "factory", label: "Manufacturing" },
  { icon: "heart", label: "Healthcare" },
  { icon: "cart", label: "Retail" },
  { icon: "cap", label: "Education" },
  { icon: "dots", label: "More Industries" },
];

export const jobTypes = ["Full Time", "Part Time", "Contract", "Internship"];
export const workModes = ["On-site", "Hybrid", "Remote"];
export const experienceLevels = ["Fresher", "1–3 years", "3–5 years", "5+ years"];

/** `posted` = days ago. */
export const jobs = [
  {
    id: "software-engineer-hyderabad",
    title: "Software Engineer",
    icon: "code",
    category: "IT & Technology",
    industry: "IT / ITES",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "1–3 years",
    salary: "₹4 – 8 LPA",
    posted: 1,
    desc: "Develop and maintain software applications, collaborate with the team, and ensure quality delivery.",
    responsibilities: [
      "Design, build and maintain web applications and APIs",
      "Write clean, tested and well-documented code",
      "Collaborate with product and QA to ship features on time",
      "Review code and help improve engineering practices",
    ],
    requirements: [
      "B.E / B.Tech / MCA or equivalent",
      "Hands-on experience with JavaScript / Java / Python",
      "Good understanding of databases and REST APIs",
      "Strong problem-solving and communication skills",
    ],
    skills: ["JavaScript", "React", "Node.js", "SQL", "Git"],
  },
  {
    id: "hr-executive-hyderabad",
    title: "HR Executive",
    icon: "users",
    category: "HR & Administration",
    industry: "IT / ITES",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "1–3 years",
    salary: "₹2.4 – 4 LPA",
    posted: 2,
    desc: "Manage end-to-end recruitment, coordinate interviews, and support HR operations.",
    responsibilities: [
      "Source, screen and shortlist candidates across roles",
      "Schedule and coordinate interviews with hiring managers",
      "Maintain candidate trackers and HR records",
      "Support onboarding and employee engagement activities",
    ],
    requirements: [
      "Graduate / MBA (HR) preferred",
      "1+ years in recruitment or HR operations",
      "Good command of job portals and LinkedIn",
      "Excellent communication and coordination skills",
    ],
    skills: ["Sourcing", "Screening", "Naukri / LinkedIn", "Coordination"],
  },
  {
    id: "marketing-executive-hyderabad",
    title: "Marketing Executive",
    icon: "megaphone",
    category: "Sales & Marketing",
    industry: "Retail",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "1–3 years",
    salary: "₹2.5 – 4.5 LPA",
    posted: 3,
    desc: "Plan and execute marketing activities, manage campaigns, and drive lead generation.",
    responsibilities: [
      "Plan and run digital and offline marketing campaigns",
      "Manage social media channels and content calendar",
      "Track campaign performance and report results",
      "Coordinate with sales for lead follow-ups",
    ],
    requirements: [
      "Graduate in Marketing / Business / Mass Communication",
      "Experience with social media and basic analytics",
      "Creative thinking and strong writing skills",
    ],
    skills: ["Digital Marketing", "SEO", "Social Media", "Canva", "Analytics"],
  },
  {
    id: "sales-executive-hyderabad",
    title: "Sales Executive",
    icon: "chart",
    category: "Sales & Marketing",
    industry: "Manufacturing",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "Fresher",
    salary: "₹2 – 3.6 LPA + incentives",
    posted: 3,
    desc: "Identify business opportunities, connect with clients, and achieve sales targets.",
    responsibilities: [
      "Generate leads and convert them into customers",
      "Meet clients and present products / services",
      "Maintain client relationships and follow up regularly",
      "Achieve monthly and quarterly sales targets",
    ],
    requirements: [
      "Any graduate; freshers with good communication can apply",
      "Willingness to travel locally",
      "Target-driven attitude",
    ],
    skills: ["Lead Generation", "Negotiation", "CRM", "Communication"],
  },
  {
    id: "accounts-executive-secunderabad",
    title: "Accounts Executive",
    icon: "coins",
    category: "Finance & Accounts",
    industry: "Manufacturing",
    location: "Secunderabad, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "3–5 years",
    salary: "₹3 – 5 LPA",
    posted: 4,
    desc: "Handle day-to-day accounting, GST filings, reconciliations and month-end closing.",
    responsibilities: [
      "Maintain books of accounts and bank reconciliations",
      "Prepare GST, TDS returns and supporting schedules",
      "Handle payables, receivables and vendor follow-ups",
      "Support month-end closing and audits",
    ],
    requirements: ["B.Com / M.Com", "Hands-on Tally and Excel", "Knowledge of GST and TDS"],
    skills: ["Tally", "GST", "TDS", "Excel", "Reconciliation"],
  },
  {
    id: "operations-coordinator-hyderabad",
    title: "Operations Coordinator",
    icon: "gear",
    category: "Operations",
    industry: "Retail",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    mode: "Hybrid",
    experience: "1–3 years",
    salary: "₹2.8 – 4.2 LPA",
    posted: 5,
    desc: "Coordinate daily operations, vendors and teams to keep processes running smoothly.",
    responsibilities: [
      "Coordinate day-to-day operations across teams",
      "Track orders, inventory and vendor deliveries",
      "Prepare MIS reports for management",
      "Resolve process issues quickly",
    ],
    requirements: ["Graduate in any stream", "Good Excel skills", "Strong organising ability"],
    skills: ["MIS", "Excel", "Vendor Management", "Coordination"],
  },
  {
    id: "staff-nurse-warangal",
    title: "Staff Nurse",
    icon: "heart",
    category: "Healthcare",
    industry: "Healthcare",
    location: "Warangal, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "1–3 years",
    salary: "₹2 – 3.2 LPA",
    posted: 6,
    desc: "Provide patient care, assist doctors and maintain accurate medical records in a hospital setting.",
    responsibilities: [
      "Provide bedside care and monitor patients",
      "Assist doctors during procedures and rounds",
      "Maintain accurate patient records",
      "Follow infection-control and safety protocols",
    ],
    requirements: ["GNM / B.Sc Nursing", "Valid nursing council registration", "Shift flexibility"],
    skills: ["Patient Care", "Clinical Documentation", "Emergency Care"],
  },
  {
    id: "mechanical-engineer-hyderabad",
    title: "Mechanical Engineer",
    icon: "wrench",
    category: "Engineering",
    industry: "Manufacturing",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "3–5 years",
    salary: "₹4 – 7 LPA",
    posted: 7,
    desc: "Support production, maintenance and process improvement activities on the shop floor.",
    responsibilities: [
      "Monitor production processes and machine performance",
      "Plan preventive maintenance schedules",
      "Identify and implement process improvements",
      "Ensure safety and quality compliance",
    ],
    requirements: ["B.E / B.Tech / Diploma in Mechanical", "Experience in a manufacturing plant", "Knowledge of AutoCAD preferred"],
    skills: ["AutoCAD", "Maintenance", "Lean", "Quality"],
  },
  {
    id: "customer-support-remote",
    title: "Customer Support Executive",
    icon: "users",
    category: "Work From Home",
    industry: "IT / ITES",
    location: "Remote (India)",
    type: "Full Time",
    mode: "Remote",
    experience: "Fresher",
    salary: "₹2 – 3 LPA",
    posted: 8,
    desc: "Handle customer queries over chat and email, resolve issues and maintain high satisfaction.",
    responsibilities: [
      "Respond to customer queries via chat, email and calls",
      "Resolve issues and escalate when needed",
      "Document interactions in the support system",
    ],
    requirements: ["Graduate / Undergraduate", "Excellent English communication", "Own laptop and stable internet"],
    skills: ["Communication", "Typing", "Problem Solving"],
  },
  {
    id: "business-development-karimnagar",
    title: "Business Development Executive",
    icon: "chart",
    category: "Sales & Marketing",
    industry: "Education",
    location: "Karimnagar, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "1–3 years",
    salary: "₹2.4 – 4 LPA + incentives",
    posted: 9,
    desc: "Drive admissions and partnerships by reaching out to students, parents and institutions.",
    responsibilities: [
      "Reach out to prospective students and institutions",
      "Conduct counselling sessions and demos",
      "Convert enquiries into admissions",
    ],
    requirements: ["Graduate in any stream", "Good communication in Telugu and English", "Two-wheeler preferred"],
    skills: ["Counselling", "Lead Conversion", "Telugu", "English"],
  },
  {
    id: "react-developer-bengaluru",
    title: "React Developer",
    icon: "code",
    category: "IT & Technology",
    industry: "IT / ITES",
    location: "Bengaluru, Karnataka",
    type: "Full Time",
    mode: "Hybrid",
    experience: "3–5 years",
    salary: "₹8 – 15 LPA",
    posted: 10,
    desc: "Build fast, accessible user interfaces for a product team working on modern web platforms.",
    responsibilities: [
      "Build reusable React components and pages",
      "Integrate REST / GraphQL APIs",
      "Optimise performance and accessibility",
      "Mentor junior developers",
    ],
    requirements: ["3+ years of React experience", "Strong JavaScript / TypeScript", "Experience with testing and CI"],
    skills: ["React", "TypeScript", "Redux", "Jest", "CSS"],
  },
  {
    id: "school-teacher-hyderabad",
    title: "Primary School Teacher",
    icon: "cap",
    category: "Operations",
    industry: "Education",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    mode: "On-site",
    experience: "1–3 years",
    salary: "₹2.2 – 3.6 LPA",
    posted: 12,
    desc: "Plan engaging lessons, assess progress and support the holistic development of students.",
    responsibilities: [
      "Plan and deliver lessons as per curriculum",
      "Assess students and share progress with parents",
      "Maintain a positive classroom environment",
    ],
    requirements: ["Graduate with B.Ed / NTT", "Fluent English communication", "Passion for teaching"],
    skills: ["Lesson Planning", "Classroom Management", "Communication"],
  },
];

export const whyChoose = [
  { icon: "award", title: "Quality Candidates", desc: "Pre-screened and job-ready professionals." },
  { icon: "layers", title: "Industry Expertise", desc: "Recruitment support across diverse industries." },
  { icon: "mapPin", title: "Pan-India Reach", desc: "Access to a wide and diverse talent pool." },
  { icon: "handshake", title: "Reliable Partnership", desc: "A long-term hiring partner for your growth." },
];

export const services = [
  {
    icon: "briefcase",
    title: "Permanent Recruitment",
    desc: "Full-cycle hiring for permanent roles. Selected candidates join your company's payroll.",
  },
  {
    icon: "users",
    title: "Bulk & Volume Hiring",
    desc: "Fast, structured hiring when you need to build or expand teams at scale.",
  },
  {
    icon: "cap",
    title: "Fresher & Entry-Level Hiring",
    desc: "Trainable, motivated talent for sales, support, operations and technical roles.",
  },
  {
    icon: "award",
    title: "Mid & Senior-Level Hiring",
    desc: "Targeted search for experienced professionals and team leads.",
  },
  {
    icon: "search",
    title: "Sourcing & Screening",
    desc: "Resume sourcing, telephonic screening and shortlisting so you only meet relevant candidates.",
  },
  {
    icon: "pencil",
    title: "Talent Consulting",
    desc: "Help with job descriptions, salary benchmarks and a hiring process that works.",
  },
];

export const process = [
  { title: "Share your requirement", desc: "Tell us the role, skills, budget and timeline." },
  { title: "We source & screen", desc: "We search, screen and shortlist relevant candidates." },
  { title: "You interview", desc: "Meet the shortlisted candidates and give us feedback." },
  { title: "Offer & joining", desc: "We support the offer, negotiation and joining." },
];

export const values = [
  { icon: "handshake", title: "Trust first", desc: "Honest communication with candidates and employers at every step." },
  { icon: "award", title: "Quality over quantity", desc: "We share fewer, better-matched profiles instead of long resume dumps." },
  { icon: "users", title: "People-centred", desc: "Every candidate is treated with respect, clarity and timely updates." },
  { icon: "chart", title: "Growth together", desc: "Our success depends on the long-term success of our clients and candidates." },
];

export const faqs = [
  {
    q: "Which industries and roles do you hire for?",
    a: "We recruit across industries (IT/ITES, manufacturing, healthcare, retail, education and more) and for roles from freshers to senior professionals.",
  },
  {
    q: "How does your recruitment process work?",
    a: "You share the requirement, we source and screen candidates, you interview the shortlisted profiles, and we support the offer and joining.",
  },
  {
    q: "Do the hired candidates join my payroll?",
    a: "Yes. For permanent recruitment, selected candidates join the client company's payroll directly.",
  },
  {
    q: "How can I apply for a job?",
    a: "Open any job on the Find Jobs page and use the Apply form on the job details page. Our team will contact you if your profile matches.",
  },
];

export const footerColumns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", to: "/" },
      { label: "Find Jobs", to: "/find-jobs" },
      { label: "Employers", to: "/employers" },
      { label: "About Us", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "For Employers",
    links: [
      { label: "Hire Talent", to: "/employers#enquiry" },
      { label: "Recruitment Services", to: "/employers#services" },
    ],
  },
  {
    title: "For Job Seekers",
    links: [
      { label: "Browse Jobs", to: "/find-jobs" },
      { label: "Job Alerts", to: "/find-jobs#alerts" },
    ],
  },
];

export const daysAgo = (d) => (d <= 0 ? "Today" : d === 1 ? "1 day ago" : `${d} days ago`);

/* Replace these with your real contact details. */
export const contactInfo = {
  email: "info@hire2need.com",
  phone: "+91 00000 00000",
  address: "Hyderabad, Telangana, India",
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
};
