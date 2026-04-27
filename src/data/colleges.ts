export interface Branch {
  name: string;
  code: string;
  cutoffOC: number;
  cutoffBC: number;
  cutoffSC: number;
  cutoffST: number;
  seats: number;
}

export interface College {
  id: string;
  name: string;
  shortName: string;
  location: string;
  tier: "top" | "mid" | "lower";
  type: "university" | "private" | "autonomous";
  nirfRank?: number;
  fees: string;
  placementPercent: number;
  avgPackage: string;
  highestPackage: string;
  recruiters: string[];
  branches: Branch[];
  rating: number;
  infrastructure: number;
  description: string;
  videoUrl?: string;
}

export const colleges: College[] = [
  {
    id: "jntu-hyd",
    name: "JNTU Hyderabad (University College of Engineering)",
    shortName: "JNTUH UCE",
    location: "Kukatpally, Hyderabad",
    tier: "top",
    type: "university",
    nirfRank: 85,
    fees: "₹35,000/year",
    placementPercent: 85,
    avgPackage: "₹7.5 LPA",
    highestPackage: "₹42 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "Amazon", "Microsoft", "Google"],
    rating: 4.3,
    infrastructure: 4,
    description: "One of the most prestigious engineering universities in Telangana with excellent research facilities.",
    videoUrl: "/JNTUH.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 3500, cutoffBC: 5500, cutoffSC: 15000, cutoffST: 22000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 5000, cutoffBC: 8000, cutoffSC: 20000, cutoffST: 28000, seats: 120 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 8000, cutoffBC: 12000, cutoffSC: 25000, cutoffST: 35000, seats: 120 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 12000, cutoffBC: 18000, cutoffSC: 30000, cutoffST: 42000, seats: 120 },
      { name: "Civil Engineering", code: "CIVIL", cutoffOC: 15000, cutoffBC: 22000, cutoffSC: 35000, cutoffST: 48000, seats: 60 },
    ],
  },
  {
    id: "ou-coe",
    name: "Osmania University College of Engineering",
    shortName: "OU COE",
    location: "Amberpet, Hyderabad",
    tier: "top",
    type: "university",
    nirfRank: 95,
    fees: "₹32,000/year",
    placementPercent: 82,
    avgPackage: "₹7 LPA",
    highestPackage: "₹38 LPA",
    recruiters: ["TCS", "Infosys", "Deloitte", "Accenture", "Capgemini"],
    rating: 4.2,
    infrastructure: 4,
    description: "One of the oldest and most reputed engineering colleges in the state with a rich history.",
    videoUrl: "/OU.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 4000, cutoffBC: 6500, cutoffSC: 16000, cutoffST: 24000, seats: 90 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 5500, cutoffBC: 9000, cutoffSC: 22000, cutoffST: 30000, seats: 90 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 9000, cutoffBC: 13000, cutoffSC: 26000, cutoffST: 36000, seats: 60 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 13000, cutoffBC: 19000, cutoffSC: 32000, cutoffST: 44000, seats: 90 },
      { name: "Civil Engineering", code: "CIVIL", cutoffOC: 16000, cutoffBC: 24000, cutoffSC: 36000, cutoffST: 50000, seats: 60 },
    ],
  },
  {
    id: "cbit",
    name: "Chaitanya Bharathi Institute of Technology",
    shortName: "CBIT",
    location: "Gandipet, Hyderabad",
    tier: "top",
    type: "autonomous",
    nirfRank: 120,
    fees: "₹1,30,000/year",
    placementPercent: 90,
    avgPackage: "₹8 LPA",
    highestPackage: "₹44 LPA",
    recruiters: ["Amazon", "Microsoft", "Google", "TCS", "Deloitte", "Goldman Sachs"],
    rating: 4.5,
    infrastructure: 4.5,
    description: "Top autonomous college known for excellent placements and vibrant campus life.",
    videoUrl: "/CBIT.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 2500, cutoffBC: 4000, cutoffSC: 12000, cutoffST: 18000, seats: 180 },
      { name: "AI & Data Science", code: "AI", cutoffOC: 3000, cutoffBC: 5000, cutoffSC: 14000, cutoffST: 20000, seats: 60 },
      { name: "Information Technology", code: "IT", cutoffOC: 3500, cutoffBC: 5500, cutoffSC: 15000, cutoffST: 22000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 5000, cutoffBC: 8000, cutoffSC: 18000, cutoffST: 26000, seats: 180 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 8000, cutoffBC: 12000, cutoffSC: 24000, cutoffST: 34000, seats: 120 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 14000, cutoffBC: 20000, cutoffSC: 32000, cutoffST: 45000, seats: 120 },
    ],
  },
  {
    id: "vnrvjiet",
    name: "VNR Vignana Jyothi Institute of Engineering & Technology",
    shortName: "VNR VJIET",
    location: "Bachupally, Hyderabad",
    tier: "top",
    type: "autonomous",
    nirfRank: 130,
    fees: "₹1,50,000/year",
    placementPercent: 88,
    avgPackage: "₹7.5 LPA",
    highestPackage: "₹40 LPA",
    recruiters: ["Amazon", "Deloitte", "TCS", "Infosys", "Wipro", "Capgemini"],
    rating: 4.4,
    infrastructure: 4.3,
    description: "Premium autonomous institution with strong industry connections and modern facilities.",
    videoUrl: "/VNR VJIET.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 4500, cutoffBC: 7000, cutoffSC: 16000, cutoffST: 23000, seats: 180 },
      { name: "AI & Data Science", code: "AI", cutoffOC: 5000, cutoffBC: 8000, cutoffSC: 18000, cutoffST: 25000, seats: 60 },
      { name: "Information Technology", code: "IT", cutoffOC: 5500, cutoffBC: 8500, cutoffSC: 18000, cutoffST: 26000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 8000, cutoffBC: 12000, cutoffSC: 22000, cutoffST: 30000, seats: 120 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 12000, cutoffBC: 18000, cutoffSC: 28000, cutoffST: 38000, seats: 60 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 18000, cutoffBC: 25000, cutoffSC: 38000, cutoffST: 50000, seats: 120 },
    ],
  },
  {
    id: "vasavi",
    name: "Vasavi College of Engineering",
    shortName: "Vasavi",
    location: "Ibrahimbagh, Hyderabad",
    tier: "top",
    type: "autonomous",
    nirfRank: 140,
    fees: "₹1,40,000/year",
    placementPercent: 86,
    avgPackage: "₹7 LPA",
    highestPackage: "₹35 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "Tech Mahindra"],
    rating: 4.3,
    infrastructure: 4.2,
    description: "Well-established autonomous college with consistent placement records.",
    videoUrl: "/Vasavi.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 5000, cutoffBC: 8000, cutoffSC: 18000, cutoffST: 25000, seats: 180 },
      { name: "Information Technology", code: "IT", cutoffOC: 6000, cutoffBC: 9500, cutoffSC: 20000, cutoffST: 28000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 8500, cutoffBC: 13000, cutoffSC: 24000, cutoffST: 32000, seats: 120 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 12000, cutoffBC: 18000, cutoffSC: 28000, cutoffST: 38000, seats: 120 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 18000, cutoffBC: 26000, cutoffSC: 38000, cutoffST: 52000, seats: 60 },
      { name: "Civil Engineering", code: "CIVIL", cutoffOC: 22000, cutoffBC: 30000, cutoffSC: 42000, cutoffST: 55000, seats: 60 },
    ],
  },
  {
    id: "griet",
    name: "Gokaraju Rangaraju Institute of Engineering & Technology",
    shortName: "GRIET",
    location: "Bachupally, Hyderabad",
    tier: "top",
    type: "autonomous",
    nirfRank: 150,
    fees: "₹1,35,000/year",
    placementPercent: 85,
    avgPackage: "₹6.5 LPA",
    highestPackage: "₹32 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "Accenture", "Cognizant"],
    rating: 4.2,
    infrastructure: 4.1,
    description: "Reputed autonomous college with strong academics and good placement track record.",
    videoUrl: "/GRIET.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 6000, cutoffBC: 9000, cutoffSC: 20000, cutoffST: 28000, seats: 240 },
      { name: "AI & Data Science", code: "AI", cutoffOC: 7000, cutoffBC: 10000, cutoffSC: 22000, cutoffST: 30000, seats: 60 },
      { name: "Information Technology", code: "IT", cutoffOC: 7500, cutoffBC: 11000, cutoffSC: 22000, cutoffST: 30000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 10000, cutoffBC: 15000, cutoffSC: 26000, cutoffST: 35000, seats: 180 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 15000, cutoffBC: 22000, cutoffSC: 32000, cutoffST: 42000, seats: 120 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 22000, cutoffBC: 30000, cutoffSC: 42000, cutoffST: 55000, seats: 120 },
    ],
  },
  {
    id: "cvr",
    name: "CVR College of Engineering",
    shortName: "CVR",
    location: "Vastunagar, Ibrahimpatnam",
    tier: "mid",
    type: "autonomous",
    fees: "₹1,20,000/year",
    placementPercent: 80,
    avgPackage: "₹5.5 LPA",
    highestPackage: "₹24 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "Cognizant", "Tech Mahindra"],
    rating: 4.0,
    infrastructure: 4.0,
    description: "Growing autonomous college with improving placements and good infrastructure.",
    videoUrl: "/CVR.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 12000, cutoffBC: 18000, cutoffSC: 30000, cutoffST: 40000, seats: 180 },
      { name: "AI & Data Science", code: "AI", cutoffOC: 14000, cutoffBC: 20000, cutoffSC: 32000, cutoffST: 42000, seats: 60 },
      { name: "Information Technology", code: "IT", cutoffOC: 14000, cutoffBC: 20000, cutoffSC: 32000, cutoffST: 42000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 18000, cutoffBC: 25000, cutoffSC: 38000, cutoffST: 48000, seats: 120 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 25000, cutoffBC: 35000, cutoffSC: 45000, cutoffST: 58000, seats: 60 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 30000, cutoffBC: 40000, cutoffSC: 50000, cutoffST: 62000, seats: 120 },
    ],
  },
  {
    id: "vardhaman",
    name: "Vardhaman College of Engineering",
    shortName: "Vardhaman",
    location: "Shamshabad, Hyderabad",
    tier: "mid",
    type: "autonomous",
    fees: "₹1,15,000/year",
    placementPercent: 78,
    avgPackage: "₹5 LPA",
    highestPackage: "₹20 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "Cognizant", "HCL"],
    rating: 3.9,
    infrastructure: 3.8,
    description: "Well-managed autonomous college with consistent academic results.",
    videoUrl: "/Vardhaman.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 15000, cutoffBC: 22000, cutoffSC: 35000, cutoffST: 45000, seats: 180 },
      { name: "AI & Data Science", code: "AI", cutoffOC: 17000, cutoffBC: 24000, cutoffSC: 36000, cutoffST: 46000, seats: 60 },
      { name: "Information Technology", code: "IT", cutoffOC: 17000, cutoffBC: 24000, cutoffSC: 36000, cutoffST: 48000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 22000, cutoffBC: 30000, cutoffSC: 42000, cutoffST: 52000, seats: 120 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 35000, cutoffBC: 45000, cutoffSC: 55000, cutoffST: 65000, seats: 120 },
    ],
  },
  {
    id: "iare",
    name: "Institute of Aeronautical Engineering",
    shortName: "IARE",
    location: "Dundigal, Hyderabad",
    tier: "mid",
    type: "autonomous",
    fees: "₹1,25,000/year",
    placementPercent: 75,
    avgPackage: "₹5 LPA",
    highestPackage: "₹18 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "HCL", "Mindtree"],
    rating: 3.8,
    infrastructure: 4.0,
    description: "Modern campus with focus on aeronautical and computer science programs.",
    videoUrl: "/IARE.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 16000, cutoffBC: 23000, cutoffSC: 36000, cutoffST: 46000, seats: 300 },
      { name: "AI & Data Science", code: "AI", cutoffOC: 18000, cutoffBC: 25000, cutoffSC: 38000, cutoffST: 48000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 22000, cutoffBC: 30000, cutoffSC: 42000, cutoffST: 54000, seats: 180 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 35000, cutoffBC: 45000, cutoffSC: 56000, cutoffST: 68000, seats: 120 },
    ],
  },
  {
    id: "anurag",
    name: "Anurag University",
    shortName: "Anurag",
    location: "Ghatkesar, Hyderabad",
    tier: "mid",
    type: "private",
    fees: "₹1,40,000/year",
    placementPercent: 76,
    avgPackage: "₹5.2 LPA",
    highestPackage: "₹22 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "Accenture", "Cognizant"],
    rating: 3.9,
    infrastructure: 4.2,
    description: "Private university with modern campus and growing placement record.",
    videoUrl: "/Anurag.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 18000, cutoffBC: 25000, cutoffSC: 38000, cutoffST: 48000, seats: 240 },
      { name: "AI & Data Science", code: "AI", cutoffOC: 20000, cutoffBC: 28000, cutoffSC: 40000, cutoffST: 50000, seats: 120 },
      { name: "Information Technology", code: "IT", cutoffOC: 20000, cutoffBC: 28000, cutoffSC: 40000, cutoffST: 50000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 25000, cutoffBC: 34000, cutoffSC: 45000, cutoffST: 56000, seats: 120 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 38000, cutoffBC: 48000, cutoffSC: 58000, cutoffST: 70000, seats: 60 },
    ],
  },
  {
    id: "mallareddy",
    name: "Malla Reddy College of Engineering & Technology",
    shortName: "Malla Reddy",
    location: "Maisammaguda, Hyderabad",
    tier: "lower",
    type: "private",
    fees: "₹1,00,000/year",
    placementPercent: 65,
    avgPackage: "₹3.8 LPA",
    highestPackage: "₹12 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "HCL", "Cognizant"],
    rating: 3.4,
    infrastructure: 3.5,
    description: "Large group of colleges with affordable fees and decent placements.",
    videoUrl: "/Malla reddy.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 35000, cutoffBC: 45000, cutoffSC: 58000, cutoffST: 70000, seats: 360 },
      { name: "AI & Data Science", code: "AI", cutoffOC: 38000, cutoffBC: 48000, cutoffSC: 60000, cutoffST: 72000, seats: 120 },
      { name: "Information Technology", code: "IT", cutoffOC: 38000, cutoffBC: 48000, cutoffSC: 60000, cutoffST: 72000, seats: 180 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 42000, cutoffBC: 52000, cutoffSC: 64000, cutoffST: 76000, seats: 180 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 50000, cutoffBC: 60000, cutoffSC: 70000, cutoffST: 80000, seats: 120 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 55000, cutoffBC: 65000, cutoffSC: 75000, cutoffST: 85000, seats: 180 },
      { name: "Civil Engineering", code: "CIVIL", cutoffOC: 60000, cutoffBC: 70000, cutoffSC: 80000, cutoffST: 90000, seats: 120 },
    ],
  },
  {
    id: "geethanjali",
    name: "Geethanjali College of Engineering & Technology",
    shortName: "Geethanjali",
    location: "Cheeryal, Hyderabad",
    tier: "lower",
    type: "private",
    fees: "₹95,000/year",
    placementPercent: 62,
    avgPackage: "₹3.5 LPA",
    highestPackage: "₹10 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "HCL"],
    rating: 3.3,
    infrastructure: 3.3,
    description: "Affordable engineering college with focus on core engineering branches.",
    videoUrl: "/Geethanjali.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 40000, cutoffBC: 50000, cutoffSC: 62000, cutoffST: 74000, seats: 240 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 48000, cutoffBC: 58000, cutoffSC: 68000, cutoffST: 78000, seats: 120 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 55000, cutoffBC: 65000, cutoffSC: 75000, cutoffST: 85000, seats: 60 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 60000, cutoffBC: 70000, cutoffSC: 80000, cutoffST: 90000, seats: 120 },
      { name: "Civil Engineering", code: "CIVIL", cutoffOC: 65000, cutoffBC: 75000, cutoffSC: 85000, cutoffST: 95000, seats: 60 },
    ],
  },
  {
    id: "gurunanak",
    name: "Guru Nanak Institutions Technical Campus",
    shortName: "Guru Nanak",
    location: "Ibrahimpatnam, Hyderabad",
    tier: "lower",
    type: "private",
    fees: "₹90,000/year",
    placementPercent: 60,
    avgPackage: "₹3.2 LPA",
    highestPackage: "₹8 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "Cognizant"],
    rating: 3.2,
    infrastructure: 3.2,
    description: "Budget-friendly college with basic engineering programs.",
    videoUrl: "/Guru Nanak.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 45000, cutoffBC: 55000, cutoffSC: 66000, cutoffST: 78000, seats: 180 },
      { name: "Information Technology", code: "IT", cutoffOC: 48000, cutoffBC: 58000, cutoffSC: 68000, cutoffST: 80000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 52000, cutoffBC: 62000, cutoffSC: 72000, cutoffST: 82000, seats: 120 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 62000, cutoffBC: 72000, cutoffSC: 82000, cutoffST: 92000, seats: 120 },
      { name: "Civil Engineering", code: "CIVIL", cutoffOC: 68000, cutoffBC: 78000, cutoffSC: 88000, cutoffST: 98000, seats: 60 },
    ],
  },
  {
    id: "vbit",
    name: "Vignana Bharathi Institute of Technology",
    shortName: "VBIT",
    location: "Ghatkesar, Hyderabad",
    tier: "mid",
    type: "autonomous",
    fees: "₹1,25,000/year",
    placementPercent: 78,
    avgPackage: "₹6 LPA",
    highestPackage: "₹24 LPA",
    recruiters: ["TCS", "Infosys", "Wipro", "Cognizant", "Accenture", "Amazon"],
    rating: 4.0,
    infrastructure: 4.1,
    description: "Reputed autonomous college with strong CSE placements and a vibrant 13-acre campus.",
    videoUrl: "/VBIT.mp4",
    branches: [
      { name: "Computer Science & Engineering", code: "CSE", cutoffOC: 19000, cutoffBC: 28000, cutoffSC: 45000, cutoffST: 55000, seats: 180 },
      { name: "AI & Machine Learning", code: "AI", cutoffOC: 19000, cutoffBC: 28000, cutoffSC: 45000, cutoffST: 55000, seats: 60 },
      { name: "Information Technology", code: "IT", cutoffOC: 27000, cutoffBC: 38000, cutoffSC: 55000, cutoffST: 65000, seats: 120 },
      { name: "Electronics & Communication Engineering", code: "ECE", cutoffOC: 120000, cutoffBC: 130000, cutoffSC: 140000, cutoffST: 150000, seats: 120 },
      { name: "Electrical & Electronics Engineering", code: "EEE", cutoffOC: 138000, cutoffBC: 145000, cutoffSC: 155000, cutoffST: 165000, seats: 60 },
      { name: "Mechanical Engineering", code: "MECH", cutoffOC: 140000, cutoffBC: 150000, cutoffSC: 160000, cutoffST: 170000, seats: 60 },
      { name: "Civil Engineering", code: "CIVIL", cutoffOC: 140000, cutoffBC: 150000, cutoffSC: 160000, cutoffST: 170000, seats: 60 },
    ],
  },
];

export const branchDetails = [
  {
    code: "CSE",
    name: "Computer Science & Engineering",
    icon: "💻",
    scope: "Very High",
    avgSalary: "₹6-25 LPA",
    skills: ["Programming", "Data Structures", "Algorithms", "Web Development", "Cloud Computing"],
    tools: ["VS Code", "Git", "Docker", "AWS", "React", "Python"],
    careers: ["Software Engineer", "Full Stack Developer", "Data Engineer", "DevOps Engineer", "Cloud Architect"],
    trends: ["AI/ML Integration", "Cloud Native", "Cybersecurity", "Blockchain"],
    difficulty: "Medium-High",
    futureScope: "Extremely promising with growing demand across all industries. CSE graduates are among the highest paid freshers.",
    higherStudies: ["M.Tech in CS", "MS in USA/Canada", "MBA", "Data Science PG"],
  },
  {
    code: "AI",
    name: "AI & Data Science",
    icon: "🤖",
    scope: "Very High",
    avgSalary: "₹7-30 LPA",
    skills: ["Machine Learning", "Deep Learning", "Statistics", "Python", "NLP", "Computer Vision"],
    tools: ["TensorFlow", "PyTorch", "Jupyter", "Pandas", "Scikit-learn"],
    careers: ["AI Engineer", "Data Scientist", "ML Engineer", "Research Scientist", "AI Product Manager"],
    trends: ["Generative AI", "LLMs", "AutoML", "Edge AI", "AI Ethics"],
    difficulty: "High",
    futureScope: "Fastest growing field with massive demand. Companies are investing heavily in AI capabilities.",
    higherStudies: ["M.Tech in AI", "MS in AI/ML", "PhD in AI", "Data Science PG"],
  },
  {
    code: "IT",
    name: "Information Technology",
    icon: "🌐",
    scope: "High",
    avgSalary: "₹5-20 LPA",
    skills: ["Web Development", "Networking", "Database Management", "Cybersecurity", "Cloud"],
    tools: ["AWS", "Azure", "React", "Node.js", "SQL", "Linux"],
    careers: ["IT Consultant", "Systems Analyst", "Network Engineer", "Web Developer", "IT Manager"],
    trends: ["Cloud Migration", "DevOps", "Cybersecurity", "Digital Transformation"],
    difficulty: "Medium",
    futureScope: "Strong demand with digital transformation across industries. Good overlap with CSE careers.",
    higherStudies: ["M.Tech in IT", "MS", "MBA in IT Management", "Cybersecurity certifications"],
  },
  {
    code: "ECE",
    name: "Electronics & Communication Engineering",
    icon: "📡",
    scope: "High",
    avgSalary: "₹4-18 LPA",
    skills: ["Circuit Design", "Signal Processing", "Embedded Systems", "VLSI", "IoT"],
    tools: ["MATLAB", "Arduino", "Raspberry Pi", "Cadence", "Xilinx"],
    careers: ["Embedded Engineer", "VLSI Designer", "IoT Developer", "Telecom Engineer", "Hardware Engineer"],
    trends: ["5G Networks", "IoT", "Autonomous Vehicles", "Semiconductor Design"],
    difficulty: "Medium-High",
    futureScope: "Growing with IoT, 5G, and semiconductor industry. India's chip manufacturing push adds opportunities.",
    higherStudies: ["M.Tech in VLSI", "MS in ECE", "MBA", "Embedded Systems PG"],
  },
  {
    code: "EEE",
    name: "Electrical & Electronics Engineering",
    icon: "⚡",
    scope: "Medium-High",
    avgSalary: "₹4-15 LPA",
    skills: ["Power Systems", "Control Systems", "Electrical Machines", "Power Electronics", "Renewable Energy"],
    tools: ["MATLAB/Simulink", "AutoCAD Electrical", "ETAP", "PLC Programming"],
    careers: ["Power Engineer", "Control Systems Engineer", "Renewable Energy Engineer", "Electrical Designer"],
    trends: ["Renewable Energy", "Electric Vehicles", "Smart Grids", "Energy Storage"],
    difficulty: "Medium",
    futureScope: "Green energy revolution driving demand. EV industry creating new roles.",
    higherStudies: ["M.Tech in Power Systems", "MS", "MBA in Energy Management", "Renewable Energy PG"],
  },
  {
    code: "MECH",
    name: "Mechanical Engineering",
    icon: "⚙️",
    scope: "Medium",
    avgSalary: "₹3.5-12 LPA",
    skills: ["CAD/CAM", "Thermodynamics", "Manufacturing", "Robotics", "3D Printing"],
    tools: ["AutoCAD", "SolidWorks", "ANSYS", "CATIA", "MATLAB"],
    careers: ["Design Engineer", "Manufacturing Engineer", "Robotics Engineer", "Automotive Engineer", "R&D Engineer"],
    trends: ["Robotics & Automation", "Additive Manufacturing", "EV Design", "Industry 4.0"],
    difficulty: "Medium",
    futureScope: "Evolving with automation and EV industry. Core mechanical roles being supplemented by robotics.",
    higherStudies: ["M.Tech in Mech", "MS in Robotics", "MBA in Operations", "Product Design PG"],
  },
  {
    code: "CIVIL",
    name: "Civil Engineering",
    icon: "🏗️",
    scope: "Medium",
    avgSalary: "₹3-10 LPA",
    skills: ["Structural Analysis", "Surveying", "Construction Management", "Environmental Engineering"],
    tools: ["AutoCAD", "STAAD Pro", "Revit", "Primavera", "GIS"],
    careers: ["Structural Engineer", "Construction Manager", "Urban Planner", "Environmental Engineer", "Geotechnical Engineer"],
    trends: ["Green Buildings", "Smart Cities", "BIM", "Sustainable Construction"],
    difficulty: "Medium",
    futureScope: "Government infrastructure projects and smart city initiatives driving demand.",
    higherStudies: ["M.Tech in Structural", "MS", "MBA in Construction", "Urban Planning PG"],
  },
];

// Prediction logic
export interface PredictionInput {
  rank: number;
  category: "OC" | "BC" | "SC" | "ST";
  gender: "male" | "female";
  interests: string[];
}

export interface PredictionResult {
  college: College;
  branch: Branch;
  confidence: "High" | "Medium" | "Safe";
  cutoffRange: string;
}

export function predictColleges(input: PredictionInput): PredictionResult[] {
  const results: PredictionResult[] = [];
  const categoryKey = `cutoff${input.category}` as keyof Branch;

  for (const college of colleges) {
    for (const branch of college.branches) {
      const cutoff = branch[categoryKey] as number;
      
      // Filter by interests if provided
      if (input.interests.length > 0) {
        const branchMatchesInterest = input.interests.some(
          (interest) => branch.code === interest || branch.name.toLowerCase().includes(interest.toLowerCase())
        );
        if (!branchMatchesInterest) continue;
      }

      let confidence: "High" | "Medium" | "Safe";
      
      if (input.rank <= cutoff * 0.7) {
        confidence = "High";
      } else if (input.rank <= cutoff * 0.9) {
        confidence = "Medium";
      } else if (input.rank <= cutoff) {
        confidence = "Safe";
      } else {
        continue; // Rank too high (worse) for this cutoff
      }

      const lowerBound = Math.max(1, Math.round(cutoff * 0.5));
      const cutoffRange = `${lowerBound.toLocaleString()} - ${cutoff.toLocaleString()}`;

      results.push({ college, branch, confidence, cutoffRange });
    }
  }

  // Sort: High confidence first, then by tier, then by cutoff
  const tierOrder = { top: 0, mid: 1, lower: 2 };
  const confOrder = { High: 0, Medium: 1, Safe: 2 };

  results.sort((a, b) => {
    if (confOrder[a.confidence] !== confOrder[b.confidence]) {
      return confOrder[a.confidence] - confOrder[b.confidence];
    }
    if (tierOrder[a.college.tier] !== tierOrder[b.college.tier]) {
      return tierOrder[a.college.tier] - tierOrder[b.college.tier];
    }
    return (a.branch[categoryKey] as number) - (b.branch[categoryKey] as number);
  });

  return results;
}
