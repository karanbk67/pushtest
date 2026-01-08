"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <a href="/" className={cn("flex items-center gap-2", className)}>
      {/* Logo image */}
      <Image
        src="/FarmAnimalLogo.png"          // public/logo.png path
        alt="Animal Farm Logo"
        width={100}               // adjust as needed
        height={100}              // adjust as needed
        // className="rounded-full" // optional, makes image circular
      />

      {/* Logo text */}
      <h2
        className={cn(
          "text-2xl",
          "text-shop_dark_brown",
          "font-bold",
          "tracking-wider",
          "uppercase",
          "hover:text-shop_light_green"
        )}
      >
      </h2>
      <h2>
      </h2>
    </a>
  );
};

export default Logo;
