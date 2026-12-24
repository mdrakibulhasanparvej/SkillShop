import DashboardWelcome from "@/components/modules/dashboard/DashboardWelcome";

export default function AdminDashboardPage() {
  return (
    <DashboardWelcome
      title="Admin dashboard"
      description="Oversee users, workshops, payments and platform stats."
      upcoming={[
        "Platform stats and chart",
        "User management (change role, block / unblock)",
        "All payments",
      ]}
    />
  );
}
