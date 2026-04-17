import Magnet from './Magnet'

const Education = ({ openGallery }) => {
  const mtechPhotos = [
    { url: '/images/education/mtech1.jpg', caption: 'Manipal Institute of Technology' },
    { url: '/images/education/mtech2.jpg', caption: 'Manipal Institute of Technology' },
    { url: '/images/education/mtech3.jpg', caption: 'Manipal Institute of Technology' },
    { url: '/images/education/mtech4.jpg', caption: 'Manipal Institute of Technology' },
    { url: '/images/education/mtech5.jpg', caption: 'Manipal Institute of Technology' },
    { url: '/images/education/mtech6.JPG', caption: 'Manipal Institute of Technology' },
    { url: '/images/education/mtech7.JPG', caption: 'Manipal Institute of Technology' },
    { url: '/images/education/mtech8.jpg', caption: 'Manipal Institute of Technology' },
    { url: '/images/education/mtech9.jpg', caption: 'Manipal Institute of Technology' }
  ]
  const btechPhotos = [
    { url: '/images/education/btech1.jpg', caption: 'Nalla Malla Reddy Engineering College' },
    { url: '/images/education/btech2.jpg', caption: 'Nalla Malla Reddy Engineering College' },
    { url: '/images/education/btech3.jpg', caption: 'Nalla Malla Reddy Engineering College' }
  ]

  const handleOpenGallery = (galleryName, title, photos) => {
    if (photos.length > 0) {
      openGallery(galleryName, title, photos)
    } else {
      alert(`No photos uploaded yet. Please add photos to the images/education/ folder.`)
    }
  }

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-grid">
          <div className="education-card">
            <div className="education-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <h3>M.Tech in Data Science Engineering</h3>
            <h4>Manipal Institute of Technology</h4>
            <p className="education-year">2023 – 2025</p>
            <button className="gallery-btn" onClick={() => handleOpenGallery('mtech', 'M.Tech Experience', mtechPhotos)}>
              <i className="fas fa-images"></i> View Photos
            </button>
          </div>
          <div className="education-card">
            <div className="education-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <h3>B.Tech in Computer Science and Engineering</h3>
            <h4>Nalla Malla Reddy Engineering College</h4>
            <p className="education-year">2019 – 2023</p>
            <button className="gallery-btn" onClick={() => handleOpenGallery('btech', 'B.Tech Experience', btechPhotos)}>
              <i className="fas fa-images"></i> View Photos
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
