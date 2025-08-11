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

const FreelancerTable = () => {
  const freelancers = [
    { name: "Ethan Harper", email: "ethan.harper@email.com", status: "Active" },
    { name: "Olivia Bennett", email: "olivia.bennett@email.com", status: "Active" },
    { name: "Caleb Foster", email: "caleb.foster@email.com", status: "Active" },
    { name: "Ava Mitchell", email: "ava.mitchell@email.com", status: "Banned" },
    { name: "Noah Carter", email: "noah.carter@email.com", status: "Active" },
  ];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {freelancers.map((user, index) => (
          <TableRow key={index}>
            <TableCell>{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>
              <Badge variant={user.status === "Active" ? "default" : "destructive"}>
                {user.status}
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

export default FreelancerTable;
