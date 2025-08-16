"use server"

import { clerkClient } from "@clerk/nextjs/server"
import { User } from "../auth"

export async function getUserById(userId: string) {
    const clerk = await clerkClient()
    const clerkUser = await clerk.users.getUser(userId)
    return {
        image: clerkUser.imageUrl,
        name: clerkUser.fullName,
        email: clerkUser.emailAddresses[0].emailAddress,
        id: clerkUser.id
    } satisfies User
} 