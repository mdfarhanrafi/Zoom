import Navbar from '@/components/navbar'
import { getAuthedUser } from '@/services/auth'
import React from 'react'

export default async function Layout({ children }: {
    children: React.ReactNode
}) {
  const authedUser = await getAuthedUser()
    
  return (
    <div className='overflow-hidden'>
      <Navbar authedUser={authedUser} isMeetingMode />
      {children}
    </div>
  )
}