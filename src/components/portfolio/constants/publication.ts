export interface Publication {
  title: string;
  conference: string;
  year: string;
  type: string;
  description: string;
  keywords: string[];
  paperUrl: string;
  preprint?: boolean;
}


export const PUBLICATIONS: Publication[] = [
     {
     title: "NEP-TB-1.1K: A finding-level benchmark and comparative evaluation of modern deep learning detectors for tuberculosis-related radiographic findings on chest X-ray",
     conference: "Under Review at Scientific Reports",
   year: "2026",
     preprint: true,
     type: "Journal Submission",
     description: "NEP-TB-1.1K is an expert-curated benchmark of 1,034 frontal chest X-rays with 1,735 bounding boxes for two TB-related findings, airspace opacity and pleural effusion. The paper compares four detectors YOLOv12, RT-DETR, Faster R-CNN, and SSD-MobileNet in the curated dataset.",
     keywords: ["Medical Imaging", "Computer Aided Diagnosis", "CXR", "Chest X-ray"],
     paperUrl: "https://www.researchsquare.com/article/rs-11404289/v1", // Add the actual link to the paper
  },
 
  {
     title: "MIDAS: Adaptive Proxy Middleware for Mitigating Metadata Hotspots in HPC I/O at Scale",
     conference: "CloudCom 2025 The 16th IEEE International Conference on Cloud Computing Technology and Science",
     year: "2025",
     type: "Conference Paper",
     description: "The paper proposes MIDAS, a backend-agnostic middleware that adaptively balances and caches metadata requests to reduce hotspots in distributed storage systems, improving scalability and tail latency under bursty workloads.",
     keywords: ["Metadata Servers", "HPC I/O", "Middleware", "Distributed Systems"],
     paperUrl: "https://arxiv.org/abs/2511.18124", // Add the actual link to the paper
  },
   {
    title: "Hybrid Approach for Enhancing Traffic Signal Control with Computer Vision and Reinforcement Learning",
    conference: "2023 14th International Conference on Computing Communication and Networking Technologies (ICCCNT)",
    year: "2023",
    type: "Conference Paper",
    description: "This research presents a novel hybrid approach combining Computer Vision and Reinforcement Learning techniques to optimize traffic signal control systems, improving traffic flow efficiency at intersections.",
    keywords: ["Computer Vision", "Reinforcement Learning", "Traffic Control", "Smart Cities"],
    paperUrl: "https://ieeexplore.ieee.org/document/10307312", // Add the actual link to the paper

  },
  
];
