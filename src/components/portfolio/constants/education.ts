export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
  cgpa: string;
}


export const EDUCATION: Education[] = [
  {
    degree: "B. Tech in Computer Science",
    institution: "Indian Institute of Technology, Hyderabad",
    period: "2024 – May 2025",
    details: "Final Year Academic Exchange Student from KU.",
    cgpa: "8.83/10",
  },
  {
    degree: "Bachelors in Computer Engineering",
    institution: "Kathmandu University",
    period: "2020 – May 2025",
    details: "Primary undergraduate degree.",
    cgpa: "3.96/4",
  },
];
