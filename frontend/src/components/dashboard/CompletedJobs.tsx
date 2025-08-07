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

const completedJobs = [
  {
    title: "Product Designer",
    applicants: 20,
    status: "Completed",
    postedDate: "2025-06-15",
  },
  {
    title: "Mobile App Developer",
    applicants: 18,
    status: "Completed",
    postedDate: "2025-06-20",
  },
  {
    title: "Data Analyst",
    applicants: 25,
    status: "Completed",
    postedDate: "2025-07-01",
  },
];

const CompletedJobs = () => {
  return (
    <div className="w-full border rounded-md shadow-md overflow-x-auto">
      <Table className="min-w-[640px] w-full">
        <TableHeader className="font-semibold">
          <TableRow className="bg-gray-100">
            <TableHead className="px-4 py-3">Job Title</TableHead>
            <TableHead className="px-4 py-3">Applicants</TableHead>
            <TableHead className="px-4 py-3">Status</TableHead>
            <TableHead className="px-4 py-3">Completed Date</TableHead>
            <TableHead className="px-4 py-3 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {completedJobs.map((job, index) => (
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
                    "bg-[var(--secondary)] text-[var(--secondary-foreground)]"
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
                      onClick={() => console.log(`View job: ${job.title}`)}
                    >
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => console.log(`Archive job: ${job.title}`)}
                    >
                      Archive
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


export default CompletedJobs;
