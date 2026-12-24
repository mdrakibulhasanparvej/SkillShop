import DashboardWelcome from "@/components/modules/dashboard/DashboardWelcome";

export default function StudentDashboardPage() {
  return (
    <DashboardWelcome
      title="Student dashboard"
      description="Find workshops, book a seat and keep track of your learning."
      upcoming={[
        "Your stats (enrollments, approved courses, reviews)",
        "Enrollments with payment status",
        "Your reviews",
      ]}
    />
  );
}
