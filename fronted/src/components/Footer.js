import React from 'react'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <footer className="bg-dark py-4 border-top">
      <div className="container d-flex flex-column align-items-center">
        <Link to="/" className="mb-2 text-white text-decoration-none fs-4 fw-bold">
          <i className="bi bi-egg-fried me-2"></i>GoFood
        </Link>
        <div className="mb-2">
          <a href="#" className="text-white mx-2" target="_blank" rel="noopener noreferrer">
         <i class="fa-brands fa-facebook"></i>
          </a>
          <a href="#" className="text-white mx-2" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-x-twitter"></i>
          </a>
          <a href="#" className="text-white mx-2" target="_blank" rel="noopener noreferrer">
           <i class="fa-brands fa-instagram"></i>
          </a>
        </div>
        <span className="text-white-50">© 2021 GoFood, Inc</span>
      </div>
    </footer>
  )
}

export default Footer
