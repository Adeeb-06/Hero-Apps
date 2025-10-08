import React from 'react'
import NavBar from '../../components/NavBar/NavBar'
import { Outlet, useNavigation } from 'react-router-dom'

const Root = () => {
  const navigation = useNavigation()
  return (
    <div>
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