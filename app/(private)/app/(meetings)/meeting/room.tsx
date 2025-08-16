// "use client";

// import { Button } from "@/components/ui/button";
// import { getAuthedUser, User } from "@/services/auth";
// import { getUserById } from "@/services/user";
// import { useSearchParams, useRouter } from "next/navigation";
// import React, { useEffect, useRef, useState } from "react";

// const appId = Number(process.env.NEXT_PUBLIC_ZEGOCLOUD_APP_ID || 0);
// const serverSecret = process.env.NEXT_PUBLIC_ZEGOCLOUD_SERVER_SECRET || "";

// export default function Room() {
//   const params = useSearchParams();
//   const router = useRouter();
//   const roomId = params.get("roomId");
//   const type = params.get("type") as "conference" | "livestream";
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const zpRef = useRef<any>(null);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   useEffect(() => {
//     let isMounted = true;
//     let zpInstance: any = null;
//     if (!roomId || !type) {
//       setError("Missing room ID or type");
//       setLoading(false);
//       return;
//     }
//     async function createMeeting() {
//       try {
//         setLoading(true);
//         setError("");
//         if (
//           typeof window === "undefined" ||
//           !containerRef.current ||
//           !roomId ||
//           !type
         
//         ) {
//           return;
//         }
  
//         const authedUser = await getAuthedUser();
//         if (!authedUser || !serverSecret) {
//           console.error("Missing user or server secret");
//           return;
//         }
  
//         if (zpRef.current) {
//           zpRef.current.destroy();
//           zpRef.current = null;
//         }; // Already initialized
  
//         const authedUserId = authedUser.id;
//         const authedUserName = authedUser.name || "Unnamed User";
  
//         const { ZegoUIKitPrebuilt } = await import(
//           "@zegocloud/zego-uikit-prebuilt"
//         );
  
//         const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
//           appId,
//           serverSecret,
//           roomId,
//           authedUserId,
//           authedUserName
//         );
  
//         let mode;
//         switch (type) {
//           case "conference":
//             mode = ZegoUIKitPrebuilt.VideoConference;
//             break;
//           case "livestream":
//             mode = ZegoUIKitPrebuilt.LiveStreaming;
//             break;
//           default:
//             mode = ZegoUIKitPrebuilt.VideoConference;
//         }
  
//         zpInstance = ZegoUIKitPrebuilt.create(kitToken);
//         zpRef.current = zpInstance;
       
  
//        await zpInstance.joinRoom({
//           container: containerRef.current,
//           sharedLinks: [
//             {
//               name: "Personal Link",
//               url:
//                 window.location.origin +
//                 window.location.pathname +
//                 "?roomId=" +
//                 roomId +
//                 "&type=" +
//                 type,
//             },
//           ],
//           scenario: {
//             mode,
//           },
//           onUserAvatarSetter: async (userList: any[]) => {
//             for (const user of userList) {
//               const u = await getUserById(user.userID);
//               user?.setUserAvatar?.(u.image);
//             }
//           },
//         });
//         setLoading(false);
//       }catch (error) {
//         console.error("Meeting initialization failed:", error);
//         setError("Failed to join meeting. Please try again.");
//         setLoading(false);
//       }finally {
//         if (isMounted) {
//           setLoading(false);
//         }
//       }
//     }
//     createMeeting();

//     return () => {
//       isMounted = false;
//       if (zpInstance) {
//         zpInstance.destroy();
//         zpRef.current = null;
      
//       }
//     };
//   }, [roomId, type]);
  
  
//   if (error) {
//     return (
//       <div className="flex flex-col items-center justify-center h-screen">
//         <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full text-center">
//           <h2 className="text-xl font-bold text-red-500 mb-4">Error</h2>
//           <p className="mb-4">{error}</p>
//           <Button onClick={() => router.push("/")}>Go Back</Button>
//         </div>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
//       </div>
//     );
//   }


//   return (
//     <main
//       ref={containerRef}
//       className="w-full"
//       style={{ height: "calc(100vh - 61px)" }}
//     />
//   );
// }

"use client";

import { Button } from "@/components/ui/button";
import { getAuthedUser } from "@/services/auth";
import { getUserById } from "@/services/user";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const appId = Number(process.env.NEXT_PUBLIC_ZEGOCLOUD_APP_ID || 0);
const serverSecret = process.env.NEXT_PUBLIC_ZEGOCLOUD_SERVER_SECRET || "";

export default function Room() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const roomId = params.get("roomId");
  const type = params.get("type") as "conference" | "livestream";
  const containerRef = useRef<HTMLDivElement>(null);
  const zpRef = useRef<any>(null);
  const [status, setStatus] = useState<"init" | "loading" | "ready" | "error">("init");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!roomId || !type) {
      setError("Missing room ID or meeting type");
      setStatus("error");
      return;
    }

    let zpInstance: any = null;
    let isMounted = true;

    const initializeMeeting = async () => {
      try {
        setStatus("loading");
        setError("");

        // Wait for container to be available
        if (!containerRef.current) {
          await new Promise(resolve => {
            const checkInterval = setInterval(() => {
              if (containerRef.current) {
                clearInterval(checkInterval);
                resolve(true);
              }
            }, 50);
          });
        }

        // Verify environment
        if (typeof window === "undefined") {
          throw new Error("Not in browser environment");
        }

        // Get user and verify credentials
        const authedUser = await getAuthedUser();
        if (!authedUser || !serverSecret) {
          throw new Error("Authentication failed");
        }

        // Clean up previous instance
        if (zpRef.current) {
          zpRef.current.destroy();
          zpRef.current = null;
        }

        // Import Zego SDK
        const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");

        // Generate token
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
          appId,
          serverSecret,
          roomId,
          authedUser.id,
          authedUser.name || `User-${authedUser.id.slice(0, 5)}`
        );

        // Set mode
        const mode = type === "livestream" 
          ? ZegoUIKitPrebuilt.LiveStreaming 
          : ZegoUIKitPrebuilt.VideoConference;

        // Create instance
        zpInstance = ZegoUIKitPrebuilt.create(kitToken);
        zpRef.current = zpInstance;

        // Add beforeunload handler
        const cleanUpBeforeUnload = () => {
          if (zpRef.current) {
            zpRef.current.destroy();
            zpRef.current = null;
          }
        };
        window.addEventListener('beforeunload', cleanUpBeforeUnload);

        // Join room
        await zpInstance.joinRoom({
          container: containerRef.current,
          scenario: { mode },
          sharedLinks: [{
            name: "Join Link",
            url: `${window.location.origin}${pathname}?roomId=${roomId}&type=${type}`,
          }],
          onUserAvatarSetter: async (userList: any[]) => {
            try {
              for (const user of userList) {
                const u = await getUserById(user.userID);
                if (u?.image) user?.setUserAvatar?.(u.image);
              }
            } catch (avatarError) {
              console.warn("Avatar error:", avatarError);
            }
          },
          onLeaveRoom: () => {
            console.log('User manually left room');
            router.push("/app");
          }
        });

        setStatus("ready");
      } catch (err) {
        console.error("Meeting error:", err);
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Meeting failed");
          setStatus("error");
        }
      }
    };

    // Initialize with slight delay
    const initTimer = setTimeout(initializeMeeting, 100);

    return () => {
      isMounted = false;
      clearTimeout(initTimer);
      window.removeEventListener('beforeunload', () => {
        if (zpRef.current) {
          zpRef.current.destroy();
          zpRef.current = null;
        }
      });
      
      if (zpRef.current) {
        console.log('Cleaning up Zego instance');
        zpRef.current.destroy();
        zpRef.current = null;
      }
    };
  }, [roomId, type, router, pathname]);

  // Render states
  switch (status) {
    case "init":
      return <div className="hidden" ref={containerRef} />;
      
    case "loading":
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-700">Joining meeting room {roomId}...</p>
        </div>
      );
      
    case "error":
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full text-center">
            <h2 className="text-xl font-bold text-red-500 mb-4">Error</h2>
            <p className="mb-4 text-gray-700">{error}</p>
            <Button 
              onClick={() => router.push("/app")}
              className="w-full py-3"
            >
              Return to App
            </Button>
          </div>
        </div>
      );
      
    case "ready":
      return (
        <div className="relative w-full" style={{ height: "calc(100vh - 61px)" }}>
          <div ref={containerRef} className="absolute inset-0 bg-gray-100" />
          <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-md shadow-sm text-sm">
            Room ID: {roomId} | Mode: {type}
          </div>
          <Button 
            onClick={() => {
              if (zpRef.current) {
                zpRef.current.destroy();
                zpRef.current = null;
              }
              router.push("/app");
              router.refresh();
            }}
            className="absolute bottom-4 right-4"
            variant="destructive"
          >
            Leave Meeting
          </Button>
        </div>
      );
      
    default:
      return null;
  }
}