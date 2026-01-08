'use client';

import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import CartIcon from "./CartIcon";
import FavoriteButton from "./FavoriteButton";
import SearchBar from "./SearchBar";
import Notification from "./Notification";
import CurrentDate from "./CurrentDate";
import MobileMenu from "./MobileMenu";
import SignIn from "./SignIn";
import { ClerkLoaded, SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";

const Header = () => {
  const { user, isSignedIn } = useUser(); // client-side user info

  return (
    <header className="bg-shop_light_pink py-5 border-b border-b-black/20">
      <Container className="flex items-center justify-between">

        {/* LEFT SIDE */}
        <div className="w-auto md:w-1/3 flex items-center justify-start gap-2">
          <div className="w-auto md:w-1/3 flex items-center gap-2.5 justify-start md:gap-0">
            <MobileMenu />
            <Logo className="transform transition-transform duration-300 hover:scale-140" />
          </div>

          <CurrentDate />
          <HeaderMenu />
        </div>

        {/* RIGHT SIDE */}
        <div className="w-20 md:w-1/8 h-20 flex items-center justify-end gap-2">
          <SearchBar />
          <CartIcon />
          <FavoriteButton />
          <Notification />

          <ClerkLoaded>
            <SignedIn>
              <UserButton />
            </SignedIn>
            <SignedOut>
              <SignIn />
            </SignedOut>
          </ClerkLoaded>
        </div>

      </Container>
    </header>
  );
};

export default Header;
