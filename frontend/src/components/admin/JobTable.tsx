"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const JobTable = () => {
  const jobs = [
    { title: "Web Design Project", client: "Sophia Clark", freelancer: "Ethan Harper", status: "Completed" },
    { title: "Mobile App Development", client: "Liam Turner", freelancer: "Olivia Bennett", status: "In Progress" },
    { title: "Content Writing", client: "Isabella Reed", freelancer: "Caleb Foster", status: "Completed" },
    { title: "Graphic Design", client: "Jackson Hayes", freelancer: "Ava Mitchell", status: "Cancelled" },
    { title: "SEO Optimization", client: "Mia Cooper", freelancer: "Noah Carter", status: "In Progress" },
  ];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Job Title</TableHead>
          <TableHead>Client</TableHead>
          <TableHead>Freelancer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {jobs.map((job, index) => (
          <TableRow key={index}>
            <TableCell>{job.title}</TableCell>
            <TableCell>{job.client}</TableCell>
            <TableCell>{job.freelancer}</TableCell>
            <TableCell>
              <Badge
                variant={
                  job.status === "Completed"
                    ? "default"
                    : job.status === "In Progress"
                    ? "secondary"
                    : "destructive"
                }
              >
                {job.status}
              </Badge>
            </TableCell>
            <TableCell>
              <Button variant="ghost" size="sm">View</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default JobTable;
