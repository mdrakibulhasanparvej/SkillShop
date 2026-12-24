/** Fixed SkillShop categories — must match the backend course schema. */
export const COURSE_CATEGORIES = [
  "Web Development",
  "Design",
  "Data Science",
  "Marketing",
  "Business",
] as const;

export type CourseCategory = (typeof COURSE_CATEGORIES)[number];

export const COURSE_SORTS = [
  "newest",
  "price_asc",
  "price_desc",
  "start_date",
] as const;

export type CourseSort = (typeof COURSE_SORTS)[number];

export interface CourseInstructor {
  id: string;
  name: string;
  avatarUrl: string | null;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  /** Prisma Decimal serializes to a string in JSON */
  price: string | number;
  capacity: number;
  seatsTaken: number;
  startDate: string;
  imageUrl: string | null;
  instructorId: string;
  createdAt: string;
  updatedAt: string;
  instructor: CourseInstructor;
}

/** Server-side query for GET /courses. */
export interface CourseListQuery {
  search?: string;
  category?: CourseCategory;
  sort?: CourseSort;
  page?: number;
  limit?: number;
}

/** Body of POST /courses and PATCH /courses/:id (sent as multipart form data). */
export interface CourseFormPayload {
  title: string;
  description: string;
  category: CourseCategory;
  price: number;
  capacity: number;
  startDate: string;
  image?: File | null;
}
