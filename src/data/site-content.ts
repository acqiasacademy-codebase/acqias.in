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

/** Replace placeholder entries with verified student results and approved portraits. */
export const students: StudentProfile[] = Array.from({ length: 18 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    id: `student-${number}`,
    name: `Student ${number}`,
    exam: "Add verified OCS result details",
  };
});

/** Replace these entries with verified faculty biographies and approved portraits. */
export const faculty: FacultyProfile[] = [
  {
    id: "faculty-01",
    name: "Faculty name 01",
    role: "Subject / expertise",
    bio: "Add a concise, verified faculty profile before launch.",
  },
  {
    id: "faculty-02",
    name: "Faculty name 02",
    role: "Subject / expertise",
    bio: "Add a concise, verified faculty profile before launch.",
  },
  {
    id: "faculty-03",
    name: "Faculty name 03",
    role: "Subject / expertise",
    bio: "Add a concise, verified faculty profile before launch.",
  },
  {
    id: "faculty-04",
    name: "Faculty name 04",
    role: "Subject / expertise",
    bio: "Add a concise, verified faculty profile before launch.",
  },
];

/** Add only approved quotes, names and video IDs before publishing testimonials. */
export const testimonials: Testimonial[] = [
  {
    id: "story-01",
    kind: "quote",
    studentName: "Student name 01",
    detail: "OCS course / batch",
    text: "Add the student's approved feedback here.",
  },
  {
    id: "story-02",
    kind: "video",
    studentName: "Student name 02",
    detail: "OCS course / batch",
    videoUrl: "/media/testimonials/student-02.mp4",
  },
  {
    id: "story-03",
    kind: "quote",
    studentName: "Student name 03",
    detail: "OCS course / batch",
    text: "Add the student's approved feedback here.",
  },
  {
    id: "story-04",
    kind: "video",
    studentName: "Student name 04",
    detail: "OCS course / batch",
    videoUrl: "/media/testimonials/student-04.mp4",
  },
  {
    id: "story-05",
    kind: "quote",
    studentName: "Student name 05",
    detail: "OCS course / batch",
    text: "Add the student's approved feedback here.",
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
