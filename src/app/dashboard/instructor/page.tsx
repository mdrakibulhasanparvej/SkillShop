import DashboardWelcome from "@/components/modules/dashboard/DashboardWelcome";

export default function InstructorDashboardPage() {
  return (
    <DashboardWelcome
      title="Instructor dashboard"
      description="Create workshops, manage seats and see who enrolled."
      upcoming={[
        "Your stats (courses, seats taken, revenue)",
        "Course create / edit / delete",
        "Enrolled students with approve, cancel and complete actions",
      ]}
    />
  );
}
