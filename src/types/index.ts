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
  photoUrl?: string;
}


export interface FacultyProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
}


export interface Testimonial {
  id: string;
  kind: "quote" | "video";
  studentName: string;
  detail: string;
  /** Approved written feedback. Keep empty until a real quote is supplied. */
  text?: string;
  /** MP4 URL, either a local /public path or an approved media-CDN URL. */
  videoUrl?: string;
  /** Optional poster image URL for a video testimonial. */
  videoPoster?: string;
  /** Optional YouTube video ID for hosted testimonials. */
  videoId?: string;
  /** Optional approved student portrait image URL. */
  photoUrl?: string;
}
