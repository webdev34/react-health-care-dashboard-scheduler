import { useEffect } from 'react'
import { X } from 'lucide-react'

/**
 * @param {object} props
 * @param {boolean} props.open
 * @param {() => void} props.onClose
 * @param {string} props.title
 * @param {React.ReactNode} props.children
 * @param {string} [props.maxWidthClass]
 * @param {string} [props.ariaLabel]
 */
export function Modal({ open, onClose, title, children, maxWidthClass = 'max-w-4xl', ariaLabel }) {
  useEffect(() => {
    if (!open) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#072635]/40 p-3 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <section
        className={`max-h-[92vh] w-full ${maxWidthClass} overflow-y-auto rounded-2xl bg-white p-4 sm:p-6`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel ?? title}
      >
        <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#edf1f2] pb-3">
          <h2 className="text-xl font-extrabold sm:text-2xl">{title}</h2>
          <button
            type="button"
            className="cursor-pointer rounded-md p-1 text-[#072635] transition hover:bg-[#f3f7f8]"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}
