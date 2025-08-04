import FeaturedJobs from "@/components/home/FeaturedJobs";
import Hero from "@/components/home/Hero";
import NavBar from "@/components/layout/NavBar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { CalendarClock, ShieldCheck, UserCheck } from "lucide-react";

export default function Home() {
  return (
    <div >
      <NavBar />
      <div className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-32">
        <Hero />
        <FeaturedJobs />
        <div className="md:px-2 lg:px-4 xl:px-8 2xl:px-16 pb-6 md:pb-8 lg:pb-12 xl:pb-16">
          <h2 className="text-2xl font-bold mb-2 md:mb-4">Browse Categories</h2>
          <div className="flex flex-wrap gap-2">
            <Badge variant={"secondary"}>Web Development</Badge>
            <Badge variant={"secondary"}>Mobile Development</Badge>
            <Badge variant={"secondary"}>Design & Creative</Badge>
            <Badge variant={"secondary"}>Writing & Translation</Badge>
            <Badge variant={"secondary"}>Sales & Marketing</Badge>
            <Badge variant={"secondary"}>Admin & Customer Support</Badge>
            <Badge variant={"secondary"}>Finance & Accounting</Badge>
            <Badge variant={"secondary"}>IT & Networking</Badge>
            <Badge variant={"secondary"}>Data Science & Analytics</Badge>
            <Badge variant={"secondary"}>Engineering & Architecture</Badge>
            <Badge variant={"secondary"}>Legal</Badge>
            <Badge variant={"secondary"}>AI & Machine Learning</Badge>
            <Badge variant={"secondary"}>Blockchain & Web3</Badge>
            <Badge variant={"secondary"}>Video & Animation</Badge>
            <Badge variant={"secondary"}>Game Development</Badge>
          </div>
        </div>
        <div className="md:px-2 lg:px-4 xl:px-8 2xl:px-16 pb-2 md:pb-4 lg:pb-10 xl:pb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-2 md:mb-4">
            Why Choose LevWork?
          </h2>
          <p>
            LevWork offers a secure, transparent, and efficient platform for
            freelancers and clients.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4 md:mt-8">
            <Card>
              <CardHeader className="flex items-center gap-3 text-lg font-semibold">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                Secure Payments
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Payments are secured through blockchain technology, ensuring
                  timely and transparent transactions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex items-center gap-3 text-lg font-semibold">
                <UserCheck className="w-5 h-5 text-blue-600" />
                Verified Talent
              </CardHeader>
              <CardContent>
                <CardDescription>
                  All freelancers are vetted to ensure high-quality work and
                  professionalism.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex items-center gap-3 text-lg font-semibold">
                <CalendarClock className="w-5 h-5 text-purple-600" />
                Flexible Scheduling
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Work on your own terms with flexible scheduling and project
                  management tools.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
