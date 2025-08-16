"use client";

import React, { useState } from "react";
import { PiVideoConference } from "react-icons/pi";
import { CgMediaLive } from "react-icons/cg";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { generateRandomNumber } from "@/utils/generate-random-number";
import { Input } from "@/components/ui/input";
import { Copy } from "lucide-react";

export default function CreateMeeting() {
  const [roomId, setRoomId] = useState<number | null>(null);
  const [type, setType] = useState<"conference" | "livestream">("conference");
  const [copied, setCopied] = useState(false);

  const createMeeting = () => {
    setRoomId(generateRandomNumber());
    setCopied(false);
  };

  const handleCopy = () => {
    if (roomId) {
      navigator.clipboard.writeText(roomId.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-2xl shadow-md space-y-6">
      <h2 className="text-2xl font-bold text-center">Create a Meeting</h2>

      <Tabs value={type} onValueChange={(val) => setType(val as any)} className="w-full">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="conference" className="flex items-center gap-2 justify-center">
            <PiVideoConference className="text-lg" />
            Conference
          </TabsTrigger>
          <TabsTrigger value="livestream" className="flex items-center gap-2 justify-center">
            <CgMediaLive className="text-lg" />
            Live Stream
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-col items-center gap-4">
        <Button onClick={createMeeting} disabled={!!roomId} className="w-full text-lg">
          {roomId ? "Meeting Created" : "Create Meeting"}
        </Button>

        {roomId && (
          <>
            <div className="w-full space-y-2">
              <label className="text-sm font-medium">Share this Room ID:</label>
              <div className="flex items-center gap-2">
                <Input value={roomId} readOnly className="text-center" />
                <Button variant="outline" size="icon" onClick={handleCopy}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              {copied && <p className="text-green-500 text-sm">Copied to clipboard!</p>}
            </div>

            <Button variant="outline" asChild className="w-full text-lg">
              <Link href={`/app/meeting?roomId=${roomId}&type=${type}`}>
                Join Meeting
              </Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}