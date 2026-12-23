
import { useEffect, useRef } from 'react'
import { X, ExternalLink } from 'lucide-react'
import { motion } from 'motion/react'
import { createPortal } from 'react-dom'

function ImageModal({ image, title, onClose }) {

  const closeButtonRef = useRef(null)

  const imageUrl = `${import.meta.env.BASE_URL}${image}`

  useEffect(() => {

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow

    // Prevent background scrolling
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    // Close modal using Escape
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }

  }, [onClose])

  return createPortal(

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
    >

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="image-modal-title"
        className="w-full max-w-6xl max-h-[90dvh] overflow-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl"
      >

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 p-4 sm:p-5 border-b border-slate-800">

          <div className="min-w-0">

            <h3
              id="image-modal-title"
              className="text-lg sm:text-xl font-semibold"
            >
              {title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Project Image Preview
            </p>

          </div>

          {/* Close Button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="shrink-0 p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-blue-400 hover:border-blue-400 transition-colors cursor-pointer"
          >
            <X size={22} />
          </button>

        </div>

        {/* Full Project Image */}
        <div className="flex items-center justify-center bg-slate-950 p-3 sm:p-5">

          <img
            src={imageUrl}
            alt={`${title} project screenshot`}
            className="max-w-full max-h-[65dvh] object-contain rounded-lg"
          />

        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-t border-slate-800">

          <p className="text-xs text-slate-400">
            Press Esc or click outside to close.
          </p>

          <a
            href={imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Open Original Image
            <ExternalLink size={16} />
          </a>

        </div>

      </motion.div>

    </motion.div>,

    document.body

  )
}

export default ImageModal
