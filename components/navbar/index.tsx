"use client"

import { Button } from "@/components/ui/button";
import { getAuthedUser, User } from "@/services/auth";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

type NavbarProps = {
  authedUser?: User | null;
  isMeetingMode?: boolean; // Prop to toggle between normal and meeting mode
  roomId?: string | null; // Room ID for meeting mode
};

export default function Navbar({
  authedUser,
  isMeetingMode = false,
  roomId,
}: NavbarProps) {

  const showProfile = !!authedUser; // Check if user is logged in

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b bg-white z-10 shrink-0">
      <div className="flex items-center gap-6">
        <Image
          src="/zoom-logo.svg"
          alt="Logo"
          width={100}
          height={40}
          className="object-contain"
        />
        {isMeetingMode && roomId && (
          <span className="text-sm font-medium text-muted-foreground">
            Room ID: <strong>{roomId}</strong>
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        {isMeetingMode ? (
          // Meeting Mode
          <>
            <Button variant="outline" onClick={() => window.history.back()}>
              Back to App
            </Button>
            {showProfile && authedUser && (
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-muted-foreground">
                  {authedUser.name}
                </span>
                <Image
                  src={authedUser.image}
                  width={36}
                  height={36}
                  className="rounded-full object-cover"
                  alt="Authed user"
                />
              </div>
            )}
          </>
        ) : (
          // Normal Mode (Non-meeting mode)
          <>
            <ul className="hidden md:flex items-center gap-6 font-semibold text-muted-foreground">
              {links.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
            {showProfile ? (
              <div className="flex items-center gap-4">
                <span className="font-semibold text-muted-foreground text-sm">
                  {authedUser?.name}
                </span>
                <Image
                  src={authedUser?.image || "/default-avatar.png"}
                  width={40}
                  height={40}
                  className="rounded-full"
                  alt="Authed user"
                />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="outline">Get in contact with the sales team</Button>
                <Link href="/get-started">
                  <Button>Sign In</Button>
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </header>
  );
}

const links = ["Products", "Solutions", "Resources", "Plans & Prices"];