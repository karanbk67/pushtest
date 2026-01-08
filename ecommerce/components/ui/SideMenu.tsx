'use client';

import React, { FC } from 'react';
import { X } from 'lucide-react';
import { Button } from './button';
import Logo from './Logo';
import { headerData } from '@/constants/data';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SocialMedia from './SocialMedia';
import { useOutsideClick } from '@/hooks';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu: FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const sidebarRef=useOutsideClick<HTMLDivElement>(onClose);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-40 bg-black/30
          transition-opacity duration-300
          ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
      />

      {/* Sidebar */}
      <div ref={sidebarRef}
        className={`
          fixed inset-y-0 left-0 z-50
          h-screen w-64
          bg-neutral-900/95
          text-white
          font-extrabold
          shadow-xl
          transform
          transition-transform duration-300 
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo + Close Button */}
        <div className="flex items-center justify-between p-4">
          <Logo className="transform transition-transform duration-300 hover:scale-105 origin-center"/>
          <Button
            onClick={onClose}
            className="hoverEffect hover:cursor-pointer hover:bg-green-900 flex items-center transform transition-transform duration-300 hover:scale-110"
          >
            <X />
          </Button>
        </div>

        {/* Menu Items */}
        <div className=" flex flex-col items-center gap-1 m-4 mb-0">
          {headerData.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className={`
                flex items-center transform transition-transform duration-300
                hover:scale-200 hover:text-shop_light_green 
                ${pathname === item?.href ? 'text-shop_light_green' : 'text-amber-200'}
              `}
            >
              {item.title}
            </Link>
          ))}
        </div>
        <SocialMedia />
      </div>
    </>
  );
};

export default SideMenu;
