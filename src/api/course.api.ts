import apiClient from "@/lib/ofetch";
import type {
  ApiResponse,
  Course,
  CourseFormPayload,
  CourseListQuery,
} from "@/types";

const prefix = "/courses";

/** GET /courses — public catalog with server-side search/filter/sort/pagination. */
export const getCourses = (query: CourseListQuery = {}) => {
  const params = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== undefined && value !== "",
    ),
  );

  return apiClient<ApiResponse<Course[]>>(prefix, { query: params });
};

/** GET /courses/:id — public course details. */
export const getCourse = (id: string) => {
  return apiClient<ApiResponse<Course>>(`${prefix}/${id}`);
};

/** GET /courses/instructor/mine — the signed-in instructor's own courses. */
export const getMyCourses = () => {
  return apiClient<ApiResponse<Course[]>>(`${prefix}/instructor/mine`);
};

const toFormData = (payload: CourseFormPayload) => {
  const formData = new FormData();
  formData.append("title", payload.title);
  formData.append("description", payload.description);
  formData.append("category", payload.category);
  formData.append("price", String(payload.price));
  formData.append("capacity", String(payload.capacity));
  formData.append("startDate", payload.startDate);

  if (payload.image) {
    formData.append("image", payload.image);
  }

  return formData;
};

/** POST /courses — instructor only. */
export const createCourse = (payload: CourseFormPayload) => {
  return apiClient<ApiResponse<Course>>(prefix, {
    method: "POST",
    body: toFormData(payload),
  });
};

/** PATCH /courses/:id — owner instructor only. */
export const updateCourse = (id: string, payload: CourseFormPayload) => {
  return apiClient<ApiResponse<Course>>(`${prefix}/${id}`, {
    method: "PATCH",
    body: toFormData(payload),
  });
};

/** DELETE /courses/:id — owner instructor only; refused when enrollments exist. */
export const deleteCourse = (id: string) => {
  return apiClient<ApiResponse<{ id: string; title: string }>>(
    `${prefix}/${id}`,
    { method: "DELETE" },
  );
};
