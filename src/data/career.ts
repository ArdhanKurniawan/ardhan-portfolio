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
  role?: string;
  status: "Full-time" | "Part-time and probation" | "Internship";
  period: CareerPeriod;
  summary?: string;
}

interface EmployerExperience {
  employer: { name: string; formerName?: string };
  phases: readonly ExperiencePhase[];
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

export const workExperience = [
  {
    employer: profile.employer,
    phases: [
      {
        role: "Web Developer",
        status: "Full-time",
        period: { start: { dateTime: "2023", label: "2023" }, end: "present" },
        summary: profile.workSummary,
      },
      {
        status: "Part-time and probation",
        period: { start: { dateTime: "2022", label: "From 2022" } },
        summary:
          "I continued with the same employer after the internship and before the full-time role.",
      },
      {
        status: "Internship",
        period: {
          start: { dateTime: "2022-03", label: "March 2022" },
          end: { dateTime: "2022-06", label: "June 2022" },
        },
      },
    ],
  },
  {
    employer: { name: "PT Nusantara Global Inovasi" },
    phases: [
      {
        status: "Internship",
        period: {
          start: { dateTime: "2021-05", label: "May 2021" },
          end: { dateTime: "2021-12", label: "December 2021" },
        },
      },
    ],
  },
] satisfies readonly EmployerExperience[];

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
    program: "Vocational secondary education",
    period: {
      start: { dateTime: "2018-07", label: "July 2018" },
      end: { dateTime: "2022-06", label: "June 2022" },
    },
  },
] satisfies readonly EducationEntry[];

export const skillGroups = [
  { title: "Backend", skills: ["PHP", "CodeIgniter 3", "Laravel"] },
  { title: "Frontend", skills: ["HTML", "CSS", "JavaScript"] },
  { title: "Database", skills: ["MySQL"] },
  {
    title: "Tools and infrastructure",
    skills: ["Git", "GitHub", "GitHub Actions"],
  },
  {
    title: "Integration and security",
    skills: [
      "REST APIs",
      "ERP and payment integrations",
      "Web application security",
      "Performance optimization",
    ],
  },
] satisfies readonly SkillGroup[];
