import { useEffect } from 'react'
import PageTransition from '../components/layout/PageTransition'
import Hero from '../components/home/Hero'
import FeaturedDishes from '../components/home/FeaturedDishes'
import AboutPreview from '../components/home/AboutPreview'
import SpecialOffers from '../components/home/SpecialOffers'
import Testimonials from '../components/home/Testimonials'
import GalleryPreview from '../components/home/GalleryPreview'
import { ReservationCTA, ContactCTA } from '../components/home/CTASections'

export default function HomePage() {
  useEffect(() => { document.title = 'Royal Spice Restaurant | Home' }, [])
  return (
    <PageTransition>
      <Hero />
      <FeaturedDishes />
      <AboutPreview />
      <SpecialOffers />
      <Testimonials />
      <GalleryPreview />
      <ReservationCTA />
      <ContactCTA />
    </PageTransition>
  )
}
