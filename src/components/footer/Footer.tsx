import React from 'react'
import Newsletter from './NewsLetter'
import FooterNav from './FooterNav'
import FooterBottom from './FooterBottom'

const Footer = () => {
  return (
    <footer className="bg-[#00252D] text-white">
      <Newsletter />
      <FooterNav />
      <FooterBottom />
    </footer>
  )
}

export default Footer
