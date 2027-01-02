import { profile } from "./profile.ts";

interface CareerDate {
  dateTime: string;
  label: string;
}

export interface CareerPeriod {
  start: CareerDate;
  end?: CareerDate | "present";
}

interface ExperiencePhase {
  role: string;
  status: "Full-time" | "Part-time and probation" | "Internship";
  period: CareerPeriod;
}

interface EmployerExperience {
  employer: { name: string; formerName?: string };
  phases: readonly ExperiencePhase[];
  contributions?: readonly string[];
}

interface EducationEntry {
  institution: string;
  program: string;
  period: CareerPeriod;
}

interface SkillGroup {
  title: string;
  skills: readonly string[];
}

interface TrainingCourse {
  title: string;
  provider: string;
  year: number;
}

interface Achievement {
  title: string;
  event: string;
  year: number;
}

const fullTimeStart = { dateTime: "2023-04", label: "April 2023" };
const employmentTransition = { dateTime: "2022-06", label: "June 2022" };

export const professionalFocus = [
  {
    title: "Backend development",
    summary:
      "Maintainable PHP applications, database-backed workflows, and REST APIs.",
  },
  {
    title: "Performance and security",
    summary:
      "Application security and performance work alongside ERP and payment integrations.",
  },
  {
    title: "Continuous learning",
    summary:
      "I study Informatics at Universitas Semarang and apply what I learn in academic software projects.",
  },
] as const;

export const workExperience: readonly EmployerExperience[] = [
  {
    employer: profile.employer,
    contributions: [
      "Developed a versioned REST API with PHP and CodeIgniter and built Odoo ERP synchronization workflows.",
      "Contributed to DOKU payment gateway integration, including virtual accounts and reconciliation.",
      "Improved MySQL queries, caching, and web resource loading to optimize performance.",
      "Strengthened application security through authentication, access controls, input validation, and bot protection.",
      "Developed procurement automation for SLA monitoring, reminders, and Google Sheets reporting.",
      "Configured GitHub Actions checks for code quality, security, and performance.",
    ],
    phases: [
      {
        role: "Web Developer",
        status: "Full-time",
        period: { start: fullTimeStart, end: "present" },
      },
      {
        role: "Web Developer",
        status: "Part-time and probation",
        period: { start: employmentTransition, end: fullTimeStart },
      },
      {
        role: "Web Developer Intern",
        status: "Internship",
        period: {
          start: { dateTime: "2022-03", label: "March 2022" },
          end: employmentTransition,
        },
      },
    ],
  },
  {
    employer: { name: "PT. Nusantara Global Inovasi" },
    phases: [
      {
        role: "Student Intern",
        status: "Internship",
        period: {
          start: { dateTime: "2021-05", label: "May 2021" },
          end: { dateTime: "2021-12", label: "December 2021" },
        },
      },
    ],
  },
];

export const education = [
  {
    institution: "Universitas Semarang",
    program: "Bachelor’s studies in Informatics · In progress",
    period: {
      start: { dateTime: "2023-09", label: "September 2023" },
      end: "present",
    },
  },
  {
    institution: "SMK Negeri 7 Semarang",
    program: "Information Systems, Networks, and Applications",
    period: {
      start: { dateTime: "2018-07", label: "July 2018" },
      end: { dateTime: "2022-06", label: "June 2022" },
    },
  },
] satisfies readonly EducationEntry[];

export const skillGroups = [
  {
    title: "Languages and web technologies",
    skills: ["PHP", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks and libraries",
    skills: ["CodeIgniter 3", "Bootstrap", "jQuery"],
  },
  {
    title: "Database and performance",
    skills: [
      "MySQL",
      "Query optimization",
      "Indexing",
      "Caching",
      "Lighthouse",
    ],
  },
  {
    title: "Backend and integrations",
    skills: [
      "REST APIs",
      "JWT authentication",
      "Payment gateway and ERP integration",
      "AI API integration",
      "Model Context Protocol (MCP)",
    ],
  },
  {
    title: "Infrastructure and DevOps",
    skills: ["Linux", "Nginx", "Docker", "cPanel", "GitHub Actions"],
  },
  { title: "Web security", skills: ["Application security", "Cloudflare WAF"] },
  { title: "Development tools", skills: ["Git", "GitHub", "Composer"] },
] satisfies readonly SkillGroup[];

export const professionalTraining = [
  {
    title: "CCNAv7: Introduction to Networks",
    provider: "Cisco Networking Academy",
    year: 2024,
  },
  { title: "Docker for DevOps", provider: "ADINUSA", year: 2021 },
  { title: "Linux System Administration", provider: "ADINUSA", year: 2021 },
] satisfies readonly TrainingCourse[];

export const achievements = [
  {
    title: "Third place, Artificial Intelligence",
    event: "Lomba Kompetensi Siswa (LKS)",
    year: 2020,
  },
] satisfies readonly Achievement[];
