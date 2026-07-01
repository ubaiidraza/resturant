import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { galleryImages } from '../../data/siteData'

function GalleryItem({ img, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      onClick={() => onClick(img)}
      className={`relative overflow-hidden rounded-sm cursor-pointer group ${img.span}`}
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        className="w-full h-full object-cover min-h-[180px] group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/40 transition-all duration-300 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-gold-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-gold-400 text-xl font-light">+</span>
        </div>
      </div>
    </motion.div>
  )
}

function Lightbox({ current, onClose, onPrev, onNext }) {
  return (
    <AnimatePresence>
      {current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-charcoal-950/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <button onClick={onClose} aria-label="Close"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-charcoal-800 flex items-center justify-center text-white hover:bg-gold-600 transition-colors z-10">
            <FaTimes />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onPrev() }} aria-label="Previous"
            className="absolute left-4 w-11 h-11 rounded-full bg-charcoal-800/80 flex items-center justify-center text-white hover:bg-gold-600 transition-colors z-10">
            <FaChevronLeft />
          </button>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full mx-14"
          >
            <img src={current.src} alt={current.alt}
              className="w-full max-h-[78vh] object-contain rounded-md" />
            <p className="text-center text-charcoal-400 text-sm mt-3">{current.alt}</p>
          </motion.div>
          <button onClick={(e) => { e.stopPropagation(); onNext() }} aria-label="Next"
            className="absolute right-4 w-11 h-11 rounded-full bg-charcoal-800/80 flex items-center justify-center text-white hover:bg-gold-600 transition-colors z-10">
            <FaChevronRight />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function GalleryGrid() {
  const [lightboxImg, setLightboxImg] = useState(null)
  const currentIndex = galleryImages.findIndex((img) => img.id === lightboxImg?.id)
  const prev = () => setLightboxImg(galleryImages[(currentIndex - 1 + galleryImages.length) % galleryImages.length])
  const next = () => setLightboxImg(galleryImages[(currentIndex + 1) % galleryImages.length])

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] gap-3">
        {galleryImages.map((img) => (
          <GalleryItem key={img.id} img={img} onClick={setLightboxImg} />
        ))}
      </div>
      <Lightbox current={lightboxImg} onClose={() => setLightboxImg(null)} onPrev={prev} onNext={next} />
    </>
  )
}
