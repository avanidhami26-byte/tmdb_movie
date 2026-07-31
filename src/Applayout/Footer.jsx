import React from 'react'

export const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-4">
      <div className="container text-center">
        <h5 className="mb-2">🎬 Movie Explorer</h5>
        <p className="mb-2">
          Discover trending movies, search your favorites, and watch official trailers.
        </p>

        <small className="text-secondary">
          © {new Date().getFullYear()} Movie Explorer. All Rights Reserved.
        </small>
    
      </div>
    </footer>
  )
}
