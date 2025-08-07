"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const applicants: {
  user_id: string;
  name: string;
  profile_picture: string;
  bio: string;
  skills: string[];
  rating: number;
  cover_letter: string;
  status: StatusType;
  applied_at: string;
}[] = [
  {
    user_id: "1",
    name: "Sara Johnson",
    profile_picture: "/avatars/sara.png",
    bio: "Experienced full-stack developer with a passion for clean code.",
    skills: ["React", "Node.js", "TypeScript"],
    rating: 4.8,
    cover_letter: "I’d love to work on your project. I’ve done similar jobs.",
    status: "Pending", // ✅ now strongly typed
    applied_at: "2025-08-01",
  },
  {
    user_id: "2",
    name: "Daniel Kebede",
    profile_picture: "/avatars/daniel.png",
    bio: "Flutter & Firebase expert with 10+ apps in production.",
    skills: ["Flutter", "Firebase", "UI/UX"],
    rating: 4.5,
    cover_letter: "Looking forward to collaborating. I’m available full-time.",
    status: "Accepted",
    applied_at: "2025-08-02",
  },
];

type StatusType = "Pending" | "Accepted" | "Rejected";

const statusColor: Record<StatusType, string> = {
  Pending: "bg-[var(--muted)] text-[var(--muted-foreground)]",
  Accepted: "bg-[var(--primary)] text-[var(--primary-foreground)]",
  Rejected: "bg-destructive text-white",
};

const ViewApplicants = () => {
  return (
    <div className="space-y-4">
      {applicants.map((applicant) => (
        <Card
          key={applicant.user_id}
          className="p-4 border border-[var(--border)] rounded-lg shadow-sm bg-[var(--card)]"
        >
          <div className="flex flex-col md:flex-row gap-4 md:items-start md:justify-between">
            {/* Profile Info */}
            <div className="flex gap-4 flex-1">
              <img
                src={applicant.profile_picture}
                alt={applicant.name}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border"
              />
              <div className="flex flex-col">
                <h3 className="text-base sm:text-lg font-semibold text-[var(--heading)]">
                  {applicant.name}
                </h3>
                <p className="text-sm text-[var(--muted-foreground)]">
                  {applicant.bio}
                </p>
                <p className="text-sm mt-1 text-yellow-600 font-medium">
                  ⭐ {applicant.rating.toFixed(1)} rating
                </p>
              </div>
            </div>

            {/* Status & Date */}
            <div className="mt-2 md:mt-0 md:text-right text-sm space-y-2">
              <Badge
                className={cn(
                  "rounded-full px-3 py-1 text-sm",
                  statusColor[applicant.status]
                )}
              >
                {applicant.status}
              </Badge>
              <p className="text-[var(--muted-foreground)]">
                Applied on: {applicant.applied_at}
              </p>
            </div>
          </div>

          {/* Cover Letter */}
          <div className="mt-4">
            <p className="text-sm text-[var(--foreground)] italic">
              "{applicant.cover_letter}"
            </p>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 mt-4">
            {applicant.skills.map((skill, index) => (
              <Badge
                key={index}
                className="bg-[var(--accent)] text-[var(--accent-foreground)] rounded-full px-2 py-0.5 text-xs"
              >
                {skill}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-4 flex flex-col sm:flex-row gap-2 sm:justify-end">
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              View Profile
            </Button>
            <Button variant="default" size="sm" className="w-full sm:w-auto">
              Send Message
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default ViewApplicants;