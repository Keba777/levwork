import { Button } from "@/components/ui/button";
import {
  Home,
  Users,
  Briefcase,
  DollarSign,
  FileText,
  Settings,
} from "lucide-react";
import Link from "next/link";

const Sidebar = ({ className }: { className?: string }) => {
  return (
    <aside
      className={`w-64 bg-sidebar border-r border-sidebar-border p-4 flex flex-col justify-between ${className}`}
    >
      <div>
        <h2 className="text-xl font-bold mb-6 text-sidebar-primary">
          <Link href="/admin">LevWork Admin</Link>
        </h2>
        <nav className="space-y-2">
          <Button
            asChild
            variant="ghost"
            className="w-full justify-start bg-sidebar-accent text-sidebar-accent-foreground"
          >
            <Link href="/admin">
              <Home className="mr-2 h-4 w-4" />
              Dashboard
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground"
          >
            <Link href="/admin/users">
              <Users className="mr-2 h-4 w-4" />
              Users
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground"
          >
            <Link href="/admin/jobs">
              <Briefcase className="mr-2 h-4 w-4" />
              Jobs
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground"
          >
            <Link href="/admin/transactions">
              <DollarSign className="mr-2 h-4 w-4" />
              Transactions
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground"
          >
            <Link href="/admin/reports">
              <FileText className="mr-2 h-4 w-4" />
              Reports
            </Link>
          </Button>
        </nav>
      </div>
      <Button
        asChild
        variant="ghost"
        className="w-full justify-start text-sidebar-foreground"
      >
        <Link href="/admin/settings">
          <Settings className="mr-2 h-4 w-4" />
          Settings
        </Link>
      </Button>
    </aside>
  );
};

export default Sidebar;
