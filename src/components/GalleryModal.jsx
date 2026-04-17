import { useState, useEffect } from 'react'

const GalleryModal = ({ title, photos, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1))
  }

  const handleThumbnailClick = (index) => {
    setCurrentIndex(index)
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') handlePrevious()
      if (e.key === 'ArrowRight') handleNext()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex, onClose])

  if (!photos || photos.length === 0) {
    return null
  }

  return (
    <div className="gallery-modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="modal-close" onClick={onClose}>&times;</span>
        <h2 className="gallery-title">{title}</h2>
        <div className="gallery-container">
          <button className="gallery-nav prev" onClick={handlePrevious}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <div className="gallery-main">
            <img
              id="galleryImage"
              src={photos[currentIndex].url}
              alt={photos[currentIndex].caption || `Photo ${currentIndex + 1}`}
            />
            {photos[currentIndex].caption && (
              <p className="gallery-caption">{photos[currentIndex].caption}</p>
            )}
          </div>
          <button className="gallery-nav next" onClick={handleNext}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
        <div className="gallery-thumbnails">
          {photos.map((photo, index) => (
            <img
              key={index}
              src={photo.url}
              alt={`Thumbnail ${index + 1}`}
              className={index === currentIndex ? 'active' : ''}
              onClick={() => handleThumbnailClick(index)}
            />
          ))}
        </div>
        <div className="gallery-counter">
          <span id="currentImage">{currentIndex + 1}</span> / <span id="totalImages">{photos.length}</span>
        </div>
      </div>
    </div>
  )
}

export default GalleryModal
