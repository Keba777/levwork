import { Briefcase, CheckCircle, List, User2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Job Feed", path: "/dashboard", icon: <List size={18} /> },
  {
    name: "Applied Jobs",
    path: "/dashboard/jobs/applied",
    icon: <Briefcase size={18} />,
  },
  {
    name: "Accepted Jobs",
    path: "/dashboard/jobs/accepted",
    icon: <CheckCircle size={18} />,
  },
  {
    name: "Edit Profile",
    path: "/dashboard/profile",
    icon: <User2 size={18} />,
  },
];

const Sidebar = () => {
  const pathname = usePathname();
  const isActive = (path: string) =>
    pathname === path ? "text-primary font-semibold" : "hover:text-primary";
  return (
    <>
      <h1 className="text-xl font-bold">
        <Link href="/">LevWork</Link>
      </h1>
      <p className="text-muted-foreground mb-3">Freelancer</p>
      <nav>
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.path}
                className={`${isActive(
                  item.path
                )} flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;