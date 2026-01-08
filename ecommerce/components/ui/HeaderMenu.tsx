"use client";

import React from "react";
import Link from "next/link";
import { headerData } from "@/constants/data";
import { usePathname } from "next/navigation";

const HeaderMenu: React.FC = () => {
  const pathname = usePathname();

  return (
    <div
      className="hidden md:inline-flex w-1/3
      items-center gap-7 text-sm capitalize
      font-semibold text-shop_dark_gray"
    >
      {headerData.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className="relative group text-lg font-medium ${pathname === item.href } && hover:text-shop_light_green"
        >
          {item.title}

          
          <span
            className="absolute -bottom-0.5 left-1/2
            w-0 h-0.5 bg-shop_light_green
            group-hover:w-full group-hover:left-0
            transition-all duration-300"
          />
          <span
            className="absolute -bottom-0.5 right-1/2
            w-0 h-0.5 bg-shop_light_green
            group-hover:w-full group-hover:left-0
            transition-all duration-300"
          />
        </Link>
      ))}
    </div>
  );
};

export default HeaderMenu;
