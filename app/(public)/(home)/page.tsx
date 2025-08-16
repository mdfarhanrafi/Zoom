import React from 'react'
import Hero from './components/hero'
import Navbar from '@/components/navbar'

export default function Page() {
  return (
    <div className='h-screen'>
      <Navbar />
      <Hero />
    </div>
  )
}