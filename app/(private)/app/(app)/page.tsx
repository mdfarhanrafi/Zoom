import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreateMeeting from "./components/create-meeting";
import JoinMeeting from "./components/join-meeting";

export default function Page() {
  return (
    <div className="h-[calc(100vh_-_70px)] flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-2xl space-y-6">
        <h1 className="text-3xl font-bold text-center">Meetings</h1>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <Tabs defaultValue="create" className="w-full">
            <TabsList className="w-full grid grid-cols-2 mb-4">
              <TabsTrigger value="create" className="w-full">Create a Meeting</TabsTrigger>
              <TabsTrigger value="join" className="w-full">Join a Meeting</TabsTrigger>
            </TabsList>

            <TabsContent value="create">
              <CreateMeeting />
            </TabsContent>

            <TabsContent value="join">
              <JoinMeeting />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}