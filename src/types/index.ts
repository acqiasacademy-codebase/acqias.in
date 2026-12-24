export interface Batch { id: string; startDate: string; mode: "Offline" | "Online" | "Hybrid"; seatsLeft: number }
export interface Course { id: string; title: string; exam: string; summary: string; feeINR: number; duration: string; highlights: string[]; batches: Batch[]; featured?: boolean }
export interface Faculty { id: string; name: string; role: string; bio: string; photoUrl: string }
export interface Achiever { id: string; name: string; exam: string; photoUrl: string }
export interface Topper { id: string; name: string; rank: number; year: number; quote: string; youtubeId: string }
export interface Testimonial { id: string; studentName: string; detail: string; text: string; photoUrl: string; videoId?: string }
export interface CurrentAffair { id: string; title: string; publishedAt: string; summary: string }
export interface Lead { name: string; phone: string; course: string }
export type ServiceResult = { ok: true; reference: string } | { ok: false; error: string };
