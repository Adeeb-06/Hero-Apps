import React from 'react'
import NavBar from '../../components/NavBar/NavBar'
import { Outlet, useNavigation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Footer from '../../components/Footer/Footer'

const Root = () => {
  const navigation = useNavigation()
  return (
    <div>
      <ToastContainer />
        <NavBar/>
        {navigation.state === "loading" && (
             <div className="flex justify-center mx-auto items-center h-64">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
          )}
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default Root