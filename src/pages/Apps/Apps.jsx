import React from 'react'
import AllApplication from '../../components/AllApplication/AllApplication'
import { Suspense } from 'react'

const Apps = () => {
  return (
    <>
    <Suspense fallback={<div>Loading...</div>}>
        <AllApplication/>
    </Suspense>
    
    </>
  )
}

export default Apps