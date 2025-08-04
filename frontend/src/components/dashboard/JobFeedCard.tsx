import Link from "next/link";
import React, { useState } from "react";
import { Badge } from "../ui/badge";
import { Calendar, DollarSign } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";

interface Job {
  id: string;
  title: string;
  category: string;
  description: string;
  skills: string[];
  budget: number;
  deadline: string;
}

const JobFeedCard = ({ job }: { job: Job }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between p-4 border rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Link href={`/jobs/${job.id}`}>
              <h3 className="text-lg font-semibold text-secondary-foreground hover:underline">
                {job.title}
              </h3>
            </Link>
            <Badge variant="default" className="bg-blue-100 text-blue-800">
              {job.category}
            </Badge>
            <Badge variant="secondary">Featured</Badge>
          </div>
          <p className="text-gray-600 line-clamp-2 mb-3">{job.description}</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {job.skills.map((skill) => (
              <Badge key={skill} variant="outline" className="text-sm">
                {skill}
              </Badge>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-gray-700">
            <div className="flex items-center">
              <DollarSign className="w-4 h-4 mr-1 text-green-600" />
              <span>Budget: ${job.budget.toLocaleString()}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1 text-purple-600" />
              <span>Deadline: {job.deadline}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-6">
          <Button variant="outline" onClick={() => setIsModalOpen(true)}>
            Apply
          </Button>
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">{job.title}</DialogTitle>
            <DialogDescription className="text-lg text-gray-600">
              {job.category}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <h4 className="text-lg font-semibold">Description</h4>
            <p className="text-gray-700 mt-2">{job.description}</p>
          </div>
          <div className="mt-4">
            <h4 className="text-lg font-semibold">Skills Required</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {job.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-gray-700">
            <div className="flex items-center">
              <DollarSign className="w-4 h-4 mr-1 text-green-600" />
              <span>Budget: ${job.budget.toLocaleString()}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1 text-purple-600" />
              <span>Deadline: {job.deadline}</span>
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button asChild>
              <Link href={`/jobs/${job.id}/apply`}>Apply Now</Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default JobFeedCard;