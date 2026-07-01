import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import { galleryImages } from '../../data/siteData'

export default function GalleryPreview() {
  const preview = galleryImages.slice(0, 6)

  return (
    <section className="py-24 px-5 md:px-8 bg-charcoal-950">
      <div className="max-w-7xl mx-auto">
        <SectionHeading subtitle="Visual Journey" title="A Glimpse Inside" />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {preview.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative overflow-hidden rounded-md h-44 md:h-56 group"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/30 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button to="/gallery" variant="outline">
            View Full Gallery
          </Button>
        </div>
      </div>
    </section>
  )
}
