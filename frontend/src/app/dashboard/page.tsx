import ClientDashboard from "@/components/dashboard/ClientDashboard";
import FreelancerDashboard from "@/components/dashboard/FreelancerDashboard";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = {
    role: "freelancer",
  };

  if (!user) {
    redirect("/login");
  }

  // Render based on role
  switch (user.role) {
    case "client":
      return <ClientDashboard />;
    case "freelancer":
      return <FreelancerDashboard />;
    default:
      return <div>Unauthorized</div>;
  }
}
