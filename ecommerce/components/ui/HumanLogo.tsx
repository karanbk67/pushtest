"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface HumanLogoProps {
  className?: string;
}

const HumanLogo: React.FC<HumanLogoProps> = ({ className }) => {
  return (
    <a href="/" className={cn("flex items-center gap-2", className)}>
      {/* Logo image */}
      <Image
        src="/LoginLogo.png"          // public/logo.png path
        alt="Animal Farm Logo"
        width={50}               // adjust as needed
        height={50}              // adjust as needed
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

export default HumanLogo;
