import React from 'react'
import Hero from '../../components/HomePage/Hero/Hero'
import Feature from '../../components/HomePage/Feature/Feature'
import TrendingApps from '../../components/HomePage/TrendingApps/TrendingApps'
import { useLoaderData } from 'react-router'

const HomePage = () => {
    const data = useLoaderData()
    const filterdData = data[8]
  return (
    <div>
        <Hero/>
  
        <TrendingApps apps={filterdData}/>
    </div>
  )
}

export default HomePage