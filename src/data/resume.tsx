import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";
import type { ComponentType, ReactNode, SVGProps } from "react";

type Skill = {
  name: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

type Hackathon = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  links: { href: string; title: string; icon: ReactNode }[];
};

const skills: Skill[] = [
  { name: "JavaScript" },
  { name: "TypeScript", icon: Typescript },
  { name: "SQL" },
  { name: "HTML5" },
  { name: "CSS3" },
  { name: "React", icon: ReactLight },
  { name: "SQL Databases" },
  { name: "Browser Local Storage" },
  { name: "REST API Integration" },
  { name: "AI API Integration" },
  { name: "Git" },
  { name: "GitHub" },
  { name: "Firebase" },
  { name: "Responsive Web Design" },
  { name: "UI Development" },
  { name: "CRUD Operations" },
  { name: "Debugging" },
  { name: "Problem-Solving" },
];

const hackathons: Hackathon[] = [
  {
    title: "School Hackathon",
    dates: "",
    location: "",
    description:
      "2nd Place: Collaborated in a team to develop an Android accessibility application using Android Studio to help deaf and hard-of-hearing people identify important environmental sounds, including fire alarms, babies crying, and car horns, through vibration-based alerts.",
    image: "",
    links: [],
  },
];

export const DATA = {
  name: "Crystalangel Mujawo",
  initials: "CM",
  url: "https://crystalangel05.github.io/portfolio-website/",
  location: "Harare, Zimbabwe",
  locationLink: "",
  description:
    "Software Developer and third-year Bachelor of Science in Computer Information Systems student at Africa University.",
  summary:
    "Software Developer and third-year Bachelor of Science in Computer Information Systems student at Africa University, with hands-on experience building responsive web applications using JavaScript, React, HTML, CSS and Typescript. Experienced in developing reusable React components, integrating AI APIs, debugging applications, and working with SQL databases. Proficient in Git and GitHub, with practical software development experience through internships at Skill and Hex Softwares, personal projects, and school hackathons. Strong foundation in problem-solving and user interface development, with a focus on building functional, scalable, and user-friendly software solutions.",
  avatarUrl: "/crystal.jpeg",
  skills,
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "mujawocrystal@gmail.com",
    tel: "+263 789 795 662",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/crystalangel05",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/crystal-mujawo-536446374",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:mujawocrystal@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "SkillMe",
      href: "",
      badges: [],
      location: "Remote",
      title: "Frontend Development Intern",
      logoUrl: "",
      start: "June 2025",
      end: "June 2026",
      description:
        "Developed OmniStore, a responsive e-commerce web application using React, JavaScript, and CSS, featuring product browsing, search, and individual product detail pages. Implemented global shopping cart state management using React Context API, with persistent cart data using localStorage. Built a checkout workflow with form validation, order summaries, and automated demo order confirmation. Integrated the DummyJSON API to fetch and display product data, implementing loading and error handling states. Implemented client-side routing with React Router and deployed the application using GitHub Pages. Managed project version control and code updates using Git and GitHub.",
    },
    {
      company: "Handmade Footwear Business",
      href: "",
      badges: [],
      location: "Harare, Zimbabwe",
      title: "Founder & Owner",
      logoUrl: "",
      start: "",
      end: "",
      description:
        "Manage product creation, customer orders, pricing, and sales for a handmade footwear business. Communicate with customers to understand their needs, manage custom orders, and deliver products that meet their requirements. Coordinate production schedules, manage competing priorities, and balance business operations with university studies.",
    },
  ],
  education: [
    {
      school: "Africa University",
      href: "#",
      degree: "Bachelor of Science in Computer Information Systems",
      logoUrl: "",
      start: "2024",
      end: "2028",
    },
    {
      school: "freeCodeCamp",
      href: "#",
      degree: "JavaScript Certification",
      logoUrl: "",
      start: "",
      end: "",
    },
    {
      school: "freeCodeCamp",
      href: "#",
      degree: "Responsive Web Design Certification",
      logoUrl: "",
      start: "",
      end: "",
    },
  ],
  projects: [
    {
      title: "OmniStore",
      href: "https://crystalangel05.github.io/omnistore/",
      dates: "",
      active: true,
      description:
        "Developed and deployed a responsive e-commerce application using React, featuring product browsing, search, filtering, and individual product detail pages. Implemented shared shopping cart state using React Context API, with quantity management, item removal, and localStorage persistence across page refreshes. Built a checkout workflow with form validation, order summaries, and demo order confirmation; integrated the DummyJSON API for product data retrieval.",
      technologies: [
        "React",
        "JavaScript",
        "Vite",
        "React Router",
        "Context API",
        "HTML",
        "CSS",
        "localStorage",
        "Git",
        "GitHub",
      ],
      links: [
        {
          type: "Website",
          href: "https://crystalangel05.github.io/omnistore/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/crystalangel05/omnistore",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "OrderFlow — E-commerce Dashboard (In Development)",
      href: "https://crystalangel05.github.io/ecommerce-react-website/",
      dates: "",
      active: true,
      description:
        "Developing a React-based e-commerce dashboard to build interactive user interfaces and practise component-based application development. Implementing frontend functionality for managing products, customers, and orders. Exploring reusable React components and application structure to improve code organisation and maintainability.",
      technologies: [
        "React",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Git",
        "GitHub",
      ],
      links: [
        {
          type: "Website",
          href: "https://crystalangel05.github.io/ecommerce-react-website/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/crystalangel05/ecommerce-react-website",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "ResumeCraft AI",
      href: "https://crystalangel05.github.io/ResumeCraftAI/",
      dates: "",
      active: true,
      description:
        "Developed an interactive resume-building application with AI API integration to generate professional resume summaries and assist users in creating tailored CV content. Implemented customizable resume templates, profile photo uploads, and PDF export functionality to support resume creation and downloading. Built a responsive user interface using HTML, CSS, and JavaScript, with interactive features designed to simplify the resume-building process.",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "AI API Integration",
        "Browser APIs",
      ],
      links: [
        {
          type: "Website",
          href: "https://crystalangel05.github.io/ResumeCraftAI/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/crystalangel05/ResumeCraftAI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons,
} as const;
