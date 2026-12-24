import InstructorCourses from "@/components/modules/course/InstructorCourses";
import InstructorEnrollments from "@/components/modules/enrollment/InstructorEnrollments";

export default function InstructorDashboardPage() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <InstructorCourses />
      <InstructorEnrollments />
    </section>
  );
}
