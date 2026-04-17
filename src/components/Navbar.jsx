import { useState, useEffect } from 'react'
import GooeyNav from './GooeyNav'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const items = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ]

  const IndianFlag = () => (
    <svg className="flag-icon" width="30" height="20" viewBox="0 0 30 20" fill="none">
      <rect width="30" height="20" fill="#F5F5F5" />
      <path d="M30 0H0V20H30V0Z" fill="#F0F0F0" />
      <path d="M30 0H0V6.66665H30V0Z" fill="#FF9811" />
      <path d="M30 13.3334H0V20H30V13.3334Z" fill="#6DA544" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15 7.5C16.3807 7.5 17.5 8.61929 17.5 10C17.5 11.3807 16.3807 12.5 15 12.5C13.6193 12.5 12.5 11.3807 12.5 10C12.5 8.61929 13.6193 7.5 15 7.5ZM13.7373 10.9189C13.9909 11.2669 14.384 11.5064 14.835 11.5537L14.5176 10.835L13.7373 10.9189ZM15.1641 11.5537C15.6152 11.5066 16.0079 11.2669 16.2617 10.9189L15.4814 10.835L15.1641 11.5537ZM13.5723 9.36621C13.4861 9.56 13.4375 9.77425 13.4375 10C13.4375 10.2254 13.4864 10.4392 13.5723 10.6328L14.0361 10L13.5723 9.36621ZM15.9639 10L16.4268 10.6328C16.5128 10.4391 16.5625 10.2256 16.5625 10C16.5625 9.7741 16.513 9.5601 16.4268 9.36621L15.9639 10ZM14.835 8.44531C14.3843 8.49261 13.991 8.73251 13.7373 9.08008L14.5176 9.16504L14.835 8.44531ZM15.4814 9.16504L16.2617 9.08008C16.0079 8.73251 15.615 8.49233 15.1641 8.44531L15.4814 9.16504Z"
        fill="#0052B4"
      />
    </svg>
  )

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <div className="nav-brand">
          <IndianFlag />
          <span className="brand-text">Nitish Kopparaju</span>
        </div>
        <div style={{ height: '60px', position: 'relative' }}>
          <GooeyNav
            items={items}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={0}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
