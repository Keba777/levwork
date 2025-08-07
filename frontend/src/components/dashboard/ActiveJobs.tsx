"use client";

import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MoreHorizontal } from "lucide-react";

const jobs = [
  {
    title: "Senior Software Engineer",
    applicants: 34,
    status: "Active",
    postedDate: "2025-08-01",
  },
  {
    title: "Frontend Developer",
    applicants: 12,
    status: "Active",
    postedDate: "2025-08-02",
  },
  {
    title: "DevOps Engineer",
    applicants: 19,
    status: "Inactive",
    postedDate: "2025-07-30",
  },
  {
    title: "Backend Developer",
    applicants: 28,
    status: "Active",
    postedDate: "2025-08-03",
  },
];

const ActiveJobs = () => {
  return (
    <div className="w-full border rounded-md shadow-md overflow-x-auto">
      <Table className="min-w-[640px] w-full">
        <TableHeader className="font-semibold">
          <TableRow className="bg-gray-100">
            <TableHead className="px-4 py-3">Job Title</TableHead>
            <TableHead className="px-4 py-3">Applicants</TableHead>
            <TableHead className="px-4 py-3">Status</TableHead>
            <TableHead className="px-4 py-3">Posted Date</TableHead>
            <TableHead className="px-4 py-3 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job, index) => (
            <TableRow key={index}>
              <TableCell className="px-4 py-4">{job.title}</TableCell>
              <TableCell className="px-4 py-4 text-primary">
                {job.applicants}
              </TableCell>
              <TableCell className="px-4 py-4">
                <Badge
                  variant="outline"
                  className={cn(
                    "rounded-lg px-6 py-1 text-sm font-medium",
                    job.status === "Active"
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "bg-[var(--muted)] text-[var(--muted-foreground)]"
                  )}
                >
                  {job.status}
                </Badge>
              </TableCell>
              <TableCell className="px-4 py-4 text-primary">
                {job.postedDate}
              </TableCell>
              <TableCell className="px-4 py-4 text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      className="text-gray-700"
                      onClick={() => console.log(`Edit job: ${job.title}`)}
                    >
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => console.log(`Delete job: ${job.title}`)}
                    >
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ActiveJobs;
