"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Logo from "@/public/logo.png";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { authClient } from "@/lib/auth-client";
import { buttonVariants } from "@/components/ui/button";
import { UserDropdown } from "./UserDropdown";

const navigationItems = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Courses",
    href: "/courses",
  },
  {
    name: "Dashboard",
    href: "/dashboard",
  },
];

function Navbar() {
  const { data: session, isPending } = authClient.useSession();

  return (
    <header className="backdrop-blue-[backdrop]  sticky top-0 z-50 w-full border-b bg-background/95">
      <div className="container flex min-h-16 items-center mx-auto px-4 md:px-6 lg:px-8 ">
        <Link href="/" className="flex items-center mr-6">
          <Image alt="logo" src={Logo} className="w-22 " />
        </Link>

        {/* desktop navigation */}
        <nav className="hidden md:flex md:items-center md:flex-1 md:justify-between ">
          <div className="flex items-center space-x-2">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4 ">
            <ThemeToggle />
            {isPending ? null : session ? (
              <UserDropdown   email={session.user.email}  image={
                    session?.user.image ??
                    `https://avatar.vercel.sh/${session?.user.email}`
                  }  name={session.user.name} />
            ) : (
              <>
                <Link
                  href="/login"
                  className={buttonVariants({
                    variant: "secondary",
                  })}
                >
                  Login
                </Link>

                <Link href="/login" className={buttonVariants({})}>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
