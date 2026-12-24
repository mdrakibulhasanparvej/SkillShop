import CourseDetail from "@/components/modules/course/CourseDetail";

export default async function CourseDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <CourseDetail courseId={id} />;
}
