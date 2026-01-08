'use client';

import { AlignLeft } from 'lucide-react';
import React, { useState } from 'react';
import { Button } from './button';
import SideMenu from './SideMenu';

const MobileMenu = () => {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);

  return (
    <>
      {/* Menu Button */}
      <Button
        onClick={() => setIsSideMenuOpen(true)}
        className="md:hidden"
      >
        <AlignLeft className="w-6 h-6" />
      </Button>

      {/* Side Menu */}
      <SideMenu
        isOpen={isSideMenuOpen}
        onClose={() => setIsSideMenuOpen(false)}
      />
    </>
  );
};

export default MobileMenu;
