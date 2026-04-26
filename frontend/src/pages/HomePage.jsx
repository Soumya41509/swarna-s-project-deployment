import React from 'react'
import HeroSection from '../components/HomePage/HeroSection'
import SpecialityMenu from '../components/HomePage/SpecialityMenu'
import TopDoctors from '../components/HomePage/TopDoctors'
import Banner from '../components/HomePage/Banner'

const HomePage = () => {
  return (
    <>
      <HeroSection/>
      <SpecialityMenu/>
      <TopDoctors/>
      <Banner/>
    </>
  )
}

export default HomePage