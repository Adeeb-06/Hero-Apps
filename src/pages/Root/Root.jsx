import React from 'react'
import NavBar from '../../components/NavBar/NavBar'
import { Outlet, useNavigation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

const Root = () => {
  const navigation = useNavigation()
  return (
    <div>
      <ToastContainer />
        <NavBar/>
        
        {navigation.state === "loading" && (
            <div className="global-spinner">
             
              Loading...
            </div>
          )}
        <Outlet/>
    </div>
  )
}

export default Root