"use client";

import Image from "next/image";
import React, { useState } from "react";
import logo from "../public/logo.png";
import Link from "next/link";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  useAuth,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import { Authenticated, Unauthenticated } from "convex/react";
import { BarLoader } from "react-spinners";
import { useStoreUser } from "@/hooks/useStoreUser";
import { Badge, Building, Crown, Plus, Ticket } from "lucide-react";
import OnboardingModal from "./OnboardingModal";
import SearchLocationBar from "./SearchLocationBar";
import { useOnboarding } from "@/hooks/useOnboarding";
import UpgradeModal from "./UpgradeModal";

const Header = () => {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const { isLoading } = useStoreUser();
  const { showOnboarding, handleOnboardingComplete, handleOnboardingSkip } =
    useOnboarding();

  const { has } = useAuth();
  const hasPro = has?.({ plan: "pro" });

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo  */}
          <Link href={"/"} className="flex items-center gap-4">
            <Image
              src={logo}
              alt="eventora logo"
              width={500}
              height={500}
              className="w-full h-11 scale-200"
              priority
            />
            {/* Pro Badge  */}
            {hasPro && (
              <Badge className="w-8 bg-linear-to-r from-pink-500 to-orange-500 gap-1 text-white ml-3">
                <Crown className="w-3.5 h-3.5" />
                Pro
              </Badge>
            )}
          </Link>

          {/* Search and Location - Desktop onlu */}
          <div className="hidden md:flex flex-1 justify-center">
            <SearchLocationBar />
          </div>

          {/* Right side actions */}
          <div className="flex items-center">
            {!hasPro && (
              <Button
                variant={"ghost"}
                size={"sm"}
                onClick={() => setShowUpgradeModal(true)}
              >
                Pricing
              </Button>
            )}

            <Button variant={"ghost"} size={"sm"} asChild className={"mr-2"}>
              <Link href={"explore"}>Explore</Link>
            </Button>

            <Authenticated>
              <Button size={"sm"} asChild className="flex gap-2 mr-4">
                <Link href={"/create-event"}>
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Create Event</span>
                </Link>
              </Button>
              <UserButton>
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="My Tickets"
                    labelIcon={<Ticket size={16} />}
                    href="/my-tickets"
                  />

                  <UserButton.Link
                    label="My Events"
                    labelIcon={<Building size={16} />}
                    href="/my-events"
                  />

                  <UserButton.Action label="manageAccount" />
                </UserButton.MenuItems>
              </UserButton>
            </Authenticated>

            <Unauthenticated>
              <SignInButton mode="modal">
                <Button size="sm">Sign In</Button>
              </SignInButton>
            </Unauthenticated>
          </div>
        </div>

        {/* Mobile search & location - below header  */}
        <div className="md:hidden border-t px-3 py-3">
          <SearchLocationBar />
        </div>

        {/* Loader  */}
        {isLoading && (
          <div className="absolute bottom-0 left-0 w-full">
            <BarLoader width={"100%"} color="#a855f7" />
          </div>
        )}
      </nav>

      {/* Modals  */}
      <OnboardingModal
        isOpen={showOnboarding}
        onClose={handleOnboardingSkip}
        onComplete={handleOnboardingComplete}
      />

      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        trigger="header"
      />
    </>
  );
};

export default Header;
