"use client";

import {
  BriefcaseBusiness,
  Home,
  MessageCircleMore,
  SettingsIcon,
  User,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { Button } from "../ui/button";

const navItems = [
  { name: "Home", path: "/", icon: <Home size={18} /> },
  { name: "Jobs", path: "/dashboard", icon: <BriefcaseBusiness size={18} /> },
  {
    name: "Talents",
    path: "/dashboard/talents",
    icon: <UsersIcon size={18} />,
  },
  {
    name: "Messages",
    path: "/dashboard/messages",
    icon: <MessageCircleMore size={18} />,
  },
  {
    name: "Profile",
    path: "/dashboard/profile",
    icon: <User size={18} />,
  },
];

const ClientSidebar = () => {
  const pathname = usePathname();
  const isActive = (path: string) =>
    pathname === path ? "text-primary font-semibold" : "hover:text-primary";
  return (
    <>
      <h1 className="text-xl font-bold">
        <Link href="/">LevWork</Link>
      </h1>
      <p className="text-muted-foreground mb-3">Client</p>
      <div className="flex flex-col justify-between h-full">
        <nav>
          <ul className="space-y-1">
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
        <div>
          <Button size={"lg"} className="w-full">Post a job</Button>
          <Link
            href="/dashboard/settings"
            className=" flex items-center gap-3 px-3 py-2 mt-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            <SettingsIcon size={18} />
            <span>Settings</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default ClientSidebar;
