import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa6'

const FooterNav = () => {
  return (
    <div className="bg-[#00252D] px-8 py-8 text-white text-sm flex flex-col md:flex-row justify-between items-center md:items-start gap-6">
      <div className="flex flex-wrap justify-center md:justify-start gap-8">
        <a href="#">About us</a>
        <a href="#">Services</a>
        <a href="#">Projects</a>
        <a href="#">Careers</a>
      </div>
      <div className="flex gap-4 text-lg">
        <a href="#"><i className="fab fa-facebook-f"><FaFacebookF /></i></a>
        <a href="#"><i className="fab fa-twitter"><FaTwitter /></i></a>
        <a href="#"><i className="fab fa-linkedin-in"><FaInstagram /></i></a>
        <a href="#"><i className="fab fa-youtube"><FaYoutube /></i></a>
      </div>
    </div>
  )
}

export default FooterNav
