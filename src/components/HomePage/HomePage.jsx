import React from 'react'
import Hero from '../../components/HomePage/Hero/Hero'
import Feature from '../../components/HomePage/Feature/Feature'
import TrendingApps from '../../components/HomePage/TrendingApps/TrendingApps'
import { useLoaderData } from 'react-router-dom'

const HomePage = () => {
    const data = useLoaderData()
    const filterdData = data
  return (
    <div>
        <Hero/>
  <Feature/>
        <TrendingApps apps={filterdData}/>
    </div>
  )
}

export default HomePage