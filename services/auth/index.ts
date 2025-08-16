
"use server"


import { currentUser } from "@clerk/nextjs/server"


export type User = {
    image: string 
    name: string | null
    email: string 
    id: string
}

export async function getAuthedUser() {
    const clerkUser = await currentUser()
if(!clerkUser) return null  
    return {
        image: clerkUser.imageUrl,
        name: clerkUser.fullName,
        email: clerkUser.emailAddresses[0].emailAddress,
        id: clerkUser.id
    } satisfies User
}
