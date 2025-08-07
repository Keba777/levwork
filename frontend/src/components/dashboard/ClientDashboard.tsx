"use client";

import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import Sidebar from "./ClientSidebar";
import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ActiveJobs from "./ActiveJobs";
import { Button } from "../ui/button";
import CompletedJobs from "./CompletedJobs";
import ViewApplicants from "./ViewApplicants";

const navItems = [
  { name: "Active Jobs", component: "ActiveJobs" },
  { name: "Completed Jobs", component: "CompletedJobs" },
  { name: "View Applicants", component: "ViewApplicants" },
];

const ClientDashboard = () => {
  const [activeTab, setActiveTab] = useState(navItems[0].component);

  return (
    <div className="py-8">
      {/* Mobile top bar with menu icon and logo */}
      <div className="flex justify-between items-center mb-6 md:hidden px-4">
        <Sheet>
          <SheetTrigger asChild>
            <button>
              <Menu size={24} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[250px] sm:w-[300px]">
            <Sidebar />
          </SheetContent>
        </Sheet>
        <h1 className="text-xl font-bold">
          <Link href="/">LevWork</Link>
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-4">
        <div className="md:col-span-1 hidden md:block">
          <Sidebar />
        </div>
        <div className="col-span-1 md:col-span-3">
          <div className="px-2 sm:px-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 lg:mb-8">
              Jobs
            </h2>
            <div className="overflow-x-auto">
              <div className="flex flex-wrap gap-2 sm:gap-4 mb-6 sm:mb-8 pb-4 border-b">
                {navItems.map((item) => (
                  <Button
                    variant="link"
                    size="sm"
                    key={item.component}
                    onClick={() => setActiveTab(item.component)}
                    className={`text-sm sm:text-base transition-colors ${
                      activeTab === item.component
                        ? "border-b-2 sm:border-b-4 text-primary"
                        : "text-foreground"
                    }`}
                  >
                    {item.name}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {activeTab === "ActiveJobs" && <ActiveJobs />}
              {activeTab === "CompletedJobs" && <CompletedJobs />}
              {activeTab === "ViewApplicants" && <ViewApplicants />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
