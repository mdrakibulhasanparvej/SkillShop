export interface ReviewStudent {
  id: string;
  name: string;
  avatarUrl: string | null;
}

export interface ReviewCourse {
  id: string;
  title: string;
  imageUrl: string | null;
}

export interface Review {
  id: string;
  studentId: string;
  courseId: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
  student?: ReviewStudent;
  course?: ReviewCourse;
}

/** POST /courses/:courseId/reviews and PATCH /reviews/:id */
export interface ReviewPayload {
  rating: number;
  comment: string;
}
