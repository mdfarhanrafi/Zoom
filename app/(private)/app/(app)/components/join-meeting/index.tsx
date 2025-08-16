"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import React, { useState } from "react";

export default function JoinMeeting() {
  const [meetingId, setMeetingId] = useState("");
  const isValid = /^\d{5}$/.test(meetingId);

  return (
    <div className="w-full max-w-md mx-auto mt-20 p-6 bg-white rounded-2xl shadow-lg space-y-4">
      <div className="space-y-2">
        <Label htmlFor="meeting-id" className="text-lg font-semibold">
          Enter a 5-digit Meeting ID
        </Label>
        <Input
          id="meeting-id"
          placeholder="e.g. 12345"
          maxLength={5}
          value={meetingId}
          onChange={(e) => setMeetingId(e.target.value)}
          className="text-lg"
        />
        {!isValid && meetingId.length > 0 && (
          <p className="text-sm text-red-500">Meeting ID must be exactly 5 digits.</p>
        )}
      </div>

      <div className="space-y-2">
        {isValid && (
          <>
            <Link href={`/app/meeting?roomId=${meetingId}&type=conference`}>
              <Button className="w-full text-lg mb-2">Join as Participant</Button>
            </Link>
            <Link href={`/app/meeting?roomId=${meetingId}&type=livestream`}>
              <Button className="w-full text-lg" variant="outline">
                Join as Viewer
              </Button>
            </Link>
          </>
        )}
        {!isValid && (
          <Button className="w-full text-lg" disabled>
            Join Meeting
          </Button>
        )}
      </div>
    </div>
  );
}