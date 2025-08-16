import Navbar from "@/components/navbar";
import { getAuthedUser } from "@/services/auth";
import React from "react";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authedUser = await getAuthedUser();

  return (
    <div className="h-[calc(100vh-81px)]">
      <Navbar authedUser={authedUser} />
      <div className="h-full ">{children}</div>
    </div>
  );
}
