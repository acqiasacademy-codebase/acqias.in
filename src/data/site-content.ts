import type { Course, FacultyProfile, StudentProfile, Testimonial } from "@/types";

/** Course information aligned with the ACQ IAS brochure supplied for this project. */
export const courses: Course[] = [
  {
    id: "ocs-fundamental",
    exam: "Odisha Civil Services (OCS)",
    title: "OCS Fundamental Course",
    featured: true,
    duration: "1 year · 1,200 hours",
    summary:
      "Integrated preparation for OCS Prelims and Mains, including compulsory papers and optional subject coverage.",
    highlights: [
      "Odia, English, Essay and General Studies",
      "Optional subject coverage",
      "Morning and evening batches",
      "Offline, online and hybrid modes",
    ],
  },
  {
    id: "ocs-mentorship",
    exam: "OCS preparation",
    title: "Answer Writing Mentorship",
    duration: "Programme-based",
    summary:
      "Mentorship, answer-writing practice and discussion to support OCS preparation.",
    highlights: [
      "Guided answer writing",
      "Regular mentorship and discussion",
      "Interview grooming after Mains",
    ],
  },
  {
    id: "crash",
    exam: "OCS preparation",
    title: "OCS Crash Courses",
    duration: "Batch-wise",
    summary:
      "Focused crash courses for specific stages and papers of the OCS examination.",
    highlights: ["Prelims", "Mains General Studies", "Mains Optional"],
  },
  {
    id: "test-series",
    exam: "OCS preparation",
    title: "Test & Discussion Batches",
    duration: "Batch-wise",
    summary:
      "Prelims and Prelims-cum-Mains test programmes with discussion.",
    highlights: [
      "OCS Prelims Test & Discussion",
      "Prelims-cum-Mains Test & Discussion",
      "Essay writing batch · one month",
    ],
  },
  {
    id: "foundation",
    exam: "OCS foundation",
    title: "Pre-Foundation & Foundation",
    duration: "6 months / 2 years",
    summary:
      "Build subject fundamentals for the OCS examination alongside undergraduate studies.",
    highlights: [
      "NCERT-based pre-foundation · 6 months",
      "Two-year General Studies foundation",
      "Weekend classes in online and offline modes",
    ],
  },
];

export const students: StudentProfile[] = [
  {
    id: "student-001",
    name: "Tulasi Meher",
    exam: "OCS 2021 / Rank 46",
    photoUrl: "https://media.acqias.in/student-images/student-001.png",
  },
  {
    id: "student-002",
    name: "Debasish Jena",
    exam: "OCS 2021 / Rank 195",
    photoUrl: "https://media.acqias.in/student-images/student-002.png",
  },
  {
    id: "student-003",
    name: "Siddharth K. Behera",
    exam: "OCS 2021 / Rank 140",
    photoUrl: "https://media.acqias.in/student-images/student-003.png",
  },
  {
    id: "student-004",
    name: "Subhashree Jena",
    exam: "OCS 2021 / Rank 113",
    photoUrl: "https://media.acqias.in/student-images/student-004.png",
  },
  {
    id: "student-005",
    name: "Ashajyoti Sahu",
    exam: "OCS 2021 / Rank 62",
    photoUrl: "https://media.acqias.in/student-images/student-005.png",
  },
  {
    id: "student-006",
    name: "Shipra P. Bal",
    exam: "OCS 2022 / Rank 54",
    photoUrl: "https://media.acqias.in/student-images/student-006.png",
  },
  {
    id: "student-007",
    name: "Pratima Nayak",
    exam: "OCS 2022 / Rank 17",
    photoUrl: "https://media.acqias.in/student-images/student-007.png",
  },
  {
    id: "student-008",
    name: "Prachi Pratyusita",
    exam: "OCS 2022 / Rank 147",
    photoUrl: "https://media.acqias.in/student-images/student-008.png",
  },
  {
    id: "student-009",
    name: "Chiranjibee Sahu",
    exam: "OCS 2022 / Rank 49",
    photoUrl: "https://media.acqias.in/student-images/student-009.png",
  },
  {
    id: "student-010",
    name: "Banditap Riyadarshinee",
    exam: "OCS 2022 / Rank 127",
    photoUrl: "https://media.acqias.in/student-images/student-010.png",
  },
  {
    id: "student-011",
    name: "Priyanshu Panda",
    exam: "OCS 2023 / Rank 84",
    photoUrl: "https://media.acqias.in/student-images/student-011.png",
  },
  {
    id: "student-012",
    name: "Monalisha Rout",
    exam: "OCS 2023 / Rank 72",
    photoUrl: "https://media.acqias.in/student-images/student-012.png",
  },
  {
    id: "student-013",
    name: "Chinmay K. Panda",
    exam: "OCS 2023 / Rank 161",
    photoUrl: "https://media.acqias.in/student-images/student-013.png",
  },
  {
    id: "student-014",
    name: "Balaram Sahu",
    exam: "OCS 2023 / Rank 140",
    photoUrl: "https://media.acqias.in/student-images/student-014.png",
  },
  {
    id: "student-015",
    name: "Aseema Anwesa",
    exam: "OCS 2023 / Rank 18",
    photoUrl: "https://media.acqias.in/student-images/student-015.png",
  },
  {
    id: "student-016",
    name: "Aditya Singhdeo",
    exam: "OCS 2024 / Rank 53",
    photoUrl: "https://media.acqias.in/student-images/student-016.png",
  },
  {
    id: "student-017",
    name: "SR Rutik",
    exam: "OCS 2024 / Rank 35",
    photoUrl: "https://media.acqias.in/student-images/student-017.png",
  },
  {
    id: "student-018",
    name: "Om Prakash Sahoo",
    exam: "OCS 2024 / Rank 14",
    photoUrl: "https://media.acqias.in/student-images/student-018.png",
  },
  {
    id: "student-019",
    name: "Prangya R. Sahoo",
    exam: "OCS 2024 / Rank 60",
    photoUrl: "https://media.acqias.in/student-images/student-019.jpg",
  },
  {
    id: "student-020",
    name: "Dr. Anil Kumar",
    exam: "OCS 2024 / Rank 11",
    photoUrl: "https://media.acqias.in/student-images/student-020.jpg",
  },
];

export const faculty: FacultyProfile[] = [
  {
    id: "faculty-01",
    name: "Pramod Padhi",
    role: "Political Science (PSIR) & Public Administration",
    bio: "With over 30 years of teaching experience, he specializes in Political Science and International Relations (PSIR), Public Administration, Indian Economy, International Relations, Current Affairs, Internal Security, and Interview Guidance. Throughout his career, he has mentored nearly 4,000 civil services aspirants, helping numerous candidates secure top positions in both central and state governments.",
    photoUrl: "https://media.acqias.in/faculty-images/faculty-01.jpeg",
  },
  {
    id: "faculty-02",
    name: "S K Rout",
    role: "Political Science (PSIR), Public Administration, Indian Polity & Ethics",
    bio: "Bringing 20 years of teaching experience, he specializes in Political Science and International Relations (PSIR), Public Administration, Indian Polity, Governance, Social Justice, Ethics, and General English. A prolific author of several books for competitive examinations, he has mentored over 2,000 civil services aspirants and guided many toward successful careers across various levels of government.",
    photoUrl: "https://media.acqias.in/faculty-images/faculty-02.png",
  },
  {
    id: "faculty-03",
    name: "S S Hazra",
    role: "Geography, Geography Optional, Environment & Ecology",
    bio: "With 10+ years of teaching experience, [Faculty Name] specializes in Geography, Geography Optional, and Environment & Ecology. Throughout their career, they have mentored over 500 civil services aspirants, helping many build strong conceptual foundations and excel in competitive examinations.",
    photoUrl: "https://media.acqias.in/faculty-images/faculty-03.png",
  },
  {
    id: "faculty-04",
    name: "Dr G Naga Sridhar",
    role: "History, Culture & Economy",
    bio: "Has 27 years of experience and holds a Ph.D. in Economic History from the Central University of Hyderabad. A former professor at the Central Universities of Hyderabad and Karnataka, he is a university gold medallist and author of two history books and over 5,000 articles.",
    photoUrl: "https://media.acqias.in/faculty-images/faculty-04.jpeg",
  },
  {
    id: "faculty-05",
    name: "Ankit Kumar",
    role: "Geography, Geography Optional, Ethics, Governance, Economics & Essay Writing",
    bio: "Brings over 15 years of experience. Founder of Aspire IAS and founding member of ACQ IAS PRO, he has authored seven UPSC books, mentored over 50,000 students and contributed to more than 480 UPSC results, including IAS, IFS and IPS selections.",
    photoUrl: "https://media.acqias.in/faculty-images/faculty-05.jpeg",
  },
  {
    id: "faculty-06",
    name: "Y. Janardhan Reddy",
    role: "Science & Technology, Social Issues & Sociology",
    bio: "With 11 years of experience, has taught Science and Technology and Social Issues at Telangana study circles and institutions including R.C. Reddy IAS Study Circle, Amigos IAS and Analog IAS. Holds an M.Tech from NIT Calicut and a B.Tech from JNTU.",
    photoUrl: "https://media.acqias.in/faculty-images/faculty-06.jpeg",
  },
  {
    id: "faculty-07",
    name: "Manoj Kumar",
    role: "CSAT, Mathematics & Reasoning",
    bio: "Has 10 years of experience, with expertise in CSAT, Mathematics and Reasoning.",
    photoUrl: "https://media.acqias.in/faculty-images/faculty-08.png",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "story-01",
    kind: "quote",
    studentName: "Chiranjibee Sahu",
    detail: "OCS 2022 · Rank 49",
    text: "ACQ IAS provided excellent academic guidance and support, helping me secure Rank 49 in OCS 2022 and AIR 51 in GATE.",
  },
  {
    id: "story-02",
    kind: "video",
    studentName: "Kiran Kumar",
    detail: "OCS · 2022 Batch",
    videoUrl: "https://media.acqias.in/testimonials/student-02.mp4",
  },
  {
    id: "story-03",
    kind: "quote",
    studentName: "Shipra Priyadarshini Bal",
    detail: "OCS 2022 · Rank 54",
    text: "The guidance and support from ACQ IAS helped me secure Rank 12 in WEO and Rank 54 in OCS 2022.",
  },
  {
    id: "story-04",
    kind: "video",
    studentName: "Arman Lakra",
    detail: "OCS · 2022 Batch",
    videoUrl: "https://media.acqias.in/testimonials/student-04.mp4",
  },
  {
    id: "story-05",
    kind: "quote",
    studentName: "Pratima Nayak",
    detail: "OCS 2022 · Rank 17",
    text: "The ACQ IAS Academy and expert guidance helped me secure Rank 17 in OCS 2022.",
  },
  {
    id: "story-06",
    kind: "quote",
    studentName: "Debasish Swain",
    detail: "OCS 2022 · Rank 228",
    text: "ACQ IAS teachers, study materials and support helped me secure Rank 228 in my first OCS attempt.",
  },
  {
    id: "story-07",
    kind: "quote",
    studentName: "Prachi Pratyusita Rout",
    detail: "OCS 2022 · Rank 147",
    text: "ACQ IAS interview guidance helped me secure Rank 147 in OCS 2022 and appear for UPSC Mains 2023.",
  },
  {
    id: "story-08",
    kind: "video",
    studentName: "Biswajit Marandi",
    detail: "OCS · 2022 Batch",
    videoUrl: "https://media.acqias.in/testimonials/student-08.mp4",
  },
];




export const faqs: [question: string, answer: string][] = [
  [
    "Which OCS programmes does ACQ IAS offer?",
    "The academy offers an OCS Fundamental Course, answer-writing mentorship, crash courses for Prelims and Mains, test and discussion batches, essay writing, interview grooming, and pre-foundation and foundation programmes for undergraduates.",
  ],
  [
    "Are OCS classes available online and offline?",
    "Yes. The academy offers classes in offline, online and hybrid modes.",
  ],
  [
    "How long is the OCS Fundamental Course?",
    "The integrated fundamental programme runs for one year, with approximately 1,000–1,200 hours of classes for Prelims and Mains, including optional subject coverage.",
  ],
  [
    "What support is included in the OCS Fundamental Course?",
    "The programme covers Prelims and Mains, including Odia, English, Essay, General Studies and optional subjects. It also includes mentorship, tests and answer-writing practice.",
  ],
  [
    "What facilities are available at the academy?",
    "The academy lists smart classrooms, a central air-conditioned classroom and reading room, a library with updated resources, counselling, mentorship and hostel facilities for outstation students.",
  ],
  [
    "Are there programmes for undergraduate students?",
    "Yes. ACQ IAS lists a six-month NCERT-based pre-foundation course and a two-year General Studies foundation course for undergraduates.",
  ],
  [
    "Does ACQ IAS provide scholarships?",
    "The academy brochure mentions a scholarship programme for meritorious students. Contact the academy for current eligibility and availability.",
  ],
];
