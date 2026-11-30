export interface Certification {
  title: string;
  issuer: string;
  type: string;
}


export const CERTIFICATIONS: Certification[] = [
  {
    title: "Microdegree™ in Artificial Intelligence",
    issuer: "Fusemachines AI Fellowship 2024",
    type: "Fellowship"
  },
  {
    title: "Supervised Machine Learning",
    issuer: "Dr. Andrew NG, Coursera",
    type: "Course"
  },
  {
    title: "Programming Fundamentals",
    issuer: "Duke University, Coursera",
    type: "Course"
  },
  {
    title: "Effective Public Speaking",
    issuer: "JCI Kavre",
    type: "Training"
  }
];