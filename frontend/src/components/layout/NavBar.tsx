"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Sheet, SheetTrigger, SheetContent } from "../ui/sheet";
import { useState } from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Find Talent", path: "/dashboard" },
    { name: "Find Work", path: "/dashboard" },
    { name: "Why LevWork?", path: "/" },
  ];

  return (
    <div className="border-b"> 
      <nav className="flex items-center justify-between py-4 max-w-screen-2xl mx-auto px-8 sm:px-10 md:px-12 lg:px-20 xl:px-24 2xl:px-36">
        <div className="flex items-center">
          <Link href="/" className="text-xl font-bold">
            LevWork
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-5 lg:space-x-8 text-sm font-medium">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.path}
                className="hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/login">
              <Button size="lg">Connect Wallet</Button>
            </Link>
          </li>
          <li>
            <Link href="/">
              <Button variant="secondary" size="lg">
                Post a Job
              </Button>
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button>
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[250px] sm:w-[300px] px-4">
              <div className="flex flex-col gap-4 mt-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    className="text-sm font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  <Button size="lg" className="w-full">
                    Connect Wallet
                  </Button>
                </Link>
                <Link href="/" onClick={() => setIsOpen(false)}>
                  <Button variant="secondary" size="lg" className="w-full">
                    Post a Job
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
