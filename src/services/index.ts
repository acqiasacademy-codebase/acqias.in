import type { Achiever, Course, Faculty, Lead, ServiceResult, Testimonial, Topper } from "@/types";

// Mock API layer. All data is sample data. Replace function bodies in Phase 2; keep signatures.
const courses: Course[] = [
  { id: "foundation", exam: "OPSC OCS Prelims + Mains", title: "OCS Prelims + Mains Foundation", featured: true, feeINR: 85000, duration: "12 months",
    summary: "General Studies, CSAT, essay and Odisha-specific papers taught from the basics.",
    highlights: ["Daily answer writing", "Odisha GS modules", "Mentor review every fortnight", "Interview guidance"],
    batches: [{ id: "f1", startDate: "2027-01-11", mode: "Hybrid", seatsLeft: 18 }] },
  { id: "optional", exam: "OCS Mains optional paper", title: "Optional Subjects", feeINR: 32000, duration: "5 months",
    summary: "Odia literature, public administration, sociology and geography.",
    highlights: ["Previous-year papers", "Topic-wise tests"],
    batches: [{ id: "o1", startDate: "2027-02-01", mode: "Offline", seatsLeft: 25 }] },
  { id: "prelims-tests", exam: "OCS Prelims", title: "Prelims Test Series", feeINR: 6500, duration: "24 tests",
    summary: "Timed GS and CSAT mocks with negative marking and analysis.",
    highlights: ["Full-length mocks", "Sectional analysis"],
    batches: [{ id: "t1", startDate: "2027-01-03", mode: "Online", seatsLeft: 200 }] },
];

const toppers: Topper[] = [1, 2, 3].map((n) => ({
  id: `t${n}`, name: `Sample Topper ${n}`, rank: [4, 11, 27][n - 1]!, year: 2025,
  quote: ["Writing every day changed my Mains score.", "Mocks taught me when to skip a question.", "My mentor kept my plan realistic."][n - 1]!,
  youtubeId: "M7lc1UVf-VE",
}));

export async function getCourses(): Promise<Course[]> { return courses; }
const P = (id: string, w = 600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${Math.round(w * 1.25)}&q=75`;
const faces = ["photo-1534528741775-53994a69daeb", "photo-1500648767791-00dcc994a43e", "photo-1531123897727-8f129e1688ce", "photo-1507842217343-583bb7270b66"].map((i) => P(i));
const names = ["Ananya Das", "Rohit Mishra", "Sneha Patra", "Biswajit Nayak", "Priyanka Sahoo", "Subham Behera", "Lopamudra Dash", "Amit Swain", "Smita Rout", "Debasish Jena"];

export async function getAchievers(): Promise<{ year: number; items: Achiever[] }[]> {
  return [2021, 2022, 2023, 2024].map((year, y) => ({ year, items: names.map((name, i) => ({
    id: `${year}-${i}`, name, exam: `OCS ${year}, Rank ${i * 7 + y + 3}`, photoUrl: faces[(i + y) % faces.length]! })) }));
}
export async function getFaculty(): Promise<Faculty[]> {
  const bio = "Teaches with previous-year papers and weekly answer-writing reviews. Sample profile, replace with real faculty details.";
  return [["Prof. A. Mohanty", "Polity and Governance"], ["Dr. S. Pattnaik", "Odisha History and Culture"], ["R. Kar", "Economy and CSAT"], ["Dr. M. Biswal", "Public Administration"]]
    .map(([name, role], i) => ({ id: `f${i}`, name: name!, role: role!, bio, photoUrl: faces[i]! }));
}
export async function getTestimonials(): Promise<Testimonial[]> {
  // Copy and placeholders come from the design demo. Replace with real students and videos.
  const videoId = "M7lc1UVf-VE"; // placeholder YouTube ID
  const name = "Student name", detail = "Course / batch";
  const video = { studentName: "Student video testimonial", detail: "Add student name and course / batch", text: "", videoId };
  return [
    { id: "s1", studentName: name, detail, text: "The way concepts are explained helped me bring more structure and clarity to my preparation.", photoUrl: faces[0]! },
    { id: "s2", ...video, photoUrl: faces[0]! },
    { id: "s3", studentName: name, detail, text: "Regular guidance and a clear study plan made it easier to stay consistent through the preparation process.", photoUrl: faces[1]! },
    { id: "s4", ...video, photoUrl: faces[1]! },
    { id: "s5", studentName: name, detail, text: "The learning resources gave me another way to revisit topics and make revision feel more manageable.", photoUrl: faces[2]! },
  ];
}

export async function getToppers(): Promise<Topper[]> { return toppers; }

export async function submitLead(lead: Lead): Promise<ServiceResult> {
  await new Promise((r) => setTimeout(r, 900));
  if (lead.phone === "9999999999") return { ok: false, error: "We couldn’t send your request. Please try again." };
  return { ok: true, reference: `DEMO-${Date.now().toString(36).toUpperCase()}` };
}
