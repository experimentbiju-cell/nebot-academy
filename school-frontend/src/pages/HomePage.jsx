import React from 'react'
import SchoolCarousel from '../components/SchoolCarousel'
import AboutSection from '../components/AboutSection'
import NoticeTicker from '../components/NoticeTicker'
import CoreValues from '../components/CoreValues'
import SchoolLevels from '../components/SchoolLevels'
import SuccessStories from '../components/SuccessStories'
import EventSection from '../components/EventSection'
import SchoolLocation from '../components/SchoolLocation'


const HomePage = () => {
  return (
    <div>
      <SchoolCarousel/>
      <NoticeTicker/>
      <AboutSection/>
      <EventSection/>
      <CoreValues/>
      <SchoolLevels/>
      <SuccessStories/>
      <SchoolLocation/>
    </div>
  )
}

export default HomePage
