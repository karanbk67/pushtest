'use client';

import React from "react";
import Link from "next/link";
import { IconType } from "react-icons";
import { FaYoutube, FaTiktok, FaInstagram, FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

export const socialMediaLinks: {
  title: string;
  href: string;
  icon: IconType;
}[] = [
  { title: "YouTube", href: "https://www.youtube.com/", icon: FaYoutube },
  { title: "TikTok", href: "https://www.tiktok.com/", icon: FaTiktok },
  { title: "Instagram", href: "https://www.instagram.com/", icon: FaInstagram },
  { title: "Facebook", href: "https://www.facebook.com/", icon: FaFacebook },
  { title: "GitHub", href: "https://github.com/", icon: FaGithub },
  { title: "LinkedIn", href: "https://www.linkedin.com/", icon: FaLinkedin },
];

const SocialMedia = () => {
  return (
    <div className="flex gap-2 mt-4 justify-center">
      {socialMediaLinks.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-gray-500 hover:text-emerald-500 transition-colors duration-300 hover:scale-150 gap-1"
            title={item.title}
          >
            <Icon />
          </Link>
        );
      })}
    </div>
  );
};

export default SocialMedia;
