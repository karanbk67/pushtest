"use client";

import React from "react";
import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="flex items-center gap-2">
      <Search className="w-5 h-5 hover:text-emerald-700 hoverEffect flex items-center transform transition-transform duration-300 hover:scale-150" />
    </div>
  );
};

export default SearchBar;
