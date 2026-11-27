import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/AuthNavbar'

const AuthLayout = () => {
  return (
    <div className="min-h-dvh flex flex-col bg-[#131415]">
    <Navbar />

    <main className="flex-1 flex flex-col">
    <Outlet/>
    </main>
    </div>
  )
}

export default AuthLayout