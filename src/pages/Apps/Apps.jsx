import React from 'react'
import AllApplication from '../../components/AllApplication/AllApplication'
import { Suspense } from 'react'
import { useLoaderData } from 'react-router-dom'

const Apps = () => {
  const data = useLoaderData()
  return (
    <>
    <Suspense fallback={<div>Loading...</div>}>
        <AllApplication apps={data} />
    </Suspense>
    
    </>
  )
}

export default Apps