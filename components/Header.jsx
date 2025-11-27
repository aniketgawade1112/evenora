import Image from "next/image";
import React from "react";
import logo from "../public/logo.png";
import Link from "next/link";

const Header = () => {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo  */}
          <Link href={"/"} className="flex items-center">
            <Image
              src={logo}
              alt="eventora logo"
              width={500}
              height={500}
              className="w-full h-11"
              priority
            />
            {/* Pro Badge  */}
          </Link>

          {/* Search and Location - Desktop onlu */}

          {/* Right side actions */}
        </div>
        {/* Mobile search & location - below header  */}
      </nav>

      {/* Modals  */}
    </>
  );
};

export default Header;
