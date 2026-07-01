import { useEffect } from 'react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/common/SectionHeading'
import GalleryGrid from '../components/gallery/GalleryGrid'

export default function GalleryPage() {
  useEffect(() => { document.title = 'Gallery | Royal Spice Restaurant' }, [])

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-44 pb-20 px-5 md:px-8 text-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600&q=80"
            alt="Gallery" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/60 via-charcoal-950/80 to-charcoal-950" />
        </div>
        <div className="relative z-10">
          <SectionHeading subtitle="Visual Stories" title="Our Gallery" />
          <p className="text-charcoal-400 text-sm max-w-md mx-auto">
            A glimpse into the world of Royal Spice — from artfully plated dishes to intimate dining moments.
          </p>
        </div>
      </section>

      <section className="py-12 px-5 md:px-8 bg-charcoal-950 pb-24">
        <div className="max-w-7xl mx-auto">
          <GalleryGrid />
        </div>
      </section>
    </PageTransition>
  )
}
