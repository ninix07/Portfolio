export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    title: "Associate Machine Learning Engineer",
    company: "SecurityPal",
    location: "Kathmandu, Nepal",
    period: "May 2025 – Nov 2025",
    description: [
      "Built agentic AI systems using Google ADK, focusing on modular agent design and goal-driven behavior.",
      "Integrated A2A (Agent-to-Agent) communication to enable autonomous coordination and task execution.",
      "Implemented a graph-based natural language representation framework to enhance retrieval precision and context awareness in Retrieval-Augmented Generation (RAG) systems."
    ],
  },
  {
    title: "Part Time Lecturer",
    company: "The Westminster College",
    location: "Lalitpur, Nepal",
    period: "September 2025 – May 2026",
    description: [
      "Teaching Python programming fundamentals to first-year Computer Science students.",
    ],
  },
  {
    title: "Research And Development Engineer",
    company: "SecurityPal",
    location: "Kathmandu, Nepal",
    period: "Nov 2025 – Present",
    description: [
      "Designed and implemented a diffusion-based text generation model that probabilistically reasons over contextual embeddings to answer complex, context-aware questions.",
      "Built a fully autonomous, end to end report generation pipeline that transforms raw, unstructured data into coherent, publication ready narratives and charts with zero human intervention."
    ],
  },
  {
    title: "Research Intern",
    company: "AI Lab IITH",
    location: "Hyderabad, India",
    period: "Aug 2024 – May 2025",
    description: [
      "Conducted research on Diffusion Models and Conditional Diffusion for Indian-styled content generation.",
    ],
  },
  {
    title: "Research Intern",
    company: "Dynamic Image Tagging Project",
    location: "Dhulikhel, Nepal",
    period: "Nov 2023 – Aug 2024",
    description: [
      "Developed image detection models using CNNs and image generation systems for specific tags using GANs."
    ],
  },
];