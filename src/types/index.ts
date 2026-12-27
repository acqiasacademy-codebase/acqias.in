export interface Course {
  id: string;
  title: string;
  exam: string;
  summary: string;
  duration: string;
  highlights: string[];
  featured?: boolean;
}


export interface StudentProfile {
  id: string;
  name: string;
  exam: string;
  /** Optional approved portrait path from /public. */
  photoUrl?: string;
}

export interface FacultyProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Optional approved portrait path from /public. */
  photoUrl?: string;
}


export interface Testimonial {
  id: string;
  kind: "quote" | "video";
  studentName: string;
  detail: string;
  /** Approved written feedback. Keep empty until a real quote is supplied. */
  text?: string;
  /** Local video path from /public, e.g. /media/testimonials/student-02.mp4. */
  videoUrl?: string;
  /** Optional poster/thumbnail path from /public for a video testimonial. */
  videoPoster?: string;
  /** Optional YouTube video ID for hosted testimonials. */
  videoId?: string;
  /** Optional approved local portrait path from /public. */
  photoUrl?: string;
}
