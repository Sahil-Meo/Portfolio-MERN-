import {
  Code2,
  Database,
  Globe,
  LayoutGrid,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiFiverr, SiUpwork } from "react-icons/si";

/* ------------------------------------------------------------------ *
 *  CONTENT
 *  Everything the page says lives here. Swap copy, images and links
 *  without touching a single component.
 * ------------------------------------------------------------------ */

export const SITE = {
  name: "Muhammad Sahil",
  initials: "MS",
  role: "Full-stack MERN and WordPress developer",
  availability: "Available for new projects — August 2026",
  email: "contactsahilmajeed@gmail.com",
  whatsapp: "+923265141541",
  location: "Vehari, Punjab, Pakistan — working GMT+5, flexible for EU and US calls",
  socials: [
    { label: "GitHub",   href: "https://github.com/",  icon: FaGithub  },
    { label: "LinkedIn", href: "https://linkedin.com/", icon: FaLinkedin },
    { label: "Upwork",   href: "https://upwork.com/",   icon: SiUpwork  },
    { label: "Fiverr",   href: "https://fiverr.com/",   icon: SiFiverr  },
  ],
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
];

export const STATS = [
  { value: "2+", label: "Years experience" },
  { value: "30+", label: "Projects delivered" },
  { value: "25+", label: "Happy clients" },
];

export const SERVICES = [
  {
    icon: LayoutGrid,
    title: "Custom Web Applications",
    body: "Dashboards, booking systems and internal tools built end to end on the MERN stack — the software your business runs on.",
    points: [
      "Roles, auth and admin panels",
      "Stripe and local payment gateways",
      "Built to survive real traffic",
    ],
  },
  {
    icon: Code2,
    title: "Frontend Development",
    body: "Pixel-accurate React and Next.js interfaces that load quickly on a mid-range phone and feel effortless to use.",
    points: [
      "Figma or PSD to working UI",
      "Responsive down to 360px",
      "Core Web Vitals in the green",
    ],
  },
  {
    icon: Database,
    title: "Backend & APIs",
    body: "Node, Express, MongoDB and MySQL services that connect your site to the tools your team already uses.",
    points: [
      "Documented REST APIs",
      "Third-party integrations",
      "Deployment on cPanel or VPS",
    ],
  },
  {
    icon: Globe,
    title: "WordPress & WooCommerce",
    body: "Custom themes, plugins and online stores you can edit yourself — without a page-builder slowing everything down.",
    points: [
      "Hand-built themes, no bloat",
      "WooCommerce setup and checkout",
      "Speed and security clean-ups",
    ],
  },
];

export const PROJECTS = [
  {
    category: "MERN application",
    title: "LedgerLite",
    short_description: "Invoicing and expense dashboard that cut one agency's month-end close from two days to an afternoon.",
    technologies: ["React", "Node", "MongoDB", "Stripe"],
    live_url: "#",
    github_url: "#",
    image_url: "",
    image_alt: "LedgerLite invoicing dashboard",
  },
  {
    category: "Next.js application",
    title: "ClinicQueue",
    short_description: "Appointment booking with SMS reminders for a three-branch dental practice. No-shows dropped by a third.",
    technologies: ["Next.js", "Express", "MySQL", "Twilio"],
    live_url: "#",
    github_url: "#",
    image_url: "",
    image_alt: "ClinicQueue appointment booking screen",
  },
  {
    category: "WooCommerce store",
    title: "Vehari Organics",
    short_description: "A 220-product grocery store with cash-on-delivery zones and a checkout that finally works on a slow connection.",
    technologies: ["WordPress", "WooCommerce", "PHP", "MySQL"],
    live_url: "#",
    github_url: "#",
    image_url: "",
    image_alt: "Vehari Organics storefront",
  },
  {
    category: "MERN application",
    title: "RouteSheet",
    short_description: "Dispatch board for a 14-van delivery fleet. Drivers get the day's stops on their phone, the office stops printing sheets.",
    technologies: ["React", "Node", "MongoDB", "Mapbox"],
    live_url: "#",
    github_url: "#",
    image_url: "",
    image_alt: "RouteSheet dispatch board",
  },
  {
    category: "WordPress site",
    title: "Kestrel Studio",
    short_description: "Marketing site with an editable case-study builder. The team ships new work without asking a developer.",
    technologies: ["WordPress", "ACF", "PHP", "SCSS"],
    live_url: "#",
    github_url: "#",
    image_url: "",
    image_alt: "Kestrel Studio case study page",
  },
];

export const STACK = [
  {
    group: "Frontend",
    items: [
      { short: "Re", label: "React.js" },
      { short: "Nx", label: "Next.js" },
      { short: "Vu", label: "Vue.js" },
      { short: "Tw", label: "Tailwind CSS" },
      { short: "JS", label: "JavaScript (ES6+)" },
    ],
  },
  {
    group: "Backend",
    items: [
      { short: "No", label: "Node.js" },
      { short: "Ex", label: "Express" },
      { short: "API", label: "REST APIs" },
      { short: "PHP", label: "PHP" },
      { short: "Au", label: "Auth & JWT" },
    ],
  },
  {
    group: "Database",
    items: [
      { short: "Mo", label: "MongoDB" },
      { short: "My", label: "MySQL" },
      { short: "Mn", label: "Mongoose" },
      { short: "Rd", label: "Redis caching" },
    ],
  },
  {
    group: "Tools & platforms",
    items: [
      { short: "Git", label: "Git & GitHub" },
      { short: "WP", label: "WordPress" },
      { short: "cP", label: "cPanel & VPS" },
      { short: "Fg", label: "Figma handoff" },
    ],
  },
];

export const PROCESS = [
  {
    title: "Discovery",
    body: "A call to understand the business, the users and the deadline. You get a written scope and a fixed quote — no surprises later.",
  },
  {
    title: "Design & planning",
    body: "Wireframes or a Figma pass, the data model, and a milestone plan you sign off before a line of code is written.",
  },
  {
    title: "Development & testing",
    body: "Weekly builds on a staging link you can click through, tested on real phones before anything reaches your customers.",
  },
  {
    title: "Launch & support",
    body: "Deployment, backups, a short handover video, and 30 days of free fixes after go-live.",
  },
];

export const REVIEWS = [
  {
    quote:
      "We'd been quoted three months by an agency. Sahil had our booking system live in six weeks and it has taken 1,400 appointments since without a single support ticket from my staff.",
    name: "Dr. Ayesha Kamran",
    meta: "Owner, Smile Dental — Lahore · Direct",
    avatar: "",
  },
  {
    quote:
      "Our WooCommerce checkout was dropping half the carts on mobile. He found it in two days, rebuilt the theme, and our conversion rate went from 0.9% to 2.6% in a month.",
    name: "Daniel Okafor",
    meta: "Founder, Northlane Supply · Upwork",
    avatar: "",
  },
  {
    quote:
      "What I valued most was the Monday update, every Monday, whether it was good news or not. I've worked with eight developers and two of them did that.",
    name: "Marta Bielik",
    meta: "Operations Lead, Kestrel Agency · Direct",
    avatar: "",
  },
  {
    quote:
      "He rewrote a plugin the previous developer left behind and documented every function. Our new hire picked the codebase up in a week.",
    name: "Imran Rafiq",
    meta: "CTO, Batala Logistics · Direct",
    avatar: "",
  },
  {
    quote:
      "The handover video was ten minutes long and answered every question my team had. Nobody has needed to email him since launch.",
    name: "Sofia Marchetti",
    meta: "Marketing Manager, Verdea · Fiverr",
    avatar: "",
  },
];

export const ABOUT = {
  heading: "Hi, I'm Sahil",
  paragraphs: [
    "I started out fixing broken WordPress sites for shops around Vehari — the kind of jobs where the previous developer had disappeared. Learning to read someone else's mess taught me more about writing clean code than any course did.",
    "Two years and thirty-odd projects later I build full applications on the MERN stack, but the habit stuck: everything I hand over is code another developer can pick up, on a stack you can actually hire for.",
    "Working with me is quiet and predictable. You get a fixed scope, a staging link from week one, and an honest answer when something will take longer than I first thought.",
  ],
  pills: [
    "On-time delivery",
    "Weekly written updates",
    "30 days post-launch support",
    "NDA-friendly",
  ],
  image: "/about_image.png",
  imageAlt: "Sahil at his desk",
};

export const PROJECT_TYPES = [
  "Choose one…",
  "New web application",
  "Frontend build from a design",
  "API or backend work",
  "WordPress or WooCommerce",
  "Rescue an existing site",
];

export const BUDGETS = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $8,000",
  "$8,000+",
];
