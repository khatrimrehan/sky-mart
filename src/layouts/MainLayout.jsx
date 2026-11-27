import React from 'react'
import { Outlet } from 'react-router'
import Home from '../pages/Home'

const MainLayout = () => {
  return (
    <>
    <Home />
    <Outlet/>
    </>
  )
}

export default MainLayout