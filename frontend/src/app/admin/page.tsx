"use client";

import Sidebar from "@/components/admin/Sidebar";
import StatsCard from "@/components/admin/StatsCard";
import FreelancerTable from "@/components/admin/FreelancerTable";
import ClientTable from "@/components/admin/ClientTable";
import JobTable from "@/components/admin/JobTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      {/* Mobile top bar with menu icon and logo */}
      <div className="flex justify-between items-center p-4 md:hidden border-b">
        <h1 className="text-xl font-bold">
          <Link href="/">LevWork Admin</Link>
        </h1>
        <Sheet>
          <SheetTrigger asChild>
            <button className="md:hidden">
              <Menu size={24} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[250px] sm:w-[300px] p-0">
            <Sidebar />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <main className="flex-1 p-4 md:p-6 overflow-hidden">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-heading">Dashboard</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 md:mb-8">
          <StatsCard
            title="Active Jobs"
            value="1,234"
            change="+10%"
            changeColor="text-green-600"
          />
          <StatsCard
            title="Total Users"
            value="5,678"
            change="+5%"
            changeColor="text-green-600"
          />
          <StatsCard
            title="Transaction Volume"
            value="$123,456"
            change="+15%"
            changeColor="text-green-600"
          />
          <StatsCard
            title="Average Job Duration"
            value="30 days"
            change="-2%"
            changeColor="text-red-600"
          />
        </div>

        <Card className="mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl font-semibold">
              User Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="freelancers" className="mb-4">
              <TabsList className="w-full md:w-auto">
                <TabsTrigger value="freelancers">Freelancers</TabsTrigger>
                <TabsTrigger value="clients">Clients</TabsTrigger>
              </TabsList>
              <TabsContent value="freelancers" className="mt-4">
                <div className="overflow-x-auto">
                  <FreelancerTable />
                </div>
              </TabsContent>
              <TabsContent value="clients" className="mt-4">
                <div className="overflow-x-auto">
                  <ClientTable />
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg md:text-xl font-semibold">
              Job Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <JobTable />
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}