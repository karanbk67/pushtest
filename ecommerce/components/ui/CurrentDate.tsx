"use client"; // necessary for useState + useEffect

import React, { useState, useEffect } from "react";

const CurrentDate = () => {
  const [today, setToday] = useState(new Date());

  useEffect(() => {
    // update every second
    const interval = setInterval(() => {
      setToday(new Date());
    }, 1000);

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  // format date as "Friday, January 2, 2026"
  const formatted = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="font-bold text-shop_dark_green hoverEffect">
      {formatted}
    </div>
  );
};

export default CurrentDate;
