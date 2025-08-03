export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  availability: string;
  bio: string; // ✅ Required field
}