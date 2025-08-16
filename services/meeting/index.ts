import { getAuthedUser } from "@/services/auth";
// import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { getUserById } from "../user";

// const serverUrl = process.env.NEXT_PUBLIC_ZEGOCLOUD_SERVER_URL;
// const serverSecret = process.env.NEXT_PUBLIC_ZEGOCLOUD_SERVER_SECRET;
// const appId = Number(process.env.NEXT_PUBLIC_ZEGOCLOUD_APP_ID || 0);

// type MeetingType = "conference" | "1o1" | "livestream";

// export let createMeetingRef = async (
//   element: HTMLDivElement,
//   roomId: string,
//   type: MeetingType
// ) => {
//   const authedUser = await getAuthedUser();
//   if (!element) return;
//   if (typeof window === "undefined" || typeof document === "undefined") return;
//   if ( !roomId || !authedUser || !serverSecret)
//     throw new Error("An error occurred while trying to create a new meeting");

//   const authedUserId = authedUser.id;
//   const authedUserName = authedUser.name || "Unnamed User";

//   const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
//     appId,
//     serverSecret,
//     roomId,
//     authedUserId,
//     authedUserName
//   );

//   const zp = ZegoUIKitPrebuilt.create(kitToken);

//   let mode;
//   switch (type) {
//     case "1o1":
//       mode = ZegoUIKitPrebuilt.OneONoneCall;
//       break;
//     case "conference":
//       mode = ZegoUIKitPrebuilt.VideoConference;
//       break;
//     case "livestream":
//       mode = ZegoUIKitPrebuilt.LiveStreaming;
//       break;
//     default:
//       mode = ZegoUIKitPrebuilt.VideoConference;
//   }

//   zp.joinRoom({
//     container: element,
//     sharedLinks: [
//       {
//         name: "Personal Link",
//         url:
//           window.location.origin +
//           window.location.pathname +
//           "?roomId=" +
//           roomId +
//           "&type=" +
//           type,
//       },
//     ],
//     scenario: {
//       mode,
//     },
//     onUserAvatarSetter: (userList) => {
//       userList.forEach(async (user) => {
//         const u = await getUserById(user.userID)
//         console.log(u)
//         user?.setUserAvatar?.(u.image)
//       });
//     },
//   });
// };