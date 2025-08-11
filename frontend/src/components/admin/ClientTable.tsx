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

const ClientTable = () => {
  const clients = [
    { name: "Sophia Clark", email: "sophia.clark@email.com", status: "Active" },
    { name: "Liam Turner", email: "liam.turner@email.com", status: "Active" },
    { name: "Isabella Reed", email: "isabella.reed@email.com", status: "Active" },
    { name: "Jackson Hayes", email: "jackson.hayes@email.com", status: "Banned" },
    { name: "Mia Cooper", email: "mia.cooper@email.com", status: "Active" },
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
        {clients.map((user, index) => (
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

export default ClientTable;
