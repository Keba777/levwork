import Link from "next/link";
import React from "react";
import { Badge } from "../ui/badge";
import { Calendar, DollarSign } from "lucide-react";
import { Button } from "../ui/button";

const FeaturedJobs = () => {
  const featuredJobs = [
    {
      id: "1",
      title: "Senior Web Developer",
      description:
        "Build and maintain scalable web applications using React, Next.js, and modern tools.",
      skills: ["React", "Next.js", "JavaScript"],
      budget: 5000,
      deadline: "2023-10-01",
    },
    {
      id: "2",
      title: "UI/UX Designer",
      description:
        "Design intuitive and user-friendly interfaces for mobile and web platforms.",
      skills: ["Figma", "Adobe XD", "User Research"],
      budget: 3000,
      deadline: "2023-09-15",
    },
    {
      id: "3",
      title: "Blockchain Engineer",
      description:
        "Develop and integrate smart contracts on Ethereum using Solidity and Hardhat.",
      skills: ["Solidity", "Ethereum", "Hardhat"],
      budget: 7000,
      deadline: "2023-10-10",
    },
  ];
  return (
    <div className="md:px-2 lg:px-4 xl:px-8 2xl:px-16 py-4 md:py-6 lg:py-10 xl:py-16">
      <h2 className="text-2xl font-bold mb-3 lg:mb-6">Featured Jobs</h2>
      <div className="space-y-6">
        {featuredJobs.map((job, index) => (
          <div
            key={job.id}
            className={`flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${
              index !== featuredJobs.length - 1
                ? "border-b border-gray-200"
                : ""
            }`}
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Link href={`/jobs/${job.id}`}>
                  <h3 className="text-lg font-semibold text-secondary-foreground hover:underline">
                    {job.title}
                  </h3>
                </Link>
                <Badge variant={"secondary"}>Featured</Badge>
              </div>
              <p className="text-gray-600 line-clamp-2 mb-3">
                {job.description}
              </p>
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
              <Button variant="outline" asChild>
                <Link href={`/jobs/${job.id}`}>View Job</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedJobs;
