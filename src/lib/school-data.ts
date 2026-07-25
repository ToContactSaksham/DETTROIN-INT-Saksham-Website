import robotics from "@/assets/robotics.jpg";
import sports from "@/assets/sports.jpg";
import arts from "@/assets/arts.jpg";
import library from "@/assets/library.jpg";

export const SCHOOL = {
  name: "Pavna School",
  city: "Aligarh",
  legacyName: "DPS Aligarh",
  founded: 1998,
  founder: "Shri Pawan Jain",
  phone: "+91 8006409344",
  phoneHref: "tel:+918006409344",
};

export const STATS = [
  { value: 250, suffix: "+", label: "Educators" },
  { value: 30000, suffix: "+", label: "Learners taught" },
  { value: 20000, suffix: "+", label: "Parent families" },
  { value: 6000, suffix: "+", label: "Alumni network" },
  { value: 28, suffix: "+", label: "Years of legacy" },
];

export type Program = {
  id: string;
  tab: string;
  title: string;
  body: string;
  points: string[];
};

export const PROGRAMS: Program[] = [
  {
    id: "ai-robotics",
    tab: "AI & Robotics",
    title: "AI & Robotics",
    body: "A project-led programme where students move from computational thinking to building and programming working machines, then test their ideas in inter-school challenges.",
    points: ["Coding labs", "Robotics builds", "STEM competitions"],
  },
  {
    id: "co-curricular",
    tab: "Co-Curricular",
    title: "Co-curricular life",
    body: "Clubs and stage time that build confidence outside the syllabus — every learner is expected to speak, perform, or create in front of an audience each term.",
    points: ["Music", "Drama", "Debate", "Environmental science"],
  },
  {
    id: "sports",
    tab: "Sports",
    title: "Sports & athletics",
    body: "Cricket and football grounds, a swimming pool, basketball and tennis courts and an indoor gym, with coaching tracks for beginners as well as competitive athletes.",
    points: ["Cricket & football", "Swimming", "Court sports", "Indoor gym"],
  },
  {
    id: "seel",
    tab: "SEEL",
    title: "Social, emotional & ethical learning",
    body: "Our SEEL framework runs through the school day, giving students structured practice in empathy, self-regulation and ethical decision making alongside academics.",
    points: ["Mentor circles", "Wellbeing check-ins", "Service projects"],
  },
  {
    id: "boarding",
    tab: "Boarding",
    title: "Boarding life",
    body: "Day, weekly and full boarding options with resident mentors, structured routines and peer learning in a home-like residential setting.",
    points: ["Day boarding", "Weekly boarding", "Full boarding"],
  },
  {
    id: "faculty",
    tab: "Faculty",
    title: "Teaching faculty",
    body: "Educators trained at leading institutions who bring classroom craft and industry experience, supported by continuous professional development.",
    points: ["1:12 student–teacher ratio", "1:8 in early years"],
  },
  {
    id: "transport",
    tab: "Transport",
    title: "Transport",
    body: "A GPS-enabled bus fleet across key regional routes, staffed by trained drivers and attendants, with route and timing updates shared with parents.",
    points: ["GPS tracked", "Trained attendants", "Route updates"],
  },
];

export const GALLERY = [
  {
    src: robotics,
    alt: "Students building and programming a robot during an AI and robotics workshop at Pavna School",
    title: "AI & Robotics lab",
    caption: "Encouraging innovation",
  },
  {
    src: sports,
    alt: "Pavna School students playing basketball and running on the school sports ground",
    title: "Sports & athletics",
    caption: "Building character",
  },
  {
    src: arts,
    alt: "Pavna School students performing a classical dance in colourful costumes on the auditorium stage",
    title: "Music & arts",
    caption: "Fostering creativity",
  },
  {
    src: library,
    alt: "Students reading and taking notes at long tables in the Pavna School library",
    title: "Reading & writing",
    caption: "Enhancing communication",
  },
];

export const FAQS = [
  {
    q: "What curriculum does Pavna School follow?",
    a: "We follow the CBSE curriculum from pre-primary through Class XII, with academic pathways designed around different learning needs.",
  },
  {
    q: "Is boarding mandatory?",
    a: "No. Boarding is optional. Families can choose day boarding, weekly boarding (Monday to Saturday) or full boarding depending on what suits them.",
  },
  {
    q: "What is the student–teacher ratio?",
    a: "We maintain a 1:12 ratio across grades, and 1:8 in the early years programme so younger children get closer support.",
  },
  {
    q: "How does admission work?",
    a: "Register your interest online, attend an interaction with our academic team, submit documents and confirm the seat. The full step-by-step process is on the Admissions page.",
  },
];

export const CAMPUSES = [
  {
    name: "Pavna School, Aligarh",
    address:
      "Agra Highway, Near Gyan Mahavidyalaya, Aligarh – 202001, Uttar Pradesh",
    phone: "+91 8006409344",
    href: "tel:+918006409344",
  },
  {
    name: "Pavna International School, Sasni",
    address:
      "Aligarh–Agra Highway, Sasni, Hathras – 204216, Uttar Pradesh",
    phone: "+91 82669 54007",
    href: "tel:+918266954007",
  },
  {
    name: "Pavna School, Hathras",
    address:
      "8 km milestone, SH-33, Hathras–Mathura Road, Hathras – 204213, Uttar Pradesh",
    phone: "+91 7500182182",
    href: "tel:+917500182182",
  },
];
