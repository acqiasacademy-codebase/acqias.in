import type { Course, FacultyProfile, StudentProfile, Testimonial } from "@/types";

/** OCS programme information is based on the ACQ IAS brochure supplied for this project. */
const courses: Course[] = [
  {
    id: "ocs-fundamental",
    exam: "Odisha Civil Services (OCS)",
    title: "OCS Fundamental Course",
    featured: true,
    duration: "1 year · 1,000 – 1,200 hours",
    summary: "Integrated preparation for OCS Prelims and Mains, including compulsory papers and optional subject coverage.",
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
    summary: "Mentorship, answer-writing practice and discussion to support OCS preparation.",
    highlights: ["Guided answer writing", "Regular mentorship and discussion", "Interview grooming after Mains"],
  },
  {
    id: "crash",
    exam: "OCS preparation",
    title: "OCS Crash Courses",
    duration: "Batch-wise",
    summary: "Focused crash courses for specific stages and papers of the OCS examination.",
    highlights: ["Prelims", "Mains General Studies", "Mains Optional"],
  },
  {
    id: "test-series",
    exam: "OCS preparation",
    title: "Test & Discussion Batches",
    duration: "Batch-wise",
    summary: "Prelims and Prelims-cum-Mains test programmes with discussion.",
    highlights: ["OCS Prelims Test & Discussion", "Prelims-cum-Mains Test & Discussion", "Essay writing batch · one month"],
  },
  {
    id: "foundation",
    exam: "OCS foundation",
    title: "Pre-Foundation & Foundation",
    duration: "6 months / 2 years",
    summary: "Build subject fundamentals for the OCS examination alongside undergraduate studies.",
    highlights: ["NCERT-based pre-foundation · 6 months", "Two-year General Studies foundation", "Weekend classes in online and offline modes"],
  },
];

export async function getCourses(): Promise<Course[]> {
  return courses;
}

/** Editable people placeholders. Replace these entries with verified OCS
 * student results and faculty profiles before publishing the live website. */
const students: StudentProfile[] = Array.from({ length: 16 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    id: `student-${number}`,
    name: `Student ${number}`,
    exam: "Add verified OCS result details",
  };
});

const faculty: FacultyProfile[] = [
  { id: "faculty-01", name: "Faculty name 01", role: "Subject / expertise", bio: "Add a concise, verified faculty profile before launch." },
  { id: "faculty-02", name: "Faculty name 02", role: "Subject / expertise", bio: "Add a concise, verified faculty profile before launch." },
  { id: "faculty-03", name: "Faculty name 03", role: "Subject / expertise", bio: "Add a concise, verified faculty profile before launch." },
  { id: "faculty-04", name: "Faculty name 04", role: "Subject / expertise", bio: "Add a concise, verified faculty profile before launch." },
];

export async function getStudents(): Promise<StudentProfile[]> {
  return students;
}

export async function getFaculty(): Promise<FacultyProfile[]> {
  return faculty;
}


/**
 * Editable testimonial placeholders. Replace all names, quotes, and video IDs
 * with approved student content before production. Empty video IDs prevent
 * demo or unrelated videos from being presented as ACQ IAS testimonials.
 */
const testimonials: Testimonial[] = [
  { id: "story-01", kind: "quote", studentName: "Student name 01", detail: "OCS course / batch", text: "Add the student's approved feedback here." },
  { id: "story-02", kind: "video", studentName: "Student name 02", detail: "OCS course / batch" },
  { id: "story-03", kind: "quote", studentName: "Student name 03", detail: "OCS course / batch", text: "Add the student's approved feedback here." },
  { id: "story-04", kind: "video", studentName: "Student name 04", detail: "OCS course / batch" },
  { id: "story-05", kind: "quote", studentName: "Student name 05", detail: "OCS course / batch", text: "Add the student's approved feedback here." },
];

export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials;
}
