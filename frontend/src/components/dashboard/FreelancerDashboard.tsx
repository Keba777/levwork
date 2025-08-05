"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import jobData from "@/data/jobs.json";
import JobFeedCard from "./JobFeedCard";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import Sidebar from "./FreelancerSidebar";

const FreelancerDashboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 7;
  const totalJobs = jobData.length;
  const totalPages = Math.ceil(totalJobs / jobsPerPage);

  const startIndex = (currentPage - 1) * jobsPerPage;
  const endIndex = startIndex + jobsPerPage;
  const currentJobs = jobData.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
      {/* Grid layout for sidebar and content */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-4">
        {/* Sidebar for medium and larger screens */}
        <div className="md:col-span-1 hidden md:block">
          <Sidebar />
        </div>
        {/* Main content */}
        <div className="col-span-1 md:col-span-3">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 lg:mb-8">
            Job Feed
          </h2>
          {currentJobs.length > 0 ? (
            <>
              {currentJobs.map((job) => (
                <div key={job.id} className="mt-6">
                  <JobFeedCard job={job} />
                </div>
              ))}
              <div className="mt-8 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationPrevious
                      onClick={() =>
                        currentPage > 1 && handlePageChange(currentPage - 1)
                      }
                      className={
                        currentPage === 1
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => handlePageChange(page)}
                            isActive={currentPage === page}
                            className={
                              currentPage === page
                                ? "bg-primary text-primary-foreground"
                                : ""
                            }
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      )
                    )}
                    <PaginationNext
                      onClick={() =>
                        currentPage < totalPages &&
                        handlePageChange(currentPage + 1)
                      }
                      className={
                        currentPage === totalPages
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationContent>
                </Pagination>
              </div>
            </>
          ) : (
            <p className="text-gray-600">No jobs available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FreelancerDashboard;
